import React, { useEffect, useRef, useReducer, useState, useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import * as Speech from 'expo-speech';
import { COLORS, INTENSITY_COLORS } from '../theme/colors';
import useComboEngine from '../hooks/useComboEngine';
import { startBackgroundWorkoutMode, stopBackgroundWorkoutMode } from '../services/backgroundWorkoutService';

const COUNTDOWN_SECONDS = 3;

const PHASE = {
  COUNTDOWN: 'countdown',
  FIGHT: 'fight',
  REST: 'rest',
  COMPLETE: 'complete',
};

function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

// Pure reducer: given the current {phase, round, remaining} and an action
// carrying the round/rest durations, compute the next state. Kept side-effect
// free on purpose (no Speech/timer calls here) so it's safe under React
// StrictMode's dev-time double-invocation and easy to reason about.
function workoutReducer(state, action) {
  switch (action.type) {
    case 'TICK': {
      if (state.remaining > 1) {
        return { ...state, remaining: state.remaining - 1 };
      }
      if (state.phase === PHASE.COUNTDOWN) {
        return { phase: PHASE.FIGHT, round: state.round, remaining: action.roundSeconds };
      }
      if (state.phase === PHASE.FIGHT) {
        if (state.round >= action.rounds) {
          return { ...state, phase: PHASE.COMPLETE, remaining: 0 };
        }
        return { ...state, phase: PHASE.REST, remaining: action.restSeconds };
      }
      if (state.phase === PHASE.REST) {
        return { phase: PHASE.FIGHT, round: state.round + 1, remaining: action.roundSeconds };
      }
      return state;
    }
    case 'SKIP': {
      if (state.phase === PHASE.COUNTDOWN || state.phase === PHASE.FIGHT) {
        if (state.round >= action.rounds) {
          return { ...state, phase: PHASE.COMPLETE, remaining: 0 };
        }
        return { ...state, phase: PHASE.REST, remaining: action.restSeconds };
      }
      if (state.phase === PHASE.REST) {
        return { phase: PHASE.FIGHT, round: state.round + 1, remaining: action.roundSeconds };
      }
      return state;
    }
    default:
      return state;
  }
}

export default function WorkoutScreen({ config, onExit }) {
  const { rounds, roundSeconds, restSeconds, intensityLevel, movePool } = config;

  const [state, dispatch] = useReducer(workoutReducer, {
    phase: PHASE.COUNTDOWN,
    round: 1,
    remaining: COUNTDOWN_SECONDS,
  });
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef(null);

  const { phase, round, remaining } = state;

  // --- Ticking clock: one dispatch per second while active ---
  useEffect(() => {
    if (isPaused || phase === PHASE.COMPLETE) return undefined;

    intervalRef.current = setInterval(() => {
      dispatch({ type: 'TICK', roundSeconds, restSeconds, rounds });
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPaused, phase, roundSeconds, restSeconds, rounds]);

  // Full stop of clock + speech on unmount (covers back-navigation / app exit).
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      Speech.stop();
    };
  }, []);

  // Keep the JS thread alive in the background (Android foreground service)
  // for the whole lifetime of the workout screen.
  useEffect(() => {
    startBackgroundWorkoutMode();
    return () => {
      stopBackgroundWorkoutMode();
    };
  }, []);

  const isFightActive = phase === PHASE.FIGHT && !isPaused;
  const { lastCombo } = useComboEngine({
    active: isFightActive,
    intensityLevel,
    movePool,
    onCombo: () => {},
  });

  const handlePauseResume = useCallback(() => {
    setIsPaused((p) => {
      if (!p) Speech.stop(); // pausing: kill any in-flight utterance immediately
      return !p;
    });
  }, []);

  const handleSkip = useCallback(() => {
    Speech.stop();
    dispatch({ type: 'SKIP', roundSeconds, restSeconds, rounds });
  }, [roundSeconds, restSeconds, rounds]);

  const handleStop = useCallback(() => {
    Speech.stop();
    if (intervalRef.current) clearInterval(intervalRef.current);
    stopBackgroundWorkoutMode();
    onExit();
  }, [onExit]);

  const accent = INTENSITY_COLORS[intensityLevel.id] || COLORS.fightPrimary;
  const isRest = phase === PHASE.REST;
  const isComplete = phase === PHASE.COMPLETE;

  const backgroundColor = isRest ? '#0A2420' : COLORS.background;
  const timerColor = isRest ? COLORS.restPrimary : isComplete ? COLORS.textPrimary : accent;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor }]}>
      <StatusBar barStyle="light-content" />

      <View style={styles.topBar}>
        <Text style={styles.phaseLabel}>
          {phase === PHASE.COUNTDOWN && 'GET READY'}
          {phase === PHASE.FIGHT && `ROUND ${round} OF ${rounds}`}
          {phase === PHASE.REST && 'REST'}
          {phase === PHASE.COMPLETE && 'WORKOUT COMPLETE'}
        </Text>
        <Text style={styles.intensityLabel}>{intensityLevel.label}</Text>
      </View>

      <View style={styles.timerWrap}>
        <Text style={[styles.timer, { color: timerColor }]}>
          {isComplete ? '\u2713' : formatTime(remaining)}
        </Text>
        {isPaused && !isComplete && <Text style={styles.pausedTag}>PAUSED</Text>}
      </View>

      <View style={styles.comboWrap}>
        <Text style={styles.comboCaption}>{phase === PHASE.FIGHT ? 'LAST CALLED' : ' '}</Text>
        <Text
          style={[styles.comboText, { color: phase === PHASE.FIGHT ? accent : COLORS.textFaint }]}
          numberOfLines={2}
        >
          {phase === PHASE.FIGHT ? lastCombo || '\u2026' : isComplete ? 'Nice work.' : 'Breathe.'}
        </Text>
      </View>

      <View style={styles.controls}>
        {!isComplete ? (
          <>
            <TouchableOpacity
              style={[styles.controlButton, styles.pauseButton]}
              onPress={handlePauseResume}
              activeOpacity={0.85}
            >
              <Text style={styles.controlButtonText}>{isPaused ? 'RESUME' : 'PAUSE'}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.controlButton, styles.skipButton]}
              onPress={handleSkip}
              activeOpacity={0.85}
            >
              <Text style={styles.controlButtonText}>SKIP</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.controlButton, styles.stopButton]}
              onPress={handleStop}
              activeOpacity={0.85}
            >
              <Text style={[styles.controlButtonText, { color: COLORS.danger }]}>STOP</Text>
            </TouchableOpacity>
          </>
        ) : (
          <TouchableOpacity
            style={[styles.controlButton, styles.doneButton, { backgroundColor: accent }]}
            onPress={handleStop}
            activeOpacity={0.85}
          >
            <Text style={styles.doneButtonText}>BACK TO SETUP</Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  topBar: { alignItems: 'center', paddingTop: 12 },
  phaseLabel: { color: COLORS.textPrimary, fontSize: 20, fontWeight: '800', letterSpacing: 1.5 },
  intensityLabel: {
    color: COLORS.textMuted,
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 1,
    marginTop: 4,
    textTransform: 'uppercase',
  },
  timerWrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  timer: { fontSize: 96, fontWeight: '900', fontVariant: ['tabular-nums'] },
  pausedTag: { color: COLORS.textFaint, fontSize: 14, fontWeight: '700', letterSpacing: 2, marginTop: 4 },
  comboWrap: { minHeight: 96, alignItems: 'center', justifyContent: 'flex-start', paddingHorizontal: 24 },
  comboCaption: { color: COLORS.textFaint, fontSize: 12, fontWeight: '700', letterSpacing: 2, marginBottom: 6 },
  comboText: { fontSize: 30, fontWeight: '800', textAlign: 'center', letterSpacing: 0.5 },
  controls: { flexDirection: 'row', paddingHorizontal: 20, paddingBottom: 24, paddingTop: 8 },
  controlButton: {
    flex: 1,
    marginHorizontal: 6,
    paddingVertical: 22,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  pauseButton: { borderColor: COLORS.textMuted, backgroundColor: COLORS.surface },
  skipButton: { borderColor: COLORS.textMuted, backgroundColor: COLORS.surface },
  stopButton: { borderColor: COLORS.danger, backgroundColor: COLORS.surface },
  controlButtonText: { color: COLORS.textPrimary, fontSize: 15, fontWeight: '800', letterSpacing: 1 },
  doneButton: { borderWidth: 0 },
  doneButtonText: { color: '#0B0E13', fontSize: 16, fontWeight: '900', letterSpacing: 1 },
});
