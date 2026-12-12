# SamX Notes — Winter Shashi Edition

A static replacement release for `samx/samXnotes`. It uses the uploaded Shashi library as the entire published catalogue (not a merge with the previous repository's notes). The supplied 9 subjects / 36 units / 366 chapters remain unchanged. The SamX winter theme has been applied with pastel cards, snow caps, penguin mascot, floating dock, app switcher, Fredoka/Nunito/JetBrains Mono font stacks, light and dark themes, and a desktop-first 3 × 3 subject grid.

## Run and publish

1. Back up your existing Git repository and export any local Studio edits you want to retain. Update your local clone to the latest main branch.
2. Extract the ZIP **into the root of the existing `samXnotes` repo**. Replace matching files including `content.js`, `content-backup.json`, `samx-notes-backup.json`, `coverage-report.json` and `TOPIC-COVERAGE.md`. Copy `assets/` and `vendor/` directories and all theme files. Keep unrelated repo settings and files. Do not combine the previous content array with the new one.
3. In a terminal at the repo root run `node check-release.mjs`. Then use VS Code Live Server or `python -m http.server 8000` and open `http://localhost:8000/`.
4. Test the reader, language and mode toggles, interactive visuals, search, Studio, print and diagram loading. Review `git status` / `git diff` before committing; commit intended changes, then push main. Existing Vercel Git integration should redeploy if enabled.
5. Hard refresh the deployed site. New notes use the `samx:content-winter-shashi-v1` local library key so old browser-edited content cannot shadow them. The initial library is the new published `content.js`. Old local libraries remain exportable, not automatically loaded. Unit bookmarks use the existing key; chapter progress starts fresh under a new key because old chapter indices may not match the replacement. No old browser data is automatically deleted. Subsequent local Studio edits take precedence until exported or explicitly restored to the published library.

## Features
- English / Hinglish explanations; Summary / Full notes; worked examples, practice quizzes, formula blocks, concept maps, mnemonic tips, code, diagrams and interactive concept panels from the supplied archive.
- Direct chapter search, continue-reading shortcut, chapter completion progress, local bookmarks, theme switch and app links.
- Local MathJax SVG renderer under `vendor/mathjax/` (license retained). The deployed app still needs internet access unless browser caching happens to cover files; it is not a new offline PWA. Web fonts may fall back to system fonts.
- Notes Studio at `https://samxnotes.vercel.app/?owner=1#studio`. Exit via `https://samxnotes.vercel.app/?owner=0#home`. Studio is hidden from normal navigation; the query flag is **not authentication**. Save locally, export `content.js`, review and publish via GitHub. Existing central local Admin Portal from the ecosystem pack is separate and is not changed here.

## Validation scope
See `VALIDATION.txt`. The uploaded material is independent MDU H-Scheme revision content, not verified official notes or verified PYQs. Practice examples should not be described as actual past papers. No full production deployment or academic line-by-line verification was performed. Workshop/electrical material is theoretical and actual lab work needs qualified supervision.
