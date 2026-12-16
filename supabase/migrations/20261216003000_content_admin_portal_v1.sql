-- Content admin v1: existing published notes/datesheet, private drafts and revision history.
create table public.cms_drafts (
 content_key text primary key references public.academic_content(key),
 payload jsonb not null check (jsonb_typeof(payload)='object' and pg_column_size(payload)<=3000000),
 base_updated_at timestamptz not null,
 updated_at timestamptz not null default now(),
 editor uuid not null default auth.uid(),
 check (content_key='datesheet' or content_key ~ '^notes_[a-z0-9_-]+$')
);
create table public.cms_revisions (
 id bigint generated always as identity primary key,
 content_key text not null,
 payload jsonb not null,
 previous_updated_at timestamptz not null,
 changed_at timestamptz not null default now(),
 actor uuid not null
);
create index cms_revisions_content_idx on public.cms_revisions(content_key,changed_at desc);
alter table public.cms_drafts enable row level security;
alter table public.cms_revisions enable row level security;
revoke all on public.cms_drafts,public.cms_revisions from public,anon,authenticated;
grant select,insert,update,delete on public.cms_drafts to authenticated;
grant select on public.cms_revisions to authenticated;
create policy "CMS admin drafts" on public.cms_drafts for all to authenticated
 using ((select auth.uid()) is not null and (select auth.jwt()->'app_metadata'->>'content_admin')='true')
 with check ((select auth.uid()) is not null and editor=(select auth.uid()) and (select auth.jwt()->'app_metadata'->>'content_admin')='true');
create policy "CMS admin revision read" on public.cms_revisions for select to authenticated
 using ((select auth.uid()) is not null and (select auth.jwt()->'app_metadata'->>'content_admin')='true');
create policy "CMS admin update published content" on public.academic_content for update to authenticated
 using (published and (key='datesheet' or key ~ '^notes_[a-z0-9_-]+$') and (select auth.uid()) is not null and (select auth.jwt()->'app_metadata'->>'content_admin')='true')
 with check (published and (key='datesheet' or key ~ '^notes_[a-z0-9_-]+$') and (select auth.uid()) is not null and (select auth.jwt()->'app_metadata'->>'content_admin')='true');
grant update on public.academic_content to authenticated;
create schema if not exists cms_private;
revoke all on schema cms_private from public,anon,authenticated;
create function cms_private.validate_and_archive() returns trigger language plpgsql security definer set search_path='' as $$
declare i integer; j integer; f text; a jsonb; b jsonb; c jsonb; d jsonb; row_item jsonb;
begin
 if auth.uid() is null or coalesce(auth.jwt()->'app_metadata'->>'content_admin','')<>'true' then return new; end if;
 if not (old.key='datesheet' or old.key ~ '^notes_[a-z0-9_-]+$') then return new; end if;
 if new.key<>old.key or new.published is distinct from old.published or jsonb_typeof(new.payload) is distinct from 'object' or pg_column_size(new.payload)>3000000 then raise exception 'Invalid content update'; end if;
 if old.key ~ '^notes_' then
  if new.payload-'units' is distinct from old.payload-'units' or jsonb_typeof(new.payload->'units') is distinct from 'array' or jsonb_array_length(new.payload->'units')<>jsonb_array_length(old.payload->'units') then raise exception 'Subject structure is fixed in this release'; end if;
  for i in 0..jsonb_array_length(old.payload->'units')-1 loop
   a=old.payload->'units'->i; b=new.payload->'units'->i;
   if b-'chapters' is distinct from a-'chapters' or jsonb_typeof(b->'chapters') is distinct from 'array' or jsonb_array_length(b->'chapters')<>jsonb_array_length(a->'chapters') then raise exception 'Unit structure is fixed'; end if;
   for j in 0..jsonb_array_length(a->'chapters')-1 loop
    c=a->'chapters'->j; d=b->'chapters'->j;
    if d-array['english','hinglish','summary','summaryHi'] is distinct from c-array['english','hinglish','summary','summaryHi'] then raise exception 'Only bilingual explanation and summary text may be edited'; end if;
    foreach f in array array['english','hinglish','summary','summaryHi'] loop
     if jsonb_typeof(d->f) is distinct from 'string' or length(d->>f)>50000 then raise exception 'Invalid chapter text'; end if;
    end loop;
   end loop;
  end loop;
 else
  if jsonb_typeof(new.payload->'title') is distinct from 'string' or jsonb_typeof(new.payload->'rows') is distinct from 'array' or jsonb_array_length(new.payload->'rows')>1000 or length(new.payload->>'title')>160 then raise exception 'Invalid datesheet'; end if;
  if coalesce(new.payload->>'pdf','')<>'' and new.payload->>'pdf' !~ '^https://' then raise exception 'Notice must use HTTPS'; end if;
  for row_item in select value from jsonb_array_elements(new.payload->'rows') loop
   if jsonb_typeof(row_item) is distinct from 'object' or coalesce(row_item->>'subject','')='' or length(row_item->>'subject')>180 or coalesce(row_item->>'date','') !~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' or coalesce(row_item->>'sem','0') !~ '^[0-8]$' then raise exception 'Invalid exam row'; end if;
   perform (row_item->>'date')::date;
  end loop;
 end if;
 if new.payload is distinct from old.payload then
  insert into public.cms_revisions(content_key,payload,previous_updated_at,actor) values(old.key,old.payload,old.updated_at,auth.uid());
  new.updated_at=clock_timestamp();
 else new.updated_at=old.updated_at;
 end if;
 return new;
end $$;
revoke all on function cms_private.validate_and_archive() from public,anon,authenticated;
create trigger cms_validate_and_archive before update on public.academic_content for each row execute function cms_private.validate_and_archive();
create function public.cms_publish(p_key text) returns timestamptz language plpgsql security invoker set search_path='' as $$
declare d public.cms_drafts%rowtype; result timestamptz;
begin
 if auth.uid() is null or coalesce(auth.jwt()->'app_metadata'->>'content_admin','')<>'true' then raise exception 'Admin required' using errcode='42501'; end if;
 select * into d from public.cms_drafts where content_key=p_key for update;
 if not found then raise exception 'Save a draft first'; end if;
 update public.academic_content set payload=d.payload where key=p_key and updated_at=d.base_updated_at and published returning updated_at into result;
 if not found then raise exception 'Published content changed. Reload before publishing.'; end if;
 delete from public.cms_drafts where content_key=p_key;
 return result;
end $$;
revoke all on function public.cms_publish(text) from public,anon,authenticated;
grant execute on function public.cms_publish(text) to authenticated;
create policy "CMS admin publish PDF" on storage.objects for insert to authenticated with check (
 bucket_id='pyqs' and name ~ '^sem[1-8]__[a-z0-9-]+__[0-9]{4}-(0[1-9]|1[0-2])__[a-z0-9-]+__[a-z0-9-]+[.]pdf$'
 and (select auth.uid()) is not null and (select auth.jwt()->'app_metadata'->>'content_admin')='true'
);
