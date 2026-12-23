# Chaos Corner

Real-time shadow boxing / martial arts training caller. Dynamically generates
and speaks random strike combinations via on-device TTS — no pre-recorded
audio files.

## Run it

```bash
npm install
npx expo start
```

Then open in Expo Go (iOS/Android) or a simulator. This is a pure Expo
managed-workflow app — no native directories, no config plugins required
beyond what's in `app.json`.

## Project layout

```
App.js                          # swaps Dashboard <-> Workout, holds workout config
src/
  theme/colors.js                # design tokens (dark base + intensity accent ramp)
  constants/moves.js             # move dataset + random pick helpers
  constants/intensityLevels.js   # WPM / delay / combo-length per level, wpm->rate mapping
  hooks/useComboEngine.js        # the actual audio-calling loop (see below)
  screens/DashboardScreen.js     # round settings + intensity picker + Start
  screens/WorkoutScreen.js       # countdown/fight/rest state machine + controls
  components/Stepper.js          # +/- control for rounds & durations
  components/IntensityCard.js    # selectable intensity card
```

## How the combo loop works (`useComboEngine`)

This is the core requirement, so it's worth calling out explicitly:

1. While the Fight phase is active, it picks `N` random moves (`N` inside
   the selected intensity's `comboLength` range) and joins them with a
   single space — e.g. `"Jab Cross Low Kick"` — so `expo-speech` reads it
   as one fluid phrase instead of pausing between separate calls.
2. It speaks that phrase via `Speech.speak(text, { rate })`, where `rate`
   is derived from the intensity's WPM (`wpmToRate` in
   `intensityLevels.js`, anchored so "Normal" / 190 WPM ≈ platform default).
3. **The next combo is scheduled from the `onDone` callback**, not a fixed
   `setInterval`. After speech finishes, it waits a random delay inside the
   intensity's `delayRange`, then fires again. This means combo length and
   speaking speed never cause overlapping or drifting audio — the loop is
   always paced by actual speech completion, not a guess at how long
   speech will take.
4. Every active loop carries a `generation` counter. Pausing, stopping, or
   unmounting bumps it and calls `Speech.stop()` + clears any pending
   `setTimeout`, so a `onDone` callback from a *previous* utterance can
   never schedule a new combo after the user has paused/exited (a common
   source of "ghost audio" bugs in loops like this).

## Workout state machine (`WorkoutScreen`)

`countdown (3s) -> fight -> rest -> fight -> ... -> complete`, driven by a
`useReducer` (`workoutReducer`) rather than scattered `useState` calls —
the tick handler dispatches a single `TICK` action per second and the
reducer decides whether to just decrement the clock or roll over into the
next phase. This keeps the phase-transition logic pure and in one place,
which matters once Pause/Skip/Stop start mutating the same state from
different directions.

- **Pause** stops the ticking interval and calls `Speech.stop()` immediately.
- **Skip** dispatches a `SKIP` action (same reducer, different trigger).
- **Stop** clears the interval, stops speech, and hands control back to
  `App.js`, which unmounts `WorkoutScreen` — triggering its unmount cleanup
  effect as a second safety net.

## Move filters ("Training Focus")

`src/constants/moves.js` now exports `MOVE_CATEGORIES` — six named groups
(Punches, Kicks & Knees, Defense & Head Movement, Footwork, Clinch & Close
Quarters, Self-Defense & Weapons) instead of one flat array. Dashboard
tracks which categories are on in a simple `{ [categoryId]: boolean }`
state object (`buildDefaultActiveCategories()` seeds it — striking
categories default on, Clinch/Self-Defense default off), and
`buildMovePool(activeMap)` flattens only the active categories into the
pool that's actually passed down to the workout.

That pool travels as `config.movePool` from Dashboard → `WorkoutScreen` →
`useComboEngine`, which now picks combos from `movePool` instead of the
old global `MOVES` array. If every category is switched off, Dashboard
blocks `Start Workout` with an `Alert` rather than letting a round start
with nothing to call.

> The category contents match what was specified when this was added,
> which means two moves from the original flat list — "Counter" and
> "Check Kick Cross" — aren't in any category anymore. They're easy to
> restore (e.g. add them to `defense.moves` in `moves.js`) if that was
> accidental.

## Background audio (screen-locked / backgrounded playback)

`src/hooks/useBackgroundAudioSession.js` runs once on app launch and
calls `expo-av`'s `Audio.setAudioModeAsync({ staysActiveInBackground: true, ... })`,
which is what keeps the shared audio session alive — and therefore keeps
`expo-speech` utterances audible — when the screen locks or the app moves
to the background. `app.json` also declares
`ios.infoPlist.UIBackgroundModes: ["audio"]`, which is required on iOS for
background audio to be allowed at all.

**This only works in a custom dev client or a real build — not in Expo
Go.** Expo Go ships with its own fixed `Info.plist` and ignores the
`UIBackgroundModes` entry from `app.json`, so background playback will
silently not happen when running inside the Expo Go app itself. To test
it, build a dev client (`eas build --profile development`) or a
production build.

## Extending

- **Custom voices / offline TTS**: swap `expo-speech` calls in
  `useComboEngine.js` for `react-native-tts` if you need voice selection
  Expo's wrapper doesn't expose — the loop/generation logic doesn't change.
- **More screens** (history, custom combo lists, warmup timer): introduce
  `@react-navigation/native` at that point; `App.js` is intentionally the
  only place that would need to change.
- **Custom fonts**: the current build uses system fonts only to keep the
  starting point dependency-light. For a condensed combat-poster display
  face on headings, add `expo-font` + `@expo-google-fonts/bebas-neue` and
  load it with `useFonts` in `App.js`.
