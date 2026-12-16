create view public.academic_subject_catalog with (security_invoker=true,security_barrier=true) as
select a.key as subject_key,a.payload->>'id' as subject_id,a.payload->>'title' as title,a.payload->>'code' as code,a.payload->>'semester' as semester,a.payload->>'edition' as edition,a.updated_at
from public.academic_content a where a.published is true and a.key ~ '^notes_[a-z0-9_-]+$';
create view public.academic_topic_catalog with (security_invoker=true,security_barrier=true) as
select u.subject_key,u.unit_id,c.chapter->>'id' as topic_id,c.chapter->>'title' as title,c.position as topic_order,u.edition,u.updated_at
from public.academic_note_units u cross join lateral jsonb_array_elements(case when jsonb_typeof(u.payload->'chapters')='array' then u.payload->'chapters' else '[]'::jsonb end) with ordinality c(chapter,position);
create view public.academic_paper_catalog with (security_invoker=true,security_barrier=true) as
select p.paper->>'id' as paper_id,p.paper->>'subject' as subject,p.paper->>'course' as course,p.paper->>'sem' as semester,p.paper->>'year' as year,p.paper->>'status' as status,p.paper->>'code' as code,p.paper->>'session' as session,p.position as paper_order,a.updated_at
from public.academic_content a cross join lateral jsonb_array_elements(case when jsonb_typeof(a.payload->'papers')='array' then a.payload->'papers' else '[]'::jsonb end) with ordinality p(paper,position)
where a.key='papers' and a.published is true;
revoke all on public.academic_subject_catalog,public.academic_topic_catalog,public.academic_paper_catalog from public,anon,authenticated;
grant select on public.academic_subject_catalog,public.academic_topic_catalog,public.academic_paper_catalog to anon,authenticated;
