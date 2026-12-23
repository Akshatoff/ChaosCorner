export type CategoryId = 'punches' | 'kicksKnees' | 'defense' | 'footwork' | 'clinch' | 'selfDefense';

export type MoveType =
  | 'strike'
  | 'combination'
  | 'defense'
  | 'defense-combination'
  | 'footwork'
  | 'clinch'
  | 'self-defense'
  | 'self-defense-combination';

export type Technique =
  | 'punch'
  | 'kick'
  | 'knee'
  | 'elbow'
  | 'guard'
  | 'evasion'
  | 'parry-catch'
  | 'step'
  | 'pivot'
  | 'combo-footwork'
  | 'clinch-action'
  | 'self-defense-action'
  | 'combination';

export type Side = 'lead' | 'rear' | 'both';

export type Level = 'basic' | 'intermediate' | 'advanced';

/** Present when a move conceptually assumes an incoming attack (solo-training visualization). */
export type Trigger = 'incoming-punch' | 'incoming-kick' | 'incoming-grab' | 'incoming-choke' | 'incoming-weapon';

export interface Move {
  id: string;
  name: string;
  /** what the TTS actually says, when it should differ from `name` (e.g. 'Left' -> 'Step Left') */
  spoken?: string;
  category: CategoryId;
  type: MoveType;
  technique: Technique;
  level: Level;
  isCombination: boolean;
  side?: Side;
  /** ids of the moves that make up this combination */
  components?: string[];
  /** ids of moves that flow especially naturally after this one (generator bonus, not a hard requirement) */
  flowsTo?: string[];
  trigger?: Trigger;
}

export interface MoveCategoryDef {
  id: CategoryId;
  label: string;
  defaultActive: boolean;
  moves: Move[];
}
