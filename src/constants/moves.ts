import type { CategoryId, Move, MoveCategoryDef } from '../types/moves';

export const MOVE_CATEGORIES: MoveCategoryDef[] = [
  {
    id: 'punches',
    label: 'Punches',
    defaultActive: true,
    moves: [
      { id: 'jab', name: 'Jab', category: 'punches', type: 'strike', technique: 'punch', side: 'lead', level: 'basic', isCombination: false, flowsTo: ['cross', 'hook', 'low-kick', 'body-kick', 'jab-cross', 'slip-left', 'slip-right', 'pivot-left', 'pivot-right'] },
      { id: 'cross', name: 'Cross', category: 'punches', type: 'strike', technique: 'punch', side: 'rear', level: 'basic', isCombination: false, flowsTo: ['hook', 'low-kick', 'body-kick', 'uppercut', 'pivot-left', 'check-kick'] },
      { id: 'hook', name: 'Hook', category: 'punches', type: 'strike', technique: 'punch', side: 'lead', level: 'basic', isCombination: false, flowsTo: ['cross', 'uppercut', 'low-kick', 'pivot-right'] },
      { id: 'uppercut', name: 'Uppercut', category: 'punches', type: 'strike', technique: 'punch', side: 'rear', level: 'intermediate', isCombination: false, flowsTo: ['hook', 'cross'] },
      { id: 'palm-strike', name: 'Palm Strike', category: 'punches', type: 'strike', technique: 'punch', side: 'both', level: 'basic', isCombination: false, flowsTo: ['cross', 'hook'] },
      { id: 'hammer-fist', name: 'Hammer Fist', category: 'punches', type: 'strike', technique: 'punch', side: 'both', level: 'intermediate', isCombination: false, flowsTo: ['cross', 'hook'] },
      { id: 'jab-cross', name: 'Jab Cross', category: 'punches', type: 'combination', technique: 'combination', level: 'basic', isCombination: true, components: ['jab', 'cross'], flowsTo: ['low-kick', 'knee', 'hook', 'pivot-left'] },
      { id: 'jab-cross-hook', name: 'Jab Cross Hook', category: 'punches', type: 'combination', technique: 'combination', level: 'intermediate', isCombination: true, components: ['jab', 'cross', 'hook'], flowsTo: ['low-kick', 'pivot-left', 'pivot-right'] },
      { id: 'hook-cross-hook', name: 'Hook Cross Hook', category: 'punches', type: 'combination', technique: 'combination', level: 'advanced', isCombination: true, components: ['hook', 'cross', 'hook'], flowsTo: ['low-kick'] },
      { id: 'uppercut-hook-cross', name: 'Uppercut Hook Cross', category: 'punches', type: 'combination', technique: 'combination', level: 'advanced', isCombination: true, components: ['uppercut', 'hook', 'cross'], flowsTo: ['low-kick'] },
    ],
  },
  {
    id: 'kicksKnees',
    label: 'Kicks & Knees',
    defaultActive: true,
    moves: [
      { id: 'low-kick', name: 'Low Kick', category: 'kicksKnees', type: 'strike', technique: 'kick', side: 'both', level: 'basic', isCombination: false, flowsTo: ['jab', 'cross', 'hook', 'forward', 'back'] },
      { id: 'body-kick', name: 'Body Kick', category: 'kicksKnees', type: 'strike', technique: 'kick', side: 'both', level: 'intermediate', isCombination: false, flowsTo: ['cross', 'hook', 'back'] },
      { id: 'high-kick', name: 'High Kick', category: 'kicksKnees', type: 'strike', technique: 'kick', side: 'both', level: 'advanced', isCombination: false, flowsTo: ['back', 'pivot-left', 'pivot-right'] },
      { id: 'knee', name: 'Knee', category: 'kicksKnees', type: 'strike', technique: 'knee', side: 'both', level: 'intermediate', isCombination: false, flowsTo: ['elbow', 'cross', 'back'] },
      { id: 'groin-kick', name: 'Groin Kick', category: 'kicksKnees', type: 'strike', technique: 'kick', side: 'both', level: 'basic', isCombination: false, flowsTo: ['back', 'cross'] },
      { id: 'jab-cross-low-kick', name: 'Jab Cross Low Kick', category: 'kicksKnees', type: 'combination', technique: 'combination', level: 'intermediate', isCombination: true, components: ['jab', 'cross', 'low-kick'], flowsTo: ['pivot-left', 'back'] },
      { id: 'jab-cross-knee', name: 'Jab Cross Knee', category: 'kicksKnees', type: 'combination', technique: 'combination', level: 'intermediate', isCombination: true, components: ['jab', 'cross', 'knee'], flowsTo: ['back'] },
      { id: 'cross-hook-low-kick', name: 'Cross Hook Low Kick', category: 'kicksKnees', type: 'combination', technique: 'combination', level: 'advanced', isCombination: true, components: ['cross', 'hook', 'low-kick'], flowsTo: ['back'] },
      { id: 'hook-cross-high-kick', name: 'Hook Cross High Kick', category: 'kicksKnees', type: 'combination', technique: 'combination', level: 'advanced', isCombination: true, components: ['hook', 'cross', 'high-kick'], flowsTo: ['back'] },
    ],
  },
  {
    id: 'defense',
    label: 'Defense & Head Movement',
    defaultActive: true,
    moves: [
      { id: 'block', name: 'Block', category: 'defense', type: 'defense', technique: 'guard', side: 'both', level: 'basic', isCombination: false, flowsTo: ['jab', 'cross', 'hook'] },
      { id: 'high-guard', name: 'High Guard', category: 'defense', type: 'defense', technique: 'guard', side: 'both', level: 'basic', isCombination: false, flowsTo: ['jab', 'cross'] },
      { id: 'low-block', name: 'Low Block', category: 'defense', type: 'defense', technique: 'guard', side: 'both', level: 'basic', isCombination: false, flowsTo: ['low-kick', 'cross'] },
      { id: 'check-kick', name: 'Check Kick', category: 'defense', type: 'defense', technique: 'guard', side: 'both', level: 'intermediate', isCombination: false, flowsTo: ['cross', 'hook'] },
      { id: 'slip-left', name: 'Slip Left', category: 'defense', type: 'defense', technique: 'evasion', side: 'lead', level: 'basic', isCombination: false, flowsTo: ['cross', 'hook'] },
      { id: 'slip-right', name: 'Slip Right', category: 'defense', type: 'defense', technique: 'evasion', side: 'rear', level: 'basic', isCombination: false, flowsTo: ['hook', 'cross'] },
      { id: 'duck', name: 'Duck', category: 'defense', type: 'defense', technique: 'evasion', side: 'both', level: 'basic', isCombination: false, flowsTo: ['hook', 'uppercut'] },
      { id: 'lean-back', name: 'Lean Back', category: 'defense', type: 'defense', technique: 'evasion', side: 'both', level: 'basic', isCombination: false, flowsTo: ['jab', 'cross'] },
      { id: 'parry', name: 'Parry', category: 'defense', type: 'defense', technique: 'parry-catch', side: 'both', level: 'intermediate', isCombination: false, flowsTo: ['cross', 'jab'] },
      { id: 'catch', name: 'Catch', category: 'defense', type: 'defense', technique: 'parry-catch', side: 'both', level: 'intermediate', isCombination: false, flowsTo: ['low-kick', 'cross'] },
      { id: 'block-hook-counter', name: 'Block Hook Counter', category: 'defense', type: 'defense-combination', technique: 'combination', level: 'intermediate', isCombination: true, components: ['block', 'hook'], trigger: 'incoming-punch', flowsTo: ['cross'] },
      { id: 'slip-cross-hook', name: 'Slip Cross Hook', category: 'defense', type: 'defense-combination', technique: 'combination', level: 'intermediate', isCombination: true, components: ['slip-left', 'cross', 'hook'], trigger: 'incoming-punch', flowsTo: ['low-kick'] },
      { id: 'duck-hook-cross', name: 'Duck Hook Cross', category: 'defense', type: 'defense-combination', technique: 'combination', level: 'intermediate', isCombination: true, components: ['duck', 'hook', 'cross'], trigger: 'incoming-punch', flowsTo: ['low-kick'] },
      { id: 'parry-jab-cross', name: 'Parry Jab Cross', category: 'defense', type: 'defense-combination', technique: 'combination', level: 'intermediate', isCombination: true, components: ['parry', 'jab', 'cross'], trigger: 'incoming-punch', flowsTo: ['low-kick'] },
      { id: 'catch-kick-counter', name: 'Catch Kick Counter', category: 'defense', type: 'defense-combination', technique: 'combination', level: 'advanced', isCombination: true, components: ['catch', 'cross'], trigger: 'incoming-kick', flowsTo: ['low-kick'] },
    ],
  },
  {
    id: 'footwork',
    label: 'Footwork',
    defaultActive: true,
    moves: [
      { id: 'forward', name: 'Forward', spoken: 'Step Forward', category: 'footwork', type: 'footwork', technique: 'step', side: 'both', level: 'basic', isCombination: false, flowsTo: ['jab', 'cross'] },
      { id: 'back', name: 'Back', spoken: 'Step Back', category: 'footwork', type: 'footwork', technique: 'step', side: 'both', level: 'basic', isCombination: false, flowsTo: ['jab', 'cross'] },
      { id: 'left', name: 'Left', spoken: 'Step Left', category: 'footwork', type: 'footwork', technique: 'step', side: 'both', level: 'basic', isCombination: false, flowsTo: ['jab', 'hook'] },
      { id: 'right', name: 'Right', spoken: 'Step Right', category: 'footwork', type: 'footwork', technique: 'step', side: 'both', level: 'basic', isCombination: false, flowsTo: ['cross', 'hook'] },
      { id: 'pivot-left', name: 'Pivot Left', category: 'footwork', type: 'footwork', technique: 'pivot', side: 'both', level: 'basic', isCombination: false, flowsTo: ['cross', 'hook'] },
      { id: 'pivot-right', name: 'Pivot Right', category: 'footwork', type: 'footwork', technique: 'pivot', side: 'both', level: 'basic', isCombination: false, flowsTo: ['hook', 'cross'] },
      { id: 'cut-angle', name: 'Cut Angle', category: 'footwork', type: 'footwork', technique: 'pivot', side: 'both', level: 'intermediate', isCombination: false, flowsTo: ['jab', 'cross'] },
      { id: 'hit-and-move', name: 'Hit and Move', category: 'footwork', type: 'combination', technique: 'combo-footwork', level: 'intermediate', isCombination: true, components: ['jab', 'forward'], flowsTo: ['cross', 'low-kick'] },
      { id: 'move-and-strike', name: 'Move and Strike', category: 'footwork', type: 'combination', technique: 'combo-footwork', level: 'intermediate', isCombination: true, components: ['forward', 'cross'], flowsTo: ['hook', 'low-kick'] },
    ],
  },
  {
    id: 'clinch',
    label: 'Clinch & Close Quarters',
    defaultActive: false,
    moves: [
      { id: 'elbow', name: 'Elbow', category: 'clinch', type: 'strike', technique: 'elbow', side: 'both', level: 'intermediate', isCombination: false, flowsTo: ['knee'] },
      { id: 'eye-strike', name: 'Eye Strike', category: 'clinch', type: 'strike', technique: 'clinch-action', side: 'both', level: 'advanced', isCombination: false, flowsTo: ['break'] },
      { id: 'clinch', name: 'Clinch', category: 'clinch', type: 'clinch', technique: 'clinch-action', side: 'both', level: 'intermediate', isCombination: false, flowsTo: ['knee', 'elbow', 'break'] },
      { id: 'break', name: 'Break', category: 'clinch', type: 'clinch', technique: 'clinch-action', side: 'both', level: 'intermediate', isCombination: false, flowsTo: ['jab', 'cross'] },
      { id: 'grab-break', name: 'Grab Break', category: 'clinch', type: 'self-defense', technique: 'self-defense-action', side: 'both', level: 'intermediate', isCombination: false, trigger: 'incoming-grab', flowsTo: ['jab', 'back'] },
      { id: 'jab-cross-elbow', name: 'Jab Cross Elbow', category: 'clinch', type: 'combination', technique: 'combination', level: 'advanced', isCombination: true, components: ['jab', 'cross', 'elbow'], flowsTo: ['knee'] },
    ],
  },
  {
    id: 'selfDefense',
    label: 'Self-Defense & Weapons',
    defaultActive: false,
    moves: [
      { id: 'wrist-grab', name: 'Wrist Grab', category: 'selfDefense', type: 'self-defense', technique: 'self-defense-action', side: 'both', level: 'basic', isCombination: false, trigger: 'incoming-grab', flowsTo: ['release'] },
      { id: 'release', name: 'Release', category: 'selfDefense', type: 'self-defense', technique: 'self-defense-action', side: 'both', level: 'basic', isCombination: false, flowsTo: ['cross', 'back'] },
      { id: 'sd-strike', name: 'Strike', category: 'selfDefense', type: 'self-defense', technique: 'self-defense-action', side: 'both', level: 'basic', isCombination: false, flowsTo: ['back'] },
      { id: 'front-choke', name: 'Front Choke', category: 'selfDefense', type: 'self-defense', technique: 'self-defense-action', side: 'both', level: 'intermediate', isCombination: false, trigger: 'incoming-choke', flowsTo: ['pluck'] },
      { id: 'pluck', name: 'Pluck', category: 'selfDefense', type: 'self-defense', technique: 'self-defense-action', side: 'both', level: 'intermediate', isCombination: false, flowsTo: ['cross'] },
      { id: 'rear-choke', name: 'Rear Choke', category: 'selfDefense', type: 'self-defense', technique: 'self-defense-action', side: 'both', level: 'advanced', isCombination: false, trigger: 'incoming-choke', flowsTo: ['turn'] },
      { id: 'turn', name: 'Turn', category: 'selfDefense', type: 'self-defense', technique: 'self-defense-action', side: 'both', level: 'basic', isCombination: false, flowsTo: ['cross'] },
      { id: 'bear-hug', name: 'Bear Hug', category: 'selfDefense', type: 'self-defense', technique: 'self-defense-action', side: 'both', level: 'intermediate', isCombination: false, trigger: 'incoming-grab', flowsTo: ['base'] },
      { id: 'base', name: 'Base', category: 'selfDefense', type: 'self-defense', technique: 'self-defense-action', side: 'both', level: 'basic', isCombination: false, flowsTo: ['turn'] },
      { id: 'knife-threat', name: 'Knife Threat', category: 'selfDefense', type: 'self-defense', technique: 'self-defense-action', side: 'both', level: 'advanced', isCombination: false, trigger: 'incoming-weapon', flowsTo: ['redirect'] },
      { id: 'redirect', name: 'Redirect', category: 'selfDefense', type: 'self-defense', technique: 'self-defense-action', side: 'both', level: 'intermediate', isCombination: false, flowsTo: ['cross'] },
      { id: 'disengage', name: 'Disengage', category: 'selfDefense', type: 'self-defense', technique: 'self-defense-action', side: 'both', level: 'basic', isCombination: false, flowsTo: ['back'] },
      { id: 'stick-attack', name: 'Stick Attack', category: 'selfDefense', type: 'self-defense', technique: 'self-defense-action', side: 'both', level: 'advanced', isCombination: false, trigger: 'incoming-weapon', flowsTo: ['redirect'] },
      { id: 'gun-threat', name: 'Gun Threat', category: 'selfDefense', type: 'self-defense', technique: 'self-defense-action', side: 'both', level: 'advanced', isCombination: false, trigger: 'incoming-weapon', flowsTo: ['redirect'] },
      { id: 'deflect', name: 'Deflect', category: 'selfDefense', type: 'self-defense', technique: 'self-defense-action', side: 'both', level: 'intermediate', isCombination: false, flowsTo: ['redirect'] },
      { id: 'multiple-attackers', name: 'Multiple Attackers', category: 'selfDefense', type: 'self-defense', technique: 'self-defense-action', side: 'both', level: 'advanced', isCombination: false, flowsTo: ['disengage'] },
    ],
  },
];

export function buildDefaultActiveCategories(): Record<CategoryId, boolean> {
  const result = {} as Record<CategoryId, boolean>;
  MOVE_CATEGORIES.forEach((c) => {
    result[c.id] = c.defaultActive;
  });
  return result;
}

export const ALL_MOVES: Move[] = MOVE_CATEGORIES.flatMap((c) => c.moves);
