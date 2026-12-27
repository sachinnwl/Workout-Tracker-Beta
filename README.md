# Workout Tracker

![Latest Release](https://img.shields.io/github/v/release/sachinnwl/Workout-Tracker-Beta?style=flat-square&color=22c55e)
![Platform](https://img.shields.io/badge/platform-Android%20%7C%20PWA-0b1020?style=flat-square)
![Offline First](https://img.shields.io/badge/offline--first-local%20storage-38bdf8?style=flat-square)

An **offline-first 6-Day Push / Pull / Legs workout, cardio, and nutrition tracker** built with HTML, JavaScript, and Capacitor 8—featuring an RPG XP progression system and automated GitHub Releases with APK builds and OTA updates.

---

## Features

- **6-Day PPL Split + Sunday Active Recovery** — Structured Push / Pull / Legs training with bodyweight/mobility recovery on Sundays.
- **Fuel & Nutrition Tracker** — Indian food macro logging, deduplicated basic foods, and 15 built-in gym supplements (`fuel-tracker.js`).
- **RPG XP Engine** — Daily quests with one-time locked XP and collapsible quest cards (`rpg-engine.js`).
- **Offline-First PWA & Android App** — Local data persistence with JSON export/import backup and Service Worker caching (`sw.js`).
- **Self-Hosted OTA Updates** — Pulls updates via `ota-manifest.json` using `@capawesome/capacitor-live-update`.

---

## Download & Install (Android)

1. Go to the **[Releases](https://github.com/sachinnwl/Workout-Tracker-Beta/releases/latest)** page.
2. Download the latest **`WorkoutTracker-release.apk`** (or `WorkoutTracker-debug.apk`).
3. Install on your Android device.  
   *Tip:* Always export a JSON backup from **Data / Plan** before switching between major APK builds.

---

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for the full release history, or view auto-generated notes on each [GitHub Release](https://github.com/sachinnwl/Workout-Tracker-Beta/releases).

### Latest: `v8.1.2-FIX`
- Fixed Sunday Active Recovery split fallback in `resolvePplDayPlan()`, `getEffectivePlan()`, and `renderToday()`.
- Fixed OTA rollback to `v7.1` by bumping `sw.js` cache to `v8.1.2-fix`, adding `fuel-tracker.js` / `rpg-engine.js`, and using `cache: 'no-store'` network-first fetches.
- Increased `LiveUpdate` `readyTimeout` to `30000ms` and disabled `autoBlockRolledBackBundles` in `capacitor.config.json`.
- Removed `v7.1-NYE` fallbacks and added versioned GitHub Releases with attached APKs and auto-generated changelogs.
