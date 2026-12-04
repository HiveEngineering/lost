# Lost? – field GPS for Android (version 0.2.0)

A Garmin-handheld-style GPS. It comes two ways from this one repo:

- **Android app (APK):** records tracks with the screen off. GitHub builds it automatically – see **[ANDROID.md](ANDROID.md)** for setup, install and updates.
- **Web app (PWA):** the same app in Chrome, installable from GitHub Pages (below). Handy on a tablet or PC, but it needs the screen on while recording.

## Put it online (GitHub Pages, about 5 minutes)

1. On GitHub, create a new **public** repository, e.g. `HiveEngineering/lost`.
2. Upload every file in this zip to the repository root: `index.html`, `sw.js`, `manifest.webmanifest`, the five `icon-*.png` files and this README.
3. Settings → Pages → Source: **Deploy from a branch**, branch **main**, folder **/ (root)** → Save.
4. After a minute the app is at `https://hiveengineering.github.io/lost/` (or `https://<your-user>.github.io/lost/`).

GPS needs https, so it has to be opened from GitHub Pages (or another https host), not as a file on the phone.

## Install on the phone

1. Open the address in **Chrome** on the phone.
2. Allow **Location** when asked. For the compass, nothing extra is needed on Android.
3. Chrome menu ⋮ → **Install app** (or **Add to Home screen**). It then opens full-screen like a normal app and works offline.

Updates: upload new files to the same repository. The app picks them up the next time it is opened with a connection.

## What it does

| Garmin / Avenza / QField feature | In Lost? |
|---|---|
| Map page with data fields | 4 data fields over the map; tap any one to change it. There are 16 choices, including speed, elevation, heading, accuracy, track distance and time, odometer, distance and time to the destination, sunset and location. |
| Map choices | **Topo:** OpenTopoMap, NRCan CanVec 1:50k, NRCan Canada Base Map, Esri World Topo, USGS Topo, OpenStreetMap. **Aerial:** Esri World Imagery (with or without labels), USGS imagery. **Lidar:** NRCan HRDEM bare-earth hillshade, surface hillshade (trees and buildings), colour relief and slope; Esri world hillshade; USGS 3DEP. **Overlays:** a hillshade over any map (multiply blend, adjustable), CanVec topo lines over aerials, and place names. You can also add your own XYZ or WMS map source. |
| Track log | Record / Pause / Stop. Choose Auto, Distance or Time logging and an accuracy filter. Each point is saved as it is recorded, so a track survives the app being closed and resumes on reopening. Gaps over 60 s start a new segment. |
| Pins (waypoints) | **Mark** saves your position; long-press the map, or use the crosshair, to drop a pin anywhere. Each pin has 12 symbols, 10 colours, notes and photos (camera or gallery). Position averaging is built in. You can type coordinates in DD, DDM, DMS, UTM, NS MTM 2010, NB or PEI stereographic. |
| Where To / Go To | The pin list is sorted by distance with direction arrows. Go To draws a line to the target, shows distance, bearing and ETA, and gives an arrival alarm (vibration). |
| Compass | Compass rose with a bearing pointer to the target. You can use true or magnetic north (WMM2025 declination). **Sight 'n Go** projects a pin along the bearing you are facing. |
| Trip computer | Odometer, moving and stopped time, moving and overall average, max speed, ascent and descent, max elevation, sunrise and sunset. A GPS status card shows accuracy. |
| Import | **KML, KMZ, shapefile** (.shp + .dbf + .prj, or a .zip), GPX, GeoJSON, and CSV (lat/long or easting/northing). A shapefile .prj is read automatically. Without one, the app suggests the most likely Atlantic coordinate system: UTM 19–21, NS MTM 2010, 1997 or ATS77, NB or PEI stereographic. Features can be tapped for their attributes, length or area, a ground profile, or Go To. Points can be copied to pins and lines to tracks. |
| Elevation | GPS height is converted from ellipsoid to sea level (EGM96 geoid). **Ground elevation** comes from NRCan **lidar (HRDEM, 1–2 m)**, then NRCan CDEM, then Copernicus 90 m worldwide. It is used for pins, for whole tracks when saved, for any long-pressed point, and for profiles of imported lines or measured lines. Tracks show a GPS-vs-ground elevation profile. |
| Measure | Tap points to get distance, the last leg's bearing and area, plus a ground profile. |
| Offline maps | Map tiles you view are kept for offline use. **More → Offline maps** saves a whole area (zoom range, tile count, delete later) for NRCan and USGS maps. |
| Export | GPX, KML, **KMZ with pin photos**, GeoJSON (for QGIS / QField) and CSV (with UTM and NS MTM 2010 columns). You can choose GPS or lidar elevation in the file. Files are shared through Android's share sheet or saved to Downloads. |
| Backup | Back up everything (tracks, pins, photos, layers) to one .zip, and restore it on any phone. |
| Pocket mode | Blacks out the screen while recording (saves battery on OLED phones). Press and hold to unlock. |

## Things to know

- **Web app only: keep the screen on while recording.** Android stops giving GPS to web apps soon after the screen turns off. The web app keeps the screen awake while recording; use Pocket mode to black it out. The **Android app** doesn't have this limit.
- **Lidar coverage:** NRCan HRDEM has lidar for most of the Maritimes, but not everywhere. Where there is none, the lidar maps are blank and ground elevation falls back to CDEM or Copernicus.
- **Not yet confirmed from a real phone:** whether NRCan's HRDEM point query and CDEM service allow browser requests (CORS). If they don't, ground elevation uses Copernicus 90 m automatically. The same applies to bulk "save area" downloads for NRCan maps, where the app reports it if a server refuses.
- Esri, OpenTopoMap and OpenStreetMap tiles are cached as you view them, but they are not offered for bulk download because of their terms.
- All data stays on the phone (IndexedDB). Use **More → Back up everything** regularly.

## Credits and licences

Map data: NRCan CanVec, CBMT and HRDEM (Open Government Licence – Canada), OpenTopoMap (CC-BY-SA), OpenStreetMap contributors (ODbL), Esri, USGS The National Map. Elevation: NRCan, Open-Meteo / Copernicus DEM. EGM96 geoid (via egm96-universal, MIT); World Magnetic Model 2025 (NOAA). Libraries: Leaflet 1.9.4 (BSD-2), proj4js (MIT), @tmcw/togeojson (BSD-2), shpjs (MIT), JSZip (MIT). Android app: Capacitor (MIT), @capacitor-community/background-geolocation (MIT).
