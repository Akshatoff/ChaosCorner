import { useEffect } from 'react';
import { Audio, InterruptionModeIOS, InterruptionModeAndroid } from 'expo-av';

/**
 * Configures the shared audio session once, on app launch, so that
 * `expo-speech` utterances keep playing when the screen locks or the app
 * is backgrounded — the way a music/podcast app would.
 *
 * expo-speech doesn't expose its own audio-session config, but on both
 * platforms TTS plays through the same shared session expo-av manages.
 * Setting `staysActiveInBackground: true` here, combined with the
 * `UIBackgroundModes: ["audio"]` entry in app.json, is what keeps iOS
 * from suspending audio when the screen locks.
 *
 * IMPORTANT: this only takes effect in a custom dev client or a real
 * build (EAS build / `expo prebuild`). Expo Go ships with its own fixed
 * Info.plist, so it ignores the `UIBackgroundModes` entry in app.json —
 * background playback will not work when running inside Expo Go itself.
 */
export default function useBackgroundAudioSession() {
  useEffect(() => {
    let isMounted = true;

    Audio.setAudioModeAsync({
      staysActiveInBackground: true,
      playsInSilentModeIOS: true,
      interruptionModeIOS: InterruptionModeIOS.DuckOthers,
      shouldDuckAndroid: true,
      interruptionModeAndroid: InterruptionModeAndroid.DuckOthers,
      playThroughEarpieceAndroid: false,
    }).catch((err) => {
      if (isMounted) {
        // Non-fatal: app still works in foreground, just log for visibility.
        console.warn('Chaos Corner: failed to configure background audio session', err);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);
}
