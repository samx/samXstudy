# Native PYQ PDF library

Storage bucket: `pyqs` in the existing Supabase project. Students need no login. Upload PDF files as the authenticated project owner in the Supabase Storage dashboard; keep public writes disabled. The app lists root objects whose names follow:

`sem1__maths-i__2025-12__24002__original.pdf`

Format: `sem<1-8>__<subject-slug>__<YYYY-MM>__<paper-code-or-unknown>__<original-or-theme-slug>.pdf`.

The original scan uses `original`; generated images converted to PDF use their theme slug. Do not label converted study copies as original scans. Keep all names lowercase and use the two underscores as separators. After uploading, open PYQ Library and press Refresh. Legacy Physics I and II are separate subjects, not automatically relabelled Semiconductor Physics. The native browser PDF viewer provides zoom and pagination where supported; Open PDF is the mobile fallback. No browser service keys or student records are used.

## Course scope
The default library follows the selected course and semester using the existing syllabus branch mapping. All shows all uploaded PDFs; subjects and years use progressive four-item previews. Physics I is labelled a legacy scheme and is shown as related practice for mapped Physics subjects, not as a verified Semiconductor Physics examination. Unmapped branches show an empty state with the All option. Notes use the same syllabus mapping by subject ID.
