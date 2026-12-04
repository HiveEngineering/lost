# Lost? Android app – setup and updates

The Android app is the same Lost? web app inside a native Android wrapper (Capacitor). The one big difference is that **tracks keep recording with the screen off**. While it records, Android shows a "Lost? is recording a track" notification.

GitHub builds the app for you: every change pushed to this repo produces a new signed `Lost.apk` on the repo's **Releases** page. You don't need Android Studio or anything installed on your PC.

## One-time setup

### 1. Add the signing secrets (do this before uploading the files)

Open the file **Lost signing key - KEEP PRIVATE.txt**. Keep it safe and do **not** upload it to the repo.

In the `lost` repository on GitHub, go to **Settings → Secrets and variables → Actions → New repository secret** and add these four secrets, copying the names and values from that file:

| Name | Value |
|---|---|
| `LOST_KEY_ALIAS` | `lost` |
| `LOST_KEYSTORE_PASSWORD` | the password in the file |
| `LOST_KEY_PASSWORD` | the same password |
| `LOST_KEYSTORE_B64` | the long single line from the file |

Every version of the app must be signed with this same key, otherwise phones refuse to install updates over the existing app. Store a copy of the file somewhere safe, such as OneDrive or a password manager.

### 2. Upload the files

In the repo, go to **Add file → Upload files**. Drag in everything from the unzipped `Lost_0.2.0_GitHub` folder, including the `.github`, `android-res` and `tools` folders, and commit.

- If the `.github` folder doesn't show up in the repo afterwards (some computers hide folders starting with a dot), create the file by hand. Go to **Add file → Create new file**, type the name `.github/workflows/android.yml`, paste in the contents of that file from the zip, and commit.
- The web app (GitHub Pages) updates as before, because `index.html` and `sw.js` are replaced.

### 3. Watch the first build

Open the repo's **Actions** tab. The run is called **Android app** and takes about 8–12 minutes. A green tick means the APK is ready under **Releases** (on the right of the repo's main page).

If the run fails:
- **At "Check the signing secrets":** one of the four secrets is missing or misnamed.
- **At "Publish the release" with a 403 / permission error:** go to **Settings → Actions → General → Workflow permissions**, choose **Read and write permissions**, save, then use **Actions → Android app → Run workflow**. If the organization blocks that setting, an organization owner has to allow it.
- **Anything else:** open the failed step, copy the red error lines, and send them to Claude.

## Installing on a phone

1. On the phone, open `https://github.com/HiveEngineering/lost/releases/latest` (adjust if the repo lives elsewhere). Tap **Lost.apk**.
2. Open the downloaded file and tap **Install**. The first time, Android asks you to allow installs from Chrome (or your file manager); allow it. If Play Protect says the app is unrecognized, tap **More details → Install anyway**. That warning is normal for apps that aren't from the Play Store.
3. Open Lost?:
   - Allow **Location** when asked. "While using the app" is enough, because recording started from the app keeps running with the screen off.
   - Allow **Notifications** when you first record, so you can see the recording notification.
4. **Samsung, Xiaomi, Huawei and some other phones** are aggressive about killing apps. Go to **More → App settings → Battery** and choose **Unrestricted**.
5. First test: start a track, lock the phone, walk for 5–10 minutes, then unlock and check that the track has no gap.

### Moving your data from the browser version

The app and the browser version store data separately. To move your data, open the browser version and use **More → Back up everything**. Then, in the app, use **More → Restore a backup** and pick that zip from Downloads.

## Updates

- Push or upload changes to the repo. A new build appears in **Releases** about 10 minutes later.
- The app checks for new builds and shows **"Update available"** under **More**. Tap **Download the update**, open it, and tap **Install**. Your tracks, pins, photos and layers stay.

## Sharing with a couple of other people

Send them the releases link above. The repo is public, so anyone with the link can download the APK. The app itself contains no passwords or private data.

Google is phasing in developer verification for sideloaded apps on certified Android phones. It goes live in Brazil, Indonesia, Singapore and Thailand first, then worldwide in 2027. For a handful of phones, register a free **limited distribution** account (email only, up to 20 devices) at the Android Developer Console before then. Without it, Android will show an "Install anyway" warning flow.

## What's in the repo for the app

| File | Purpose |
|---|---|
| `.github/workflows/android.yml` | The GitHub build: Capacitor → Android project → signed APK → release |
| `package.json`, `package-lock.json` | Pinned Capacitor 7.6.11 and plugins: background-geolocation 1.3.2, filesystem, share, local-notifications |
| `capacitor.config.json` | App id `ca.hiveeng.lost`, name, `useLegacyBridge` (keeps GPS flowing after 5 minutes in the background), edge-to-edge margins |
| `tools/android-setup.mjs` | Patches the generated project: icons, splash, version and build number, signing, permissions, notification text and colour |
| `android-res/` | Launcher icons, round icons, adaptive icon, splash screens and the notification icon |

The `android/` project is generated fresh on every build and isn't stored in the repo.
