import { Platform, PermissionsAndroid } from 'react-native';
import BackgroundService from 'react-native-background-actions';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * This task does *not* run the workout logic itself — WorkoutScreen's own
 * `setInterval`/reducer and `useComboEngine`'s TTS loop keep running exactly
 * as before. The only job of this task is to hold open a foreground service
 * (with its required persistent notification) so Android doesn't freeze the
 * JS thread the moment the app is backgrounded or the screen locks.
 */
async function keepAliveTask(taskDataArguments) {
  const { delay } = taskDataArguments;
  await new Promise(async (resolve) => {
    for (let i = 0; BackgroundService.isRunning(); i += 1) {
      await sleep(delay);
    }
    resolve();
  });
}

const serviceOptions = {
  taskName: 'ChaosCornerWorkout',
  taskTitle: 'Chaos Corner',
  taskDesc: 'Training in progress — combos are still being called.',
  taskIcon: { name: 'ic_launcher', type: 'mipmap' },
  color: '#FF3B30',
  parameters: { delay: 1000 },
};

async function ensureNotificationPermission() {
  if (Platform.OS !== 'android' || Platform.Version < 33) return true;
  try {
    const result = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
    );
    return result === PermissionsAndroid.RESULTS.GRANTED;
  } catch {
    return false;
  }
}

/**
 * Call when a workout screen mounts — i.e. while the app is still in the
 * foreground. Android 12+ refuses to let you start a foreground service
 * from the background, so this must run before the user leaves the app.
 */
export async function startBackgroundWorkoutMode() {
  if (Platform.OS !== 'android') return; // iOS background audio is handled by useBackgroundAudioSession
  if (BackgroundService.isRunning()) return;

  await ensureNotificationPermission(); // best-effort: service still runs even if denied, notification just won't show

  try {
    await BackgroundService.start(keepAliveTask, serviceOptions);
  } catch (err) {
    console.warn('Chaos Corner: failed to start background workout service', err);
  }
}

export async function stopBackgroundWorkoutMode() {
  if (Platform.OS !== 'android') return;
  if (!BackgroundService.isRunning()) return;
  try {
    await BackgroundService.stop();
  } catch (err) {
    console.warn('Chaos Corner: failed to stop background workout service', err);
  }
}
