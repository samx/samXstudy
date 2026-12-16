# Source, data and caching architecture

## Current runtime map

- `index.html`: existing study shell and inline state; preserve its execution order.
- `src/features/library/`: course filtering and PDF viewer.
- `src/features/planner/`: planner behavior.
- `src/features/syllabus/`: syllabus interactions and priorities.
- `src/features/learning/`: contextual learning links.
- `src/ui/`: shared compact layout and page limits.
- `src/pwa/`: installation behavior. The service worker stays at root for its scope.
- `notes/`: current reader, reviewed content, diagrams and release checks.
- `assets/`, `focus-wallpapers/`, `focus-music/`: media. Keep licenses and existing URLs.
- `tests/`, `check.js`, `.github/workflows/`: automated checks.
- Existing theme CSS/JS and root inline logic are intentionally retained pending regression testing; do not assume older-looking files are unused.

## Data ownership

| Data | Authority and storage | Browser behavior |
| --- | --- | --- |
| Published syllabus, notes, papers metadata, dates | Supabase academic_content; reviewed repository fallback | Read-only public access; future split by course/subject/unit |
| PDF scans | Supabase Storage pyqs bucket | Fetch selected PDF, not entire library |
| Reviewed notes snapshot | notes/content.js and existing backup files | Offline fallback; keep source validation |
| Tasks, progress, settings, personal notes | Existing localStorage keys; no cloud student records | Preserve existing keys and backups |
| Media and third-party libraries | Current asset paths, licenses retained | Load when required; audio not service-worker cached |
| Admin drafts and secrets | Private authorized backend | Never put privileged keys or draft data in a public cache |

## Cache policy

- Root `sw.js` retains network-first HTML and existing code/data URLs to avoid stale UI. Precache is deduplicated and aligned with actual entry-point URLs, preserving notes offline support.
- New moved feature scripts use `?v=<12-character Git blob SHA prefix>` in both HTML and the precache manifest. They are cache-first only at that exact URL. When changing their content, regenerate the version in all entry points and the precache list; bump the release cache ID.
- Media and ranged requests: focus music and range requests bypass the service worker; external storage follows provider/browser behavior.
- Do not cache private data, admin drafts, POST requests or credentials. Current service worker handles only same-origin GETs.
- Future optimization: split large notes snapshots by subject/unit, cache selected public content on demand, retain a compact catalog and offline fallback. Add a bounded runtime cache with expiry before expanding content volume. Do not enable long-lived CDN caching for mutable legacy filenames.

## Migration and release

1. Keep existing routes, UI, storage keys and content stable; use preview branch and run static and browser smoke checks.
2. Split remaining inline code and theme layers only after mapping dependencies. Prefer feature modules and a single shared design token layer; do not move relative CSS/media without resolving URLs.
3. Introduce normalized academic catalog tables with indexes and published-only policies using additive migrations; backfill and compare against the current JSON snapshots before switching reads. Do not delete legacy data until verified.
4. Move large media to object storage/CDN only after preserving links and validating licenses. Avoid committing new large generated backups to Git; maintain one reviewed source and reproducible exports.
5. Measure mobile LCP/INP, payload sizes, offline behavior and API usage before and after. Use real traffic to decide on infrastructure upgrades.

No database schema, student storage keys, academic content or media files are modified by this first migration.

## Phase 2 implementation

- `src/core/` now contains configuration, existing study runtime and navigation; `src/data/` contains syllabus and drive paper configuration; `src/features/home/` contains home dashboard code and its base stylesheet. Classic script order is retained; the existing large runtime is separated from HTML, not yet split into independent internal modules.
- `notes/data/catalog.js` contains title/ID metadata; `notes/data/units/<subject>/<unit>.json` contains one complete unit. Generate with `node scripts/build-notes-data.mjs`; the release check verifies every chunk against canonical content. The full snapshot remains for studio editing/export and compatibility.
- Supabase read-only view `academic_note_units` projects published unit data from the existing authoritative table, respects underlying RLS and grants only SELECT to public client roles. No duplicate tables or data backfill needed.
- Student reader fetches the selected unit, preferring valid current-edition published data and retaining a bundled unit fallback. Personal data keys unchanged. Unit cache retains up to 72 previously fetched public unit URLs across shell updates. Offline reading requires the unit to have been opened previously; full library is not downloaded on initial launch.
- Existing audio and visual assets remain where they are until storage migration is verified. Existing theme layers remain until visual regression tests establish safe consolidation.

Runtime cache is bounded to 100 non-shell public asset URLs, separate from the 72-entry visited-unit cache. Private/API/owner requests bypass storage. A dedicated browser test checks that the catalog starts without downloading any unit and the selected reader downloads one unit.

## Phase 3: shared data, cleanup and release checks

- Study and Notes now use the same detailed syllabus source. The old public syllabus URL is a compatibility rewrite.
- Removed the retired root app/config/sync/paper files, the byte-identical duplicate Notes ecosystem stylesheet and the second byte-identical notes JSON backup. Git history retains the original files. Legacy stylesheet and backup URLs map to the canonical copies.
- Added read-only subject, topic and paper metadata views over the existing published content; verified anonymous counts (9 subjects, 36 units, 471 topics, 45 paper metadata records), no anonymous update privilege. This is normalized read access, not a physical table migration. The original content remains authoritative, so edits cannot drift between two stores.
- Added a bounded local 80-request/8-concurrency load smoke test. Browser suite uses the actual app section router rather than directly assigning URL hashes; failures still block release.
- Existing theme cascade, audio files and media URLs are retained pending visual and storage verification. Media source migration requires authenticated binary upload capability, verification and a playback smoke test. No credentials or speculative remote URLs are committed.

## Maintenance review — 2026-12-16

- Keep active root theme and integration layers in their existing paths until a dedicated visual-regression migration. Main, Notes and Aurora each load a different cascade; moving a CSS file can change relative asset resolution even when its rules stay identical.
- New code belongs under src/core (state and navigation), src/features/<feature> (behavior), src/ui (shared styles), src/data (public catalog configuration), or src/pwa (install integration). Keep standalone admin and notes entrypoints separate. Root sw.js must keep root scope.
- Ignore local dependencies, secret environment files, logs and browser test outputs via .gitignore. This does not remove already-tracked files or secrets from history.
- Service worker authorization, owner and admin/API exclusions now precede unit-cache dispatch; regression test covers public and excluded requests. Existing public unit cache and student localStorage are preserved.
- Mobile-only focus visibility and long tile text handling are tightened. Theme colors and desktop layout remain intentionally unchanged. Review browser CI and preview before merging; this is not a full visual or live-backend certification.
