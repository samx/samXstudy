# SamX Study — current handoff

Last maintenance review: 2026-12-16. The README is the current file map; older instructions referring to `js/`, `css/`, `tools/` or a standalone notes repo are obsolete.

## Runtime contracts

- Main application: `index.html` (shell), `src/core/study-runtime.js` (state, routes, planner and library), and `src/data/syllabus-data.js` (syllabus), with layer scripts loaded in the order declared there. Do not change script ordering casually.
- Home: `samx-aurora.html` iframe bridged by `samx-aurora.js` to the parent state.
- Notes: `/notes/` on the same origin; PYQs: the native Study library at /#pyq; the companion deployment is separate.
- `samx-workspace.js` keeps embedded sections mounted; `samx-fullscreen.js` coordinates fullscreen. Preserve their validated origin checks.
- Main saved data key: `mochi-study-v1`. Preserve existing localStorage keys, backup compatibility and study session state. Notes uses its own keys.
- Existing owner flags are UI controls, not real authentication. The separate /admin/ portal uses configured backend authentication; see docs/ADMIN-PORTAL.md. Do not store API secrets or enable cloud access without configured auth and rules.
- Local shell caching is owned by `sw.js`. Do not indiscriminately clear browser storage. Keep current file paths until a tested migration.
- The companion Papers project has a separate deployment and cache lifecycle.
- Academic materials and dates are independent revision resources, not official or guaranteed accurate.

See [README](README.md) and [maintenance guide](docs/MAINTENANCE.md). 
