// Chaos Corner design tokens.
// Base: charcoal/slate corner-of-the-gym darkness.
// Fight state: hot neon red/orange. Rest state: cool neon green/blue.
// Intensity ramps from cool (Warm Up) to hot (Max Chaos) so the dashboard
// itself previews how a level will feel before the user picks it.

export const COLORS = {
  background: '#0B0E13',
  surface: '#151A21',
  surfaceRaised: '#1D242D',
  border: '#2A323C',
  textPrimary: '#F4F6F8',
  textMuted: '#8B95A1',
  textFaint: '#5A6472',

  fightPrimary: '#FF3B30', // neon red
  fightSecondary: '#FF7A18', // neon orange
  restPrimary: '#22E6A8', // neon green
  restSecondary: '#1E90FF', // neon blue

  danger: '#FF3B30',
  success: '#22E6A8',
};

// One accent per intensity level, cool -> hot, used on the Dashboard's
// intensity cards and carried through to the Workout screen's fight glow.
export const INTENSITY_COLORS = {
  warmup: '#2FA7FF', // cool blue
  normal: '#22E6A8', // green
  fast: '#F2C438', // amber
  chaos: '#FF7A18', // orange
  maxchaos: '#FF3B30', // red
};
