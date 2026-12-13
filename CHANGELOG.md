# Changelog

## 2026-12-13 — consolidation baseline

- Documented the existing Aurora Winter dashboard, integrated Notes, Papers workspace, planner, syllabus and native winter Focus Timer.
- Replaced stale file-path documentation and repaired the static repository checker.
- Added Vercel revalidation headers, exact-URL offline cache fallback and service worker update checks on app return.
- Retained existing routes, UI layers, content and user-data keys.
- Added maintenance, contribution and release guidance.

Earlier changes remain in Git history. This is a maintenance baseline, not a declaration that every feature has passed browser acceptance testing.

## 2026-12-13 — stability and performance

- Extracted repeated dashboard artwork without redesigning it.
- Revalidate shell resources and precache the extracted assets.
- Added desktop/mobile Chromium smoke checks and audit notes.
