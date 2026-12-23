// Each level drives three things:
//  - wpm: an approximate "words per minute" speaking speed, converted to
//    expo-speech's relative `rate` (see wpmToRate below).
//  - delayRange: [min, max] seconds of silence between combinations.
//  - comboLength: [min, max] number of moves per combination.
export const INTENSITY_LEVELS = [
  {
    id: 'warmup',
    moveGapMs: 220, // silence between individual moves inside one combo
    label: 'Warm Up',
    tagline: 'Ease in, find your rhythm',
    wpm: 160,
    delayRange: [1.5, 2.5],
    comboLength: [1, 2],
  },
  {
    id: 'normal',
    moveGapMs: 160, // silence between individual moves inside one combo
    label: 'Normal',
    tagline: 'Steady work rate',
    wpm: 190,
    delayRange: [1.0, 1.8],
    comboLength: [2, 3],
  },
  {
    id: 'fast',
    moveGapMs: 110, // silence between individual moves inside one combo
    label: 'Fast',
    tagline: 'Hands up, stay sharp',
    wpm: 220,
    delayRange: [0.6, 1.2],
    comboLength: [3, 4],
  },
  {
    id: 'chaos',
    moveGapMs: 70, // silence between individual moves inside one combo
    label: 'Chaos',
    tagline: 'React, don\u2019t think',
    wpm: 270,
    delayRange: [0.3, 0.8],
    comboLength: [3, 6],
  },
  {
    id: 'maxchaos',
    moveGapMs: 40, // silence between individual moves inside one combo
    label: 'Max Chaos',
    tagline: 'Survive the storm',
    wpm: 330,
    delayRange: [0.1, 0.4],
    comboLength: [4, 8],
  },
];

export const DEFAULT_INTENSITY_ID = 'normal';

// expo-speech's `rate` prop is a relative multiplier (1.0 = platform default),
// not literal WPM. We anchor "Normal" (190 wpm) to rate 1.0 and scale
// linearly around it, then clamp to a safe range both platforms support.
const BASE_WPM = 190;
export function wpmToRate(wpm) {
  const rate = wpm / BASE_WPM;
  return Math.min(2.0, Math.max(0.5, rate));
}
