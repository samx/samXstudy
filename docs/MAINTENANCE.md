# Maintenance and release checklist

## Before editing

1. Pull the latest main branch and create a focused branch for larger changes.
2. Identify the active entry point and its overrides using the README. Do not blindly move files or delete apparently duplicate styles: the current cascade and iframe references matter.
3. Back up local study/notes exports before any schema migration.

## Before deploying

- Run `node check.js` and `node notes/check-release.mjs`.
- Test first-time setup and an existing profile; verify saved tasks, progress, bookmarks and preferences.
- Test Home, syllabus, Notes, Papers, planner, timer (start/pause/resume), fullscreen and Back on a narrow mobile and desktop viewport.
- Verify audio playback after a user gesture; test external Papers availability and network errors.
- For shell changes bump `CACHE` in `sw.js` and list the exact changed URLs, including query versions. Check offline fallback after one successful online visit.
- Verify that a new deployment loads fresh code on reopening; an already open tab is intentionally not force-reloaded.

## Vercel

Keep production connected to `main` with the existing static hosting settings. Check the deployment commit SHA and Ready status. If the Git deployment fails, inspect logs before redeploying. If manually redeploying, select the intended commit; a redeploy alone does not fix an old service-worker cache.

Do not change routing, project roots, or domain ownership without checking both embedded workspaces. The Papers project has a separate deployment.

## Data and content

Only change Cache Storage for shell updates, never user localStorage or IndexedDB. Review source rights and academic accuracy before publishing notes, images or exam papers. Owner-mode controls are not authentication. Store no credentials in public client code.

## Rollback

Revert the faulty commit rather than rewriting main history. Redeploy the resulting commit and use a new cache version if app-shell files changed. Verify the same mobile/desktop checklist.
