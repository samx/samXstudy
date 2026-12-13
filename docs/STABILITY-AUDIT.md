# Stability and performance audit — 2026-12-13

## Implemented

- Extracted five byte-identical WebP artworks from the Aurora dashboard HTML, including five repetitions of the same landscape and two of the same mascot. Original image bytes and existing CSS/HTML dimensions are retained.
- Dashboard document size (UTF-8): approximately 625 KB before, 43 KB after (uncompressed HTML only). Images now have independent cacheable URLs; compressed network transfer and page timings have not yet been measured.
- Updated dashboard script/iframe versions and service-worker precache list. Code requests revalidate using conditional HTTP requests rather than bypassing the browser HTTP cache on every request.
- Added automated desktop/mobile Chromium smoke coverage for setup, dashboard artwork, core routes, focus start/pause, profile persistence and notes rendering. External resources are blocked in this deterministic local test; full live Papers, audio, fullscreen and real device testing remain separate.

No academic content, storage schema, theme, layout or routing was intentionally changed. Do not remove legacy layers until coverage supports doing so.
