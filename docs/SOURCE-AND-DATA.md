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
