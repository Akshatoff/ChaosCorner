import { useCallback, useEffect, useRef, useState } from 'react';
import * as Speech from 'expo-speech';
import { randomInt, randomFloat } from '../utils/random';
import { generateFightSequence, movesToText, spokenText } from '../generator/fightGenerator';
import { wpmToRate } from '../constants/intensityLevels';

const HISTORY_LIMIT = 8;

// Per-move pitch so each command sounds distinct; odd positions get a lift
// so back-to-back moves never blend into one phrase.
const PITCH_BY_TYPE = {
  strike: 1.1,
  combination: 1.05,
  defense: 0.9,
  'defense-combination': 0.9,
  footwork: 0.95,
  clinch: 1.0,
  'self-defense': 0.95,
  'self-defense-combination': 0.95,
};
const pitchFor = (move, index) =>
  Math.min(2, Math.max(0.5, (PITCH_BY_TYPE[move.type] || 1) + (index % 2 ? 0.08 : 0)));

/**
 * Drives the "call out combinations" loop for the Fight state.
 *
 * Behavior:
 *  - While `active` is true, repeatedly: build one combo via
 *    `generateFightSequence` (metadata-aware — respects compatibility,
 *    weighting, and the active move pool), speak it as one utterance,
 *    then wait a random delay (within the level's delayRange) and repeat.
 *  - `historyRef` persists selected moves across combos (not just within
 *    one), so the generator keeps encouraging variety call-to-call, not
 *    just word-to-word.
 *  - The next combo is scheduled from the TTS `onDone`/`onStopped`/`onError`
 *    callbacks rather than a fixed interval, so faster/slower speech and
 *    longer/shorter combos never overlap or drift.
 *  - Everything (pending timers + in-flight speech) is torn down on pause,
 *    on unmount, and whenever `active` flips to false.
 */
export default function useComboEngine({ active, intensityLevel, movePool, onCombo }) {
  const [lastCombo, setLastCombo] = useState(null);

  const activeRef = useRef(active);
  const levelRef = useRef(intensityLevel);
  const poolRef = useRef(movePool);
  const historyRef = useRef([]);
  const timeoutRef = useRef(null);
  const generationRef = useRef(0); // bumped on every stop to invalidate stale callbacks

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    levelRef.current = intensityLevel;
  }, [intensityLevel]);

  useEffect(() => {
    poolRef.current = movePool;
  }, [movePool]);

  const stopAll = useCallback(() => {
    generationRef.current += 1;
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    historyRef.current = [];
    Speech.stop();
  }, []);

  const fireCombo = useCallback(() => {
    if (!activeRef.current) return;
    const pool = poolRef.current;
    if (!pool || pool.length === 0) return; // defensive — Dashboard should prevent this
    const myGeneration = generationRef.current;
    const level = levelRef.current;
    const [minLen, maxLen] = level.comboLength;
    const length = randomInt(minLen, maxLen);

    const combo = generateFightSequence(pool, length, historyRef.current);
    if (combo.length === 0) return; // pool became empty mid-round; nothing to say
    historyRef.current = [...historyRef.current, ...combo].slice(-HISTORY_LIMIT);

    const text = movesToText(combo);

    setLastCombo(text);
    if (onCombo) onCombo(text);

    const alive = () => activeRef.current && myGeneration === generationRef.current;

    const scheduleNextCombo = () => {
      if (!alive()) return;
      const [minDelay, maxDelay] = levelRef.current.delayRange;
      const delayMs = randomFloat(minDelay, maxDelay) * 1000;
      timeoutRef.current = setTimeout(() => {
        if (alive()) fireCombo();
      }, delayMs);
    };

    // Each move is its own utterance with its own pitch and a short gap,
    // so the listener hears distinct commands instead of one run-on phrase.
    const rate = wpmToRate(level.wpm);
    const gapMs = level.moveGapMs ?? 100;
    const speakMove = (i) => {
      if (!alive()) return;
      if (i >= combo.length) {
        scheduleNextCombo();
        return;
      }
      const advance = () => {
        if (!alive()) return;
        if (i === combo.length - 1) {
          scheduleNextCombo();
        } else {
          timeoutRef.current = setTimeout(() => speakMove(i + 1), gapMs);
        }
      };
      Speech.speak(spokenText(combo[i]), {
        rate,
        pitch: pitchFor(combo[i], i),
        onDone: advance,
        onError: advance, // keep the loop alive even if one utterance fails
        onStopped: () => {}, // explicit stop() — do not continue
      });
    };
    speakMove(0);
  }, [onCombo]);

  useEffect(() => {
    if (active) {
      fireCombo();
    } else {
      stopAll();
    }
    return stopAll;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  // Full teardown on unmount, regardless of dependency changes above.
  useEffect(() => stopAll, [stopAll]);

  return { lastCombo };
}
