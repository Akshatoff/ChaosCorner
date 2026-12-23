const { withAndroidManifest } = require('@expo/config-plugins');

// react-native-background-actions 3.x uses the plain startForeground(id, notification)
// API (no ServiceCompat, no foregroundServiceType arg), so we only need:
//  1. FOREGROUND_SERVICE permission
//  2. WAKE_LOCK permission (keeps CPU running when screen locks)
//  3. POST_NOTIFICATIONS permission (Android 13+ — needed to show the required notification)
//  4. The service declaration itself (no foregroundServiceType attribute needed on 3.x)
const SERVICE_NAME = 'com.asterinet.react.bgactions.RNBackgroundActionsTask';

const REQUIRED_PERMISSIONS = [
  'android.permission.FOREGROUND_SERVICE',
  'android.permission.WAKE_LOCK',
  'android.permission.POST_NOTIFICATIONS',
];

function ensurePermissions(androidManifest) {
  const manifest = androidManifest.manifest;
  if (!manifest['uses-permission']) manifest['uses-permission'] = [];
  REQUIRED_PERMISSIONS.forEach((name) => {
    const exists = manifest['uses-permission'].some((p) => p.$['android:name'] === name);
    if (!exists) {
      manifest['uses-permission'].push({ $: { 'android:name': name } });
    }
  });
}

function ensureServiceDeclaration(androidManifest) {
  const app = androidManifest.manifest.application[0];
  if (!app.service) app.service = [];
  const exists = app.service.some((s) => s.$['android:name'] === SERVICE_NAME);
  if (!exists) {
    app.service.push({ $: { 'android:name': SERVICE_NAME } });
  }
}

module.exports = function withBackgroundForegroundService(config) {
  return withAndroidManifest(config, (cfg) => {
    ensurePermissions(cfg.modResults);
    ensureServiceDeclaration(cfg.modResults);
    return cfg;
  });
};
