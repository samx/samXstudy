# SamX Study

**A student-first study workspace for MDU learners.** A winter-themed, responsive web app and installable PWA that brings planning, revision, notes, past papers and focus sessions together.

[Open SamX Study](https://samxstudy.vercel.app) · [SamX Notes](https://samxstudy.vercel.app/notes/) · [SamX Papers](https://samx-papers.vercel.app/pyqs/) · [Report an issue](https://github.com/samx/samXstudy/issues)

## What is included

| Module | Features |
| --- | --- |
| Home | Aurora Winter dashboard, tasks, progress, streaks and upcoming exams |
| Profile & settings | Course/branch/semester, language, appearance, responsive layout and backups |
| Syllabus | Subject/unit/topic checklists, progress and personal syllabus edits |
| Notes | Integrated reader at `/notes/`, search, English/Hinglish, summaries, diagrams and study progress |
| Papers | Companion SamX Papers library, subject-wise PYQs, external library sync and reader workspace |
| Planner | Tasks, deadlines, exam dates and Pomodoro session planning |
| Focus Timer | Focus/break sessions, winter artwork, music, fullscreen and responsive cards |
| Workspace | Persistent navigation between Study, Notes and Papers; fullscreen coordination |
| PWA | Installable app shell, offline fallback and network-first updates |

This is an independent student project, not an official university service. Academic material and dates should be cross-checked against MDU notices. No server or paid API is required for the core app. Optional Firebase sync is disabled unless explicitly configured.

## Architecture

The current production entry point is `index.html`: it loads the base application, core state and routes from src/. Additional scripts and styles layer the current interface on top. No bundler or framework migration is required to deploy.

| Path | Responsibility |
| --- | --- |
| `index.html` | Entry point; runtime, profile, state and routes are in src/core/ |
| `samx-aurora.html`, `samx-aurora.js` | Winter home dashboard and state bridge |
| `samx-master.js`, `samx-master.css` | Main shared enhancements and visual system |
| `samx-aurora-tools.*`, `samx-focus-native.css`, `samx-focus-studio.css` | Current focus experience and shared tools |
| `src/features/planner/`, `src/features/syllabus/`, `samx-planner.css` | Planner and syllabus enhancements |
| `samx-workspace.js`, `samx-fullscreen.js`, `samx-five-nav.js` | Navigation, embedded workspaces, fullscreen |
| `samx-winter.*`, `samx-xmas.*`, `samx-v2.*`, `samx-ecosystem.*` | Existing theme and compatibility layers |
| `notes/` | Integrated notes reader, content and assets |
| `focus-music/`, `focus-wallpapers/` | Focus assets; retain source attribution |
| `manifest.json`, `sw.js`, `vercel.json` | PWA and deployment/cache configuration |
| `src/data/`, `src/core/` | Canonical syllabus and runtime configuration; retired root counterparts are in Git history. |
| `check.js`, `.github/workflows/`, `docs/` | Validation, automation and maintenance documentation |

## Local development

Prerequisites: Git, Node.js 22+ and Python 3 (or any local static server).

```bash
git clone https://github.com/samx/samXstudy.git
cd samXstudy
node check.js
node notes/check-release.mjs
python -m http.server 8000
```

Open `http://localhost:8000/`. Use a local HTTP server rather than double-clicking HTML so service workers and relative paths work correctly. External papers, audio and fonts may need internet access.

## Content maintenance

- **Notes:** update the reviewed catalogue under `notes/`; keep `notes/content-backup.json` in sync with `notes/content.js`. Run the notes release checker.
- **PYQs:** publish companion papers and dates in the [SamX Papers repository](https://github.com/samx/samX-Papers), whose `library.json` is read by the main app. Preserve subject/year/semester metadata and source rights.
- **Syllabus:** production syllabus data and course mapping are in `src/data/syllabus-data.js`. Verify against the current university syllabus before publishing.
- **Focus music:** preserve the existing music preparation workflow and source/license file; audio is not precached by the main service worker.

## Deployment and updates

Production is hosted on Vercel. A push to the connected production branch should trigger a new deployment if Git integration is enabled. `vercel.json` requests revalidation for HTML, JS, CSS and JSON; `sw.js` fetches app code from the network first and uses exact cached URLs offline. A running study session is not forcibly reloaded. Reopen or refresh after a new deployment becomes ready.

When changing the app shell, bump the cache identifier and update the precache list in `sw.js` together with the changed asset URLs. Do not clear localStorage to fix a cache problem.

## Project maintenance

See [maintenance guide](docs/MAINTENANCE.md), [architecture notes](HANDOFF.md), [changelog](CHANGELOG.md) and [contributing guide](CONTRIBUTING.md). Use small, focused commits and validate mobile and desktop before promoting changes.

Built and maintained as the SamX student study ecosystem.

Legacy standalone PYQ Studio and unused cinematic focus stylesheet were removed. Old Study paper routes redirect to the Papers companion. Syllabus ratings are advisory; unverified OCR frequency evidence has been removed.

## Source organization

See [source and data architecture](docs/SOURCE-AND-DATA.md) for the folder map, storage rules, cache policy and safe migration steps. Feature JavaScript now lives under `src/`; legacy public URLs are retained as Vercel rewrites. Entry points and styles remain in their original locations during this first migration.

Notes are now generated into a lightweight catalog and 36 unit files using `node scripts/build-notes-data.mjs`; run `node notes/check-release.mjs` before publishing. See [source and data architecture](docs/SOURCE-AND-DATA.md).

## Admin portal

The authenticated content workspace is at `/admin/`. Configure your own Supabase content-admin account using [the activation and security guide](docs/ADMIN-PORTAL.md). Student login is not required.
