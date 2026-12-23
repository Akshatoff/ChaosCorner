import type { CategoryId, Move, MoveCategoryDef } from '../types/moves';

const LARGE_COMBO_SIZE = 3;
const REPEAT_LOOKBACK = 3;

export function getActiveMoves(categories: MoveCategoryDef[], activeMap: Record<CategoryId, boolean>): Move[] {
  return categories.filter((c) => activeMap[c.id]).flatMap((c) => c.moves);
}

function isLargeCombination(move: Move): boolean {
  return !!move.isCombination && !!move.components && move.components.length >= LARGE_COMBO_SIZE;
}

/** Hard rules — a violation here means the transition is never allowed (unless relaxed). */
export function canFollow(prev: Move | null, next: Move, allowRepeat = false): boolean {
  if (!prev) return true;
  if (!allowRepeat && prev.id === next.id) return false; // no immediate repeats
  if (isLargeCombination(prev) && isLargeCombination(next)) return false; // no two big combos back-to-back
  return true;
}

/** Soft scoring — higher weight means more likely, never a hard block. */
export function calculateWeight(prev: Move | null, next: Move, recentHistory: Move[]): number {
  let weight = next.isCombination
    ? next.components && next.components.length >= LARGE_COMBO_SIZE
      ? 1
      : 2
    : 4; // single techniques are the most common thing a coach calls

  if (prev?.flowsTo?.includes(next.id)) {
    weight *= 3; // explicit compatible transition
  }

  if (prev && prev.technique === next.technique && prev.id !== next.id) {
    weight *= 0.7; // mild discourage of same-technique spam
  }

  const recentIds = recentHistory.slice(-REPEAT_LOOKBACK).map((m) => m.id);
  if (recentIds.includes(next.id)) {
    weight *= 0.25; // discourage recently-used moves reappearing too soon
  }

  const lastTwoTypes = recentHistory.slice(-2).map((m) => m.type);
  if ((next.type === 'footwork' || next.type === 'defense') && !lastTwoTypes.includes(next.type)) {
    weight *= 1.4; // encourage the punches/kicks/defense/footwork mixture
  }

  return Math.max(weight, 0.05);
}

function weightedPick(candidates: Move[], weights: number[]): Move {
  const total = weights.reduce((sum, w) => sum + w, 0);
  let roll = Math.random() * total;
  for (let i = 0; i < candidates.length; i += 1) {
    roll -= weights[i];
    if (roll <= 0) return candidates[i];
  }
  return candidates[candidates.length - 1];
}

/**
 * Builds one spoken combo: `length` moves chosen from `pool`, respecting
 * compatibility + weighting, continuing naturally from `recentHistory`
 * (moves called in previous combos — keeps variety across separate calls).
 * Never throws and never returns an entry that isn't in `pool`; shortens
 * gracefully if compatible moves run out.
 */
export function generateFightSequence(pool: Move[], length: number, recentHistory: Move[] = []): Move[] {
  if (!pool || pool.length === 0 || length <= 0) return [];

  const sequence: Move[] = [];
  const history = [...recentHistory];

  for (let step = 0; step < length; step += 1) {
    const prev = sequence[sequence.length - 1] ?? history[history.length - 1] ?? null;

    let candidates = pool.filter((m) => canFollow(prev, m, false));
    if (candidates.length === 0) {
      candidates = pool.filter((m) => canFollow(prev, m, true)); // relax repeat rule if pool is small
    }
    if (candidates.length === 0) break; // graceful shorten

    const weights = candidates.map((m) => calculateWeight(prev, m, [...history, ...sequence]));
    const picked = weightedPick(candidates, weights);

    sequence.push(picked);
    history.push(picked);
  }

  if (sequence.length === 0 && pool.length > 0) {
    sequence.push(pool[Math.floor(Math.random() * pool.length)]); // last-resort: never return empty on a non-empty pool
  }

  return sequence;
}

export function movesToText(moves: Move[]): string {
  return moves.map((m) => m.name).join(' \u2192 '); // display only; speech is per-move (see useComboEngine)
}

export function spokenText(move: Move): string {
  return move.spoken ?? move.name;
}
