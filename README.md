# Workout Tracker

[![Latest Release](https://img.shields.io/github/v/release/sachinnwl/Workout-Tracker-Beta?label=Latest%20Release&color=22c55e)](https://github.com/sachinnwl/Workout-Tracker-Beta/releases/latest)
![Platform](https://img.shields.io/badge/Platform-Android%20%7C%20PWA-3b82f6)
![Offline First](https://img.shields.io/badge/Offline--First-Local%20Storage-8b5cf6)
![Capacitor 8](https://img.shields.io/badge/Capacitor-v8-0ea5e9)

An **offline-first 6-Day Push / Pull / Legs workout, readiness, and nutrition tracker** built with HTML, JavaScript, and Capacitor 8—featuring **Android Health Connect** sync, an **RPG XP Daily Quest engine**, and a **unified GitHub Actions pipeline** that publishes signed Android APKs and live OTA updates automatically.

---

## Key Highlights

- **6-Day PPL Split + Sunday Active Recovery (`plan-data.js`, `sunday.js`, `app.js`)**  
  Structured Push / Pull / Legs workouts with live set, volume, and PR tracking, built-in rest timers (`60s` / `90s` / `120s`), screen-awake lock, one-tap *Copy Last* / *All Done* actions, and Sunday mobility/recovery sessions.
- **Readiness & ACWR Engine + Health Connect Sync (`readiness-engine.js`)**  
  Calculates a daily **Readiness Score (0–100)** with target RIR guidance and **Acute:Chronic Workload Ratio (ACWR)** tracking. Connects natively to **Android Health Connect** (`@capgo/capacitor-health`) to pull Sleep and Resting Heart Rate data from wearables (such as Noise REP).
- **RPG XP & Auto-Claim Daily Quests (`rpg-engine.js`)**  
  Level and rank progression powered by collapsible Daily Quests that automatically claim XP as you log training sessions, hydration, and nutrition.
- **Fuel & Nutrition Tracker (`fuel-tracker.js`)**  
  Indian food macro logging with deduplicated basic foods, daily water intake tracking, and 15 built-in gym supplements.
- **Offline-First PWA & Native Android App (`sw.js`, `storage.js`)**  
  Works completely offline with local persistence, one-tap JSON backup/restore in **Data / Plan**, Service Worker caching, and automatic Android status bar icon syncing across dark and light themes.
- **Unified CI/CD & Self-Hosted OTA Updates (`release-and-ota.yml`)**  
  Every push to `main` automatically bumps versions, ships an instant in-app OTA `bundle.zip` via `@capawesome/capacitor-live-update`, compiles and signs `WorkoutTracker-release.apk`, and publishes a complete GitHub Release with a commit-based changelog.
- **Privacy-First (`privacypolicy.html`)**  
  Zero cloud accounts or third-party tracking—all workout, nutrition, and Health Connect data stays locally on your device.

---

## Download & Install (Android)

1. Open the [**Releases**](https://github.com/sachinnwl/Workout-Tracker-Beta/releases) page.
2. Download **`WorkoutTracker-release.apk`** from the latest release.
3. Install directly over any existing version (tap **Update**—do not uninstall) to keep all local logs intact.
4. **Tip:** Export a quick JSON backup from **Data / Plan** before major native APK upgrades.

### OTA vs. APK Updates
- **Web updates (UI, features, fixes):** Delivered automatically inside the app via `ota-latest/bundle.zip`—just close and reopen the app while online.
- **Native updates (Android plugins or permissions):** Install the latest `WorkoutTracker-release.apk` in place from Releases.

---

## Recent Highlights (`v8.1.x`)

- Added **Android Health Connect** integration (`@capgo/capacitor-health`) with automated `minSdkVersion = 26` builds.
- Added the **Readiness Score & ACWR** card with wearable Sleep & Resting HR sync and RIR targets.
- Upgraded **RPG Daily Quests** to auto-claim XP live from workout, hydration, and Fuel logs.
- Fixed Android **SystemBars** status icon contrast so icons stay crisp on both dark and light themes.
- Replaced split CI workflows with a single **Unified Release (OTA + Android APK)** workflow that attaches `WorkoutTracker-release.apk`, `bundle.zip`, and formatted changelogs to every release.

---

## Changelog

See [CHANGELOG.md](./CHANGELOG.md) for the full version history, or browse auto-generated release notes on each [GitHub Release](https://github.com/sachinnwl/Workout-Tracker-Beta/releases).
