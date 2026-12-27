# Changelog

All notable changes to **Workout Tracker** are documented in this file.

## [v8.1.2-FIX] - 2026-12-27

### Fixed
- **Sunday Active Recovery Split:** Added defensive guards in `resolvePplDayPlan()`, `getEffectivePlan()`, and `renderToday()` so Sundays (`getDay() === 0`, `day === 7`, or `planDay === 7`) always load `PLAN[7]` instead of falling back to `Push B`.
- **OTA Rollback to v7.1:**
  - Bumped service worker cache name in `sw.js` from `workout-tracker-pwa-v7.0.4` to `workout-tracker-pwa-v8.1.2-fix` and added `fuel-tracker.js` and `rpg-engine.js` to cached assets.
  - Switched app shell fetches (`.html`, `.js`, `.json`) to network-first with `cache: 'no-store'`.
  - Increased `LiveUpdate` `readyTimeout` in `capacitor.config.json` from `10000ms` to `30000ms` and set `autoBlockRolledBackBundles` to `false`.
- **CI/CD Hardening:** Removed hardcoded `v7.1-NYE` fallbacks from both GitHub Actions workflows so builds fail loudly if `APP_VERSION` cannot be detected.

### Added
- **Versioned GitHub Releases & Auto-Changelog:** Both `publish-ota-bundle.yml` and `build-android-apk.yml` now publish versioned releases (`tag_name: ${{ env.APP_VER }}`) with auto-generated release notes and attached `.apk` / `bundle.zip` assets.
