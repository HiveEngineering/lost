// Lost? – prepares the generated Capacitor Android project (run after `npx cap add android`).
// Copies icons/splash, sets the version and signing, adds permissions, colours and notification settings.
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const app = path.join(root, 'android', 'app');
const res = path.join(app, 'src', 'main', 'res');
const must = (cond, msg) => { if (!cond) { console.error('android-setup: ' + msg); process.exit(1); } };
const edit = (file, fn) => { const p = path.join(app, file); const before = fs.readFileSync(p, 'utf8'); const after = fn(before); must(after !== before, 'no change made to ' + file); fs.writeFileSync(p, after); };

// 1. icons, splash screens, notification icon
const copyDir = (from, to) => {
  for (const e of fs.readdirSync(from, { withFileTypes: true })) {
    const s = path.join(from, e.name), d = path.join(to, e.name);
    if (e.isDirectory()) { fs.mkdirSync(d, { recursive: true }); copyDir(s, d); } else fs.copyFileSync(s, d);
  }
};
copyDir(path.join(root, 'android-res'), res);
// the template's vector foreground would override our PNG on some launchers
fs.rmSync(path.join(res, 'drawable-v24', 'ic_launcher_foreground.xml'), { force: true });

// 2. version from the GitHub build number, release signing from secrets
const build = parseInt(process.env.BUILD_NUMBER || '1', 10);
const version = process.env.APP_VERSION || '0.0.0';
edit('build.gradle', s => s
  .replace(/versionCode \d+/, `versionCode ${build}`)
  .replace(/versionName "[^"]*"/, `versionName "${version} (build ${build})"`)
  .replace(/buildTypes \{\s*release \{/, `signingConfigs {
        release {
            storeFile file(System.getenv("LOST_KEYSTORE") ?: "lost.keystore")
            storePassword System.getenv("LOST_KEYSTORE_PASSWORD")
            keyAlias System.getenv("LOST_KEY_ALIAS")
            keyPassword System.getenv("LOST_KEY_PASSWORD")
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release`));

// 3. permissions (location, foreground service and notification permissions come from the GPS plugin)
edit(path.join('src', 'main', 'AndroidManifest.xml'), s => s
  .replace('<uses-permission android:name="android.permission.INTERNET" />', `<uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.CAMERA" />
    <uses-permission android:name="android.permission.VIBRATE" />
    <uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" android:maxSdkVersion="29" />
    <uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" android:maxSdkVersion="32" />
    <uses-feature android:name="android.hardware.camera" android:required="false" />`)
  .replace('android:allowBackup="true"', 'android:allowBackup="true"\n        android:requestLegacyExternalStorage="true"'));

// 4. notification text/icon for background recording
edit(path.join('src', 'main', 'res', 'values', 'strings.xml'), s => s.replace('</resources>', `    <string name="capacitor_background_geolocation_notification_channel_name">Track recording</string>
    <string name="capacitor_background_geolocation_notification_icon">drawable/ic_tracking</string>
    <string name="capacitor_background_geolocation_notification_color">#00ADEF</string>
</resources>`));

// 5. dark status/navigation bars and navy splash (Android 12+)
edit(path.join('src', 'main', 'res', 'values', 'styles.xml'), s => s
  .replace('<item name="android:background">@null</item>', `<item name="android:background">@null</item>
        <item name="android:statusBarColor">#0F2A36</item>
        <item name="android:navigationBarColor">#0F2A36</item>
        <item name="android:windowLightStatusBar">false</item>`)
  .replace('<item name="android:background">@drawable/splash</item>', `<item name="android:background">@drawable/splash</item>
        <item name="windowSplashScreenBackground">#0F2A36</item>
        <item name="postSplashScreenTheme">@style/AppTheme.NoActionBar</item>`));

console.log(`android-setup: Lost? ${version} build ${build} ready`);
