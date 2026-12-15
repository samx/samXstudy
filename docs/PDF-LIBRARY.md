# Native PYQ PDF library

Storage bucket: `pyqs` in the existing Supabase project. Students need no login. Upload PDF files as the authenticated project owner in the Supabase Storage dashboard; keep public writes disabled. The app lists root objects whose names follow:

`sem1__maths-i__2025-12__24002__original.pdf`

Format: `sem<1-8>__<subject-slug>__<YYYY-MM>__<paper-code-or-unknown>__<original-or-theme-slug>.pdf`.

The original scan uses `original`; generated images converted to PDF use their theme slug. Do not label converted study copies as original scans. Keep all names lowercase and use the two underscores as separators. After uploading, open PYQ Library and press Refresh. Legacy Physics I and II are separate subjects, not automatically relabelled Semiconductor Physics. The native browser PDF viewer provides zoom and pagination where supported; Open PDF is the mobile fallback. No browser service keys or student records are used.

## Course scope
The default library follows the selected course and semester using the existing syllabus branch mapping. All shows all uploaded PDFs; subjects and years use progressive four-item previews. Physics I is labelled a legacy scheme and is shown as related practice for mapped Physics subjects, not as a verified Semiconductor Physics examination. Unmapped branches show an empty state with the All option. Notes use the same syllabus mapping by subject ID.

## Minimal PDF reader
Papers now open in a full-viewport native dialog with a single close button. PDF.js 4.10.38 (pinned jsDelivr legacy build and matching worker) renders original PDF bytes to high-resolution canvases, with lazy page rendering and width fitting on mobile and desktop. Native browser zoom is available where supported. On load failure only, retry and direct-open fallback are displayed. Browser Back and Escape close the viewer. The renderer requires connectivity to the PDF and PDF.js CDN on first load; no new storage permissions or content writes are used.

The reader requests native browser fullscreen on the initial paper click, before opening its full-viewport dialog. If unsupported or denied, it keeps the full-viewport layout. The sole normal-mode control is a top-left back arrow; it restores the previous paper list and exits fullscreen only when the reader entered it.

The viewer is now edge-to-edge with no normal-mode controls. The native browser fullscreen exit, browser Back, or Escape returns to the paper list; unsupported fullscreen uses browser Back/Escape. PDF.js is warmed on entry to the PYQ library and the worker module is preloaded; the original PDF and render-quality limits are unchanged. Page aspect ratio is preserved, so a page shorter than the screen naturally leaves space below it.

December 16: PYQ subject/year are encoded in the top-level hash so Browser Back restores one step. Entering #pyq resets the library. The embedded Notes frame is prewarmed once after idle and the parent owns note navigation. Versioned assets use cache-first in the current service-worker cache; documents remain network-first. PDF data fetch overlaps PDF.js loading. Fullscreen status bar remains browser/OS-controlled; the manifest already requests fullscreen.
