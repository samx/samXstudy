# Secure content admin v1

Portal: /admin/. Public students still use the app without login.

## One-time account activation (project owner)
1. Open the project's Supabase Authentication > Users page and create an email/password user that you control. Use a unique strong password and verify the account. Never send the password in chat or commit it.
2. In the SQL editor, grant the exact Auth user UUID the content-admin claim using the following statement, replacing the placeholder with that user's UUID:
```sql
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data,'{}'::jsonb) || '{"content_admin":true}'::jsonb
where id = 'REPLACE_WITH_YOUR_AUTH_USER_UUID'::uuid;
```
3. Sign in at /admin/. A normal authenticated user, a query-string owner flag, and a publishable API key alone cannot write content. No public sign-up is provided. Revoke the role by removing the claim and revoke sessions if access is lost.

## Implemented
- Bilingual explanation/summary editing of existing topics. Existing IDs, titles, ordering, diagrams, formula fields and edition stay fixed to match the student catalogue.
- Datesheet editor. Drafts are private, and publish checks the original timestamp to avoid overwriting concurrent edits.
- Previous published content archived in a trigger; history is read-only to client users. Restore to a draft, then publish.
- PDF upload to existing public pyqs bucket, explicit immediate publish, no overwrites. Browser validates size and PDF signature; the bucket restricts MIME and the storage policy restricts names and admin roles. PDF uploads are not a malware-scanning pipeline.
- Admin token kept in memory only. Login required after refresh. CSP, no-store and no iframe embedding. Admin routes are excluded from service-worker caching.
- Existing Notes Studio and owner tools are legacy local-only tools, not authenticated CMS access.

## Limits
No actual Auth account existed during initial rollout; real sign-in requires owner provisioning. No automatic signup or secret/service-role key in frontend. Student online reads fetch updated notes on opening a unit and dates on reload; bundled snapshots remain offline fallback and existing local overrides may take precedence. Course hierarchy, new note titles/topics, announcements, media manager, server-side PDF scanning and student analytics are not part of v1. No student telemetry or private data added.

SQL migration: supabase/migrations/20261216003000_content_admin_portal_v1.sql.
