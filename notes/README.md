# SamX Notes — integrated reader

SamX Notes is part of SamX Study and is deployed at [samxstudy.vercel.app/notes/](https://samxstudy.vercel.app/notes/). It is maintained in this repository, not in a separate Notes deployment.

The reader provides subject/unit/chapter browsing, English/Hinglish explanations, summaries, practice material, diagrams, search, bookmarks, chapter progress and winter-themed navigation. The published catalogue baseline contains 9 subjects, 36 units and 471 chapters.

## Edit and validate

Update `content.js` and matching `content-backup.json` after reviewing academic content. Run `node scripts/build-notes-data.mjs` and `node notes/check-release.mjs` from the main repository root. Run a local static server at the repository root and open `/notes/`. Verify direct access and embedded navigation from Study.

Owner Studio flags are not authentication. Local edits may take precedence over published data; export them before changing the catalogue or storage schema. Preserve source attribution and local MathJax license. The 471-topic release migrates exact-title chapter matches and unit bookmarks; old unmatched chapter records remain in legacy browser storage. Supabase academic_content notes_* payloads must carry the same edition. Content is independent revision material; verify against official university sources.
