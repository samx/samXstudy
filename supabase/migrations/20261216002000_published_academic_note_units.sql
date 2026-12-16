create view public.academic_note_units with (security_invoker=true,security_barrier=true) as
select a.key as subject_key, a.payload->>'edition' as edition, u.unit->>'id' as unit_id, u.unit as payload, a.updated_at
from public.academic_content a
cross join lateral jsonb_array_elements(case when jsonb_typeof(a.payload->'units')='array' then a.payload->'units' else '[]'::jsonb end) u(unit)
where a.published is true and a.key ~ '^notes_[a-z0-9_-]+$' and jsonb_typeof(u.unit)='object';
revoke all on public.academic_note_units from public,anon,authenticated;
grant select on public.academic_note_units to anon,authenticated;
comment on view public.academic_note_units is 'Read-only unit-level projection of published academic notes; the original academic_content remains authoritative.';
