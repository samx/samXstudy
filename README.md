# SamX Study

**A student-first academic workspace for MDU learners — syllabus, bilingual notes, previous-year papers, planning and focus in one installable web app.**

[![Validation](https://github.com/samx/samXstudy/actions/workflows/validate.yml/badge.svg)](https://github.com/samx/samXstudy/actions/workflows/validate.yml)

[Open Study](https://samxstudy.vercel.app/) · [Notes](https://samxstudy.vercel.app/notes/) · [PYQ Library](https://samxstudy.vercel.app/#pyq) · [Install](https://samxstudy.vercel.app/install.html) · [Report an issue](https://github.com/samx/samXstudy/issues)

> Independent student project, not an official MDU service. Verify examination schedules, syllabus editions and paper provenance against university sources. This README describes the repository inspected on 16 December 2026, not a guarantee of live service availability or academic completeness.

## Contents

- [Features](#features)
- [Academic coverage](#academic-coverage)
- [Architecture](#architecture)
- [Repository structure](#repository-structure)
- [Data and backend](#data-and-backend)
- [Local development](#local-development)
- [Content publishing](#content-publishing)
- [Caching and PWA](#caching-and-pwa)
- [Testing and deployment](#testing-and-deployment)
- [Security and privacy](#security-and-privacy)
- [Roadmap and limitations](#roadmap-and-limitations)
- [Contributing and resources](#contributing-and-resources)

## Features

| Workspace | Current implementation |
| --- | --- |
| Home | Aurora dashboard, winter artwork, study progress, tasks and upcoming exams |
| Profile and settings | Course/branch and semester selection, appearance, language/preferences and local backup/reset |
| Syllabus | Course-scoped subjects, units and topics, completion tracking, personal additions and contextual learning links |
| Notes | Integrated reader; English and Roman Hinglish, summaries, formulas, worked examples, diagrams, code, search, bookmarks and progress |
| PYQ library | Native course/subject/year PDF browsing, Supabase Storage listing, original PDF reader, refresh and direct-open fallback on load failure |
| Planner | Tasks, deadlines, datesheet, exam planning and study-session tools |
| Focus | Focus/break timer, themed templates, wallpapers, music playlists, track selection and volume |
| Learn with AI | Opens a contextual ChatGPT prompt for the selected topic; not an embedded AI model or paid API |
| Owner tools | Local Notes/PYQ Studio and datesheet editing/export workflows; **not authenticated online administration** |
| PWA | Installable web app, responsive layouts, cached shell and previously opened units when available offline |

Study and Notes share course scope and theme preferences. The root application owns embedded Notes navigation; the PDF viewer supports browser Back/Escape and requests fullscreen where supported. Browser and OS restrictions can prevent fullscreen or status-bar hiding. The historical [SamX Papers companion](https://github.com/samx/samX-Papers) remains a separate project; the primary student PYQ entry is now the native library in Study.

## Academic coverage

The bundled Notes catalogue contains **9 subjects, 36 units and 471 chapters** in the current edition. These are repository catalogue counts, not a claim that every possible university question or syllabus edition has been covered.

| Subject | Catalogue ID | Units |
| --- | --- | ---: |
| Mathematics I | `maths1` | 4 |
| Semiconductor Physics | `physics` | 4 |
| Basic Electrical and Electronics Engineering | `beee` | 4 |
| Engineering Chemistry | `chem` | 4 |
| Workshop Technology | `wt` | 4 |
| Universal Human Values | `uhv` | 4 |
| Programming for Problem Solving | `pps` | 4 |
| Internet of Things | `iot` | 4 |
| English | `english` | 4 |

The current Semester 1 branch mapping in [syllabus-data.js](src/data/syllabus-data.js) groups CSE Data Science and AI/ML into Mathematics I, Chemistry, BEEE, Workshop and UHV. CSE Core, CST and IT use Mathematics I, Physics, PPS, IoT and English. The full nine-subject catalogue is not the default semester load for every student. The branch map is application configuration, not independent verification of official university regulations.

See [Notes coverage](notes/TOPIC-COVERAGE.md) and [source information](notes/sources.html). Treat legacy-scheme papers as related practice unless the course, code and scheme have been verified.

## Architecture

SamX Study is a static, progressively enhanced application. It uses **HTML, CSS and vanilla JavaScript**, classic scripts and browser APIs, hosted on **Vercel**. There is no Next.js/React build, package.json, npm start command or custom application server in this repository.

| Layer | Technology / responsibility |
| --- | --- |
| Frontend | Static HTML, CSS, JavaScript, responsive card/tile interfaces |
| Runtime | Existing Study state, hash navigation, shared feature modules |
| Mathematics | Locally vendored MathJax in Notes |
| PDF rendering | PDF.js 4.10.38, pinned CDN module and worker; browser fallback |
| Backend | Supabase PostgreSQL published content, read-only catalog views, public PDF storage |
| Personal state | Browser localStorage, local backups |
| Offline | Service worker, Cache Storage, web app manifest |
| Hosting | Vercel static deployment and URL compatibility rewrites |
| Validation | Node.js checks, Playwright Chromium, GitHub Actions |

```mermaid
flowchart TD
    U[Student browser] --> W[Study shell on Vercel]
    W --> H[Aurora home and planner]
    W --> S[Syllabus and focus]
    W --> N[Integrated Notes reader]
    W --> P[Native PYQ library]
    W --> L[Local personal state]
    N --> C[Public academic content and views]
    N --> F[Bundled catalogue and unit JSON]
    P --> B[Supabase pyqs bucket]
    W --> C
    W --> SW[Service worker and public caches]
    N --> SW
    O[Authorized content maintainer] --> C
    O --> B
    O --> G[Reviewed repository content]
    G --> W
```

## Repository structure

```text
samXstudy/
├── index.html                     # Main app shell and script loading order
├── samx-aurora.html               # Aurora dashboard document
├── install.html                   # PWA installation page
├── src/
│   ├── core/                      # config, navigation, study runtime
│   ├── data/                      # syllabus and paper configuration
│   ├── features/
│   │   ├── home/                  # Dashboard JS and CSS
│   │   ├── learning/              # Contextual AI links
│   │   ├── library/               # Course scope and PDF viewer
│   │   ├── planner/               # Planner behavior
│   │   └── syllabus/              # Topic interactions and priorities
│   ├── pwa/                       # Install and service worker registration
│   └── ui/                        # Shared layout, math and compact sections
├── notes/
│   ├── index.html, app.js         # Reader shell and behavior
│   ├── content.js                 # Reviewed full content snapshot
│   ├── content-backup.json        # Matching content export
│   ├── data/
│   │   ├── catalog.js             # Lightweight subject/unit/topic metadata
│   │   └── units/                 # 36 separately loadable unit JSON files
│   ├── visuals.js, rich-notes.js  # Visuals and rich reader enhancements
│   ├── vendor/mathjax/            # Vendored math renderer and license
│   └── check-release.mjs          # Notes consistency validator
├── assets/                        # Shared visual assets
├── focus-music/                   # Playlist manifest, audio and attribution
├── focus-wallpapers/              # Focus imagery
├── scripts/
│   └── build-notes-data.mjs       # Reproducible catalogue/unit generation
├── supabase/migrations/           # Published read-only catalog views
├── tests/                        # Local load and browser smoke checks
├── .github/workflows/             # CI and audio preparation
├── docs/                         # Maintenance and architecture guidance
├── samx-*.js, samx-*.css          # Existing design/compatibility layers
├── library.json                   # Bundled library metadata fallback
├── manifest.json                  # PWA identity and install configuration
├── sw.js                          # Root-scope service worker
├── vercel.json                    # Cache headers, rewrites, redirects
└── check.js                       # Static repository validator
```

The codebase is partly modularized. Root theme and workspace scripts are still active compatibility layers; do not remove them solely because their names look old. Keep script order, relative asset references, storage contracts and public URLs intact. See [source and data architecture](docs/SOURCE-AND-DATA.md).

## Data and backend

| Data | Current authority / storage |
| --- | --- |
| Published academic records | Supabase `academic_content`, with reviewed bundled fallbacks where implemented |
| Unit content | `academic_note_units` read-only view; generated local unit JSON fallback |
| Subject/topic/paper metadata | `academic_subject_catalog`, `academic_topic_catalog`, `academic_paper_catalog` read-only views |
| Course mapping and syllabus | `src/data/syllabus-data.js` and published content where used |
| PDF files | Supabase Storage bucket `pyqs` |
| Library metadata | Published content and `library.json` |
| Datesheet | Published `datesheet` record; local owner drafts/exports |
| Student tasks, profile, progress and preferences | Browser localStorage; Study uses `mochi-study-v1`, Notes uses `samx:`-prefixed keys |
| Music and artwork | Existing repository assets and playlist manifest |

The database views project existing published JSON content; they are not a separate duplicated physical content store. The SQL migrations use invoker-security views and grant SELECT to public client roles. Underlying table policies must permit only appropriate published reads. Migrations here assume the existing Supabase schema and do **not** bootstrap a brand-new project from scratch.

The reader loads compact catalogue metadata first, then fetches one selected unit. Remote content must match the expected edition and chapter IDs/titles; bundled unit data supplies a fallback. Full content remains available for Studio editing/export and compatibility.

### Backend setup for maintainers

1. Use the existing authorized Supabase project or provision a separate development project with an equivalent schema, RLS policies and public-content records.
2. Apply the versioned [view migrations](supabase/migrations/) in order after reviewing dependencies and permissions.
3. Configure the `pyqs` storage bucket for public paper reads/listing as needed, with writes restricted to authorized maintainers.
4. Review public client endpoint/key references in the Study runtime and Notes reader when changing projects. A publishable/anon key is not a secret or an authorization boundary.
5. Publish reviewed records, verify anonymous reads and denied anonymous writes, then test bundled fallback and PDF access.

No database service-role key, database password or privileged token belongs in browser code, README files or the public repository. Optional Firebase configuration is currently null; the default student experience does not require login or cloud student records.

## Local development

Prerequisites: Git, Node.js 22 (matches CI), and Python 3 or an equivalent static HTTP server.

```bash
git clone https://github.com/samx/samXstudy.git
cd samXstudy
node check.js
node notes/check-release.mjs
python -m http.server 8000
```

Open [http://localhost:8000/](http://localhost:8000/) or [http://localhost:8000/notes/](http://localhost:8000/notes/). On systems where Python is installed as `python3`, use that command instead. Do not open the HTML directly using file URLs: network loading, origin checks and service workers depend on HTTP.

The normal app has no dependency-install or compilation step. Internet access is needed for live Supabase data, external links and some reader resources. A local Python server does not reproduce Vercel redirects and rewrites; use a Vercel preview to validate those.

## Content publishing

### Notes and syllabus

1. Verify the current course, scheme, semester and topic list against authoritative material.
2. Edit the canonical syllabus or reviewed Notes snapshot; keep the matching JSON backup synchronized.
3. Keep stable subject, unit and chapter IDs where possible to preserve progress.
4. Regenerate and validate the derived content:

```bash
node scripts/build-notes-data.mjs
node notes/check-release.mjs
node check.js
```

5. Publish matching, reviewed `notes_*` academic records through authorized backend access; the current reader expects edition `bilingual-471-v1`.
6. Verify course scope, language switching, math/diagrams, direct and embedded reader navigation, bookmarks and offline fallback.

Notes should explain concepts accurately in English and Hinglish, include useful examples and revision material, preserve attribution and label verified past questions separately from practice questions. Generated units should not be edited independently of the reviewed source.

### PYQ PDFs

Upload authorized PDFs through the Supabase Storage dashboard into the `pyqs` bucket. Keep public writes disabled.

```text
sem<1-8>__<subject-slug>__<YYYY-MM>__<paper-code-or-unknown>__<original-or-theme-slug>.pdf
sem1__maths-i__2025-12__24002__original.pdf
```

The second line is an example filename format, not a claim about an actual available paper. Use lowercase names, double-underscore separators and the correct semester, subject, session and code. Do not label converted study copies as original scans. Refresh the PYQ library, select the course/subject/year and verify the file opens on desktop and mobile. See [PDF library guide](docs/PDF-LIBRARY.md).

### Datesheets, assets and Studio

- Publish dates only after checking the official notice, course, semester, paper code, date and time; keep source provenance.
- Owner Studio saves/exports local edits. Publishing to everyone requires a reviewed repository update or authorized backend write; a browser owner flag does not grant backend permissions.
- Keep audio, font and image licenses with the assets. The music preparation workflow and [source attribution](focus-music/LICENSE-SOURCE.txt) describe the existing audio pipeline.

## Caching and PWA

- HTML/documents and mutable shell resources favor network freshness with exact-URL offline fallback. Versioned assets may use cache-first behavior.
- `sw.js` owns the shell release cache and maintains separate bounded caches for **72 visited unit URLs** and **100 other runtime asset URLs**.
- Initial catalogue loading does not fetch every unit. Offline unit access depends on prior successful loading/caching; the entire library is not available offline by default.
- Cross-origin requests, non-GET requests, audio under `focus-music/` and range requests bypass the service worker.
- Vercel config prevents stale HTML/JS/CSS/JSON responses and preserves selected old paths through rewrites.
- When changing cached code, update versioned asset references and the matching precache entries together; bump the release cache ID as appropriate. Do not clear personal localStorage to resolve an app-shell cache issue.

Use the browser's Install app / Add to Home Screen option or the installation page where supported. This is a PWA, not a native APK or app-store distribution. Fullscreen and offline behavior vary by browser/device.

## Testing and deployment

### Static checks

```bash
node check.js
node notes/check-release.mjs
```

### Browser and local load checks

Install the pinned development-only dependencies used by CI:

```bash
npm install --no-save --no-package-lock playwright@1.51.1 pdfjs-dist@4.10.38
npx playwright install chromium
```

With the local static server running on port 8000, execute:

```bash
node tests/static-load.mjs
node tests/notes-loading.mjs
node tests/admin-smoke.mjs
node tests/service-worker.mjs
node tests/smoke.mjs
```

Linux CI uses `npx playwright install --with-deps chromium`. The load smoke is deliberately restricted to a local server (80 requests, concurrency 8); it is not proof of production capacity. The Notes test checks lazy unit loading. The browser smoke covers core desktop/mobile behavior; external services, full audio playback and device-specific fullscreen require separate checks. Do not commit the generated dependency directory or test artifacts.

### Release checklist

- [ ] Review changes and run static, notes and browser checks.
- [ ] Verify mobile and desktop layouts, navigation and personal-state persistence.
- [ ] Verify live published content, PDF rendering, datesheet, focus music and permissions when affected.
- [ ] Ensure no private credentials, drafts, student data or unlicensed content are committed.
- [ ] Check cache versions and compatibility routes for changed assets.
- [ ] Review GitHub Actions results and Vercel preview before promoting risky changes.
- [ ] Verify the production deployment and refresh/reopen behavior.

The [validation workflow](.github/workflows/validate.yml) runs on pushes to main, pull requests and manual dispatch. Vercel serves the repository as a static site using `vercel.json`; a push to the production-connected branch should trigger deployment if the Git integration is enabled. No framework build is required. A successful commit is not itself confirmation that CI or deployment passed.

## Security and privacy

- The default student workflow has no required account; personal Study and Notes state remains in browser storage. Clearing browser/site data can remove progress and drafts; export backups first.
- Public content and PDF reads must remain separate from private drafts and authorized writes. Enforce access server-side using Supabase RLS and Storage policies.
- Owner mode and local Studio flags are UI conveniences, **not authentication or authorization**.
- Treat content and URLs as untrusted input; preserve escaping, origin checks and safe external-link behavior. Review new dependencies and third-party scripts.
- Contextual AI links, external resources and backend requests are subject to their own providers' policies. Do not include unnecessary personal information in prompts or published records.
- No privileged credentials or private records should enter Git history or public caches.

## Roadmap and limitations

| Area | Remaining work / verification |
| --- | --- |
| Admin | Existing authenticated portal at /admin/; verify activation, role permissions, publication and audit workflow against the live backend |
| Architecture | Consolidate remaining inline/classic runtime and theme layers after regression tests |
| Academic content | Expand verified course/semester coverage, provenance, and actual PYQ-to-topic mapping |
| Mobile | Real-device responsive, accessibility, fullscreen and touch testing |
| Performance | Measure live mobile performance, PDF load times, storage and API usage; migrate media only after verification |
| Reliability | Test live backend failures, publication permissions, audio and offline updates |
| Documentation | Keep this README and technical guides aligned with implemented changes |

These are future improvements or remaining checks, not features claimed to have been completed. Existing implementation is designed for an evolving student project; no production-scale load or security certification is claimed.

## Contributing and resources

Use focused branches/commits, preserve existing public routes and local state, include tests for behavior changes and document new data contracts. Prefer additive database changes and reviewed content over speculative deletions.

- [Contribution guide](CONTRIBUTING.md)
- [Maintenance guide](docs/MAINTENANCE.md)
- [Source and data architecture](docs/SOURCE-AND-DATA.md)
- [Native PDF library](docs/PDF-LIBRARY.md)
- [Stability audit](docs/STABILITY-AUDIT.md)
- [Notes guide](notes/README.md)
- [Handoff](HANDOFF.md) and [changelog](CHANGELOG.md)

**License:** No top-level project LICENSE file was present in the inspected repository. Public visibility does not by itself grant permission to reuse the code or academic/media content. Respect individual source licenses, including the vendored MathJax license and audio attribution.

Built as the SamX student study ecosystem.

## Admin portal

The authenticated content workspace is at `/admin/`. Configure your own Supabase content-admin account using [the activation and security guide](docs/ADMIN-PORTAL.md). Student login is not required.
