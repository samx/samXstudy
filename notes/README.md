# SamX Notes — integrated reader

SamX Notes is part of SamX Study and is deployed at [samxstudy.vercel.app/notes/](https://samxstudy.vercel.app/notes/). It is maintained in this repository, not in a separate Notes deployment.

The reader provides subject/unit/chapter browsing, English/Hinglish explanations, summaries, practice material, diagrams, search, bookmarks, chapter progress and winter-themed navigation. The published catalogue baseline contains 9 subjects, 36 units and 366 chapters.

## Edit and validate

Update `content.js` and matching `content-backup.json` / `samx-notes-backup.json` after reviewing academic content. Run `node notes/check-release.mjs` from the main repository root. Run a local static server at the repository root and open `/notes/`. Verify direct access and embedded navigation from Study.

Owner Studio flags are not authentication. Local edits may take precedence over published data; export them before changing the catalogue or storage schema. Preserve source attribution, local MathJax license and existing progress keys. Content is independent revision material; verify against official university sources.
