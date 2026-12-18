-- Behaviour test for reboot-suggestions.sql. LOCAL ONLY, in a throwaway Postgres: it creates mock Supabase roles and an
-- auth schema, so it must never run against the hosted project. Prints PASS, or stops at the first failed check.
-- Made-up data only.
\set ON_ERROR_STOP on
-- ---------- Supabase mocks ----------
do $$ begin
  if not exists (select 1 from pg_roles where rolname='anon') then create role anon nologin; end if;
  if not exists (select 1 from pg_roles where rolname='authenticated') then create role authenticated nologin; end if;
  if not exists (select 1 from pg_roles where rolname='service_role') then create role service_role nologin bypassrls; end if;
end $$;
create schema if not exists auth;
create or replace function auth.jwt() returns jsonb language sql stable as $$ select coalesce(nullif(current_setting('request.jwt.claims', true), ''), '{}')::jsonb $$;
create or replace function auth.uid() returns uuid language sql stable as $$ select nullif(auth.jwt()->>'sub','')::uuid $$;
create or replace function auth.role() returns text language sql stable as $$ select coalesce(auth.jwt()->>'role', current_user) $$;
grant usage on schema auth, public to anon, authenticated, service_role;
grant execute on all functions in schema auth to anon, authenticated, service_role;
create or replace function public.reboot_owner_read_allowed() returns boolean
language sql stable set search_path = '' as $$
  select coalesce(auth.uid() is not null and lower(auth.jwt()->>'email') = 'gbao.n.vo@gmail.com'
    and auth.jwt()->'app_metadata'->>'provider' = 'google', false) $$;
grant execute on function public.reboot_owner_read_allowed() to authenticated;
\i reboot-suggestions.sql
\i reboot-suggestions.sql
grant all on public.reboot_suggestions to service_role;
grant usage on sequence public.reboot_suggestions_id_seq to service_role;

-- ---------- 1. SHIRO (owner, Google) upserts; status always starts open ----------
set role authenticated;
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-0000000000a1","email":"gbao.n.vo@gmail.com","app_metadata":{"provider":"google"}}',false);
insert into public.reboot_suggestions(key,kind,text,source,for_date,expires_at,status)
  values ('todo:dentist','todo','Book the dentist','SHIRO: from your mail','2026-12-18','2026-12-19 04:59+00','accepted');
do $$ begin
  if (select status from public.reboot_suggestions where key='todo:dentist') <> 'open' then raise exception '1 client set status on insert'; end if;
  if (select uid from public.reboot_suggestions where key='todo:dentist') <> '00000000-0000-4000-8000-0000000000a1' then raise exception '1 uid not defaulted'; end if;
end $$;
-- the upsert SHIRO sends (on_conflict uid,key; merge-duplicates): updates text, never status
insert into public.reboot_suggestions(key,kind,text,source,for_date,expires_at)
  values ('todo:dentist','todo','Book the dentist (call before noon)','SHIRO: from your mail','2026-12-18','2026-12-19 04:59+00')
  on conflict (uid,key) do update set text=excluded.text, source=excluded.source, for_date=excluded.for_date, expires_at=excluded.expires_at;
do $$ begin
  if (select text from public.reboot_suggestions where key='todo:dentist') not like '%before noon%' then raise exception '1 upsert did not merge'; end if;
  if (select count(*) from public.reboot_suggestions) <> 1 then raise exception '1 upsert duplicated'; end if;
end $$;
-- SHIRO cannot change status or delete
update public.reboot_suggestions set status='dismissed' where key='todo:dentist';
do $$ begin if (select status from public.reboot_suggestions where key='todo:dentist') <> 'open' then raise exception '1 client changed status'; end if; end $$;
do $$ begin
  begin delete from public.reboot_suggestions; raise exception '1 delete allowed';
  exception when insufficient_privilege then null; end;
end $$;
reset role;

-- ---------- 2. Reboot's Worker (service_role) records Bao's tap: dismissed ----------
set role service_role;
select set_config('request.jwt.claims','{"role":"service_role"}',false);
update public.reboot_suggestions set status='dismissed' where key='todo:dentist';
reset role;

-- ---------- 3. SHIRO re-sends the dismissed one: it stays dismissed and unchanged ----------
set role authenticated;
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-0000000000a1","email":"gbao.n.vo@gmail.com","app_metadata":{"provider":"google"}}',false);
insert into public.reboot_suggestions(key,kind,text,source,for_date,expires_at)
  values ('todo:dentist','todo','Book the dentist NOW','SHIRO','2026-12-18','2026-12-20 04:59+00')
  on conflict (uid,key) do update set text=excluded.text, expires_at=excluded.expires_at;
do $$ begin
  if (select status from public.reboot_suggestions where key='todo:dentist') <> 'dismissed' then raise exception '3 dismissed reopened'; end if;
  if (select text from public.reboot_suggestions where key='todo:dentist') like '%NOW%' then raise exception '3 dismissed row edited'; end if;
end $$;
-- a client cannot plant a row for another uid
do $$ begin
  begin insert into public.reboot_suggestions(uid,key,kind,text,for_date,expires_at)
    values ('00000000-0000-4000-8000-0000000000b2','brief:x','brief','x','2026-12-18','2026-12-19'); raise exception '3 other uid allowed';
  exception when insufficient_privilege then null; end;
end $$;

-- ---------- 4. Another Google account (owner email only in user_metadata): sees and writes nothing ----------
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-0000000000b2","email":"other@example.test","app_metadata":{"provider":"google"},"user_metadata":{"email":"gbao.n.vo@gmail.com"}}',false);
do $$ begin
  if (select count(*) from public.reboot_suggestions) <> 0 then raise exception '4 other account can read'; end if;
  begin insert into public.reboot_suggestions(key,kind,text,for_date,expires_at) values ('brief:y','brief','y','2026-12-18','2026-12-19'); raise exception '4 other account can insert';
  exception when insufficient_privilege then null; end;
end $$;

-- ---------- 5. Owner email via the email provider (not Google): nothing ----------
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-0000000000a1","email":"gbao.n.vo@gmail.com","app_metadata":{"provider":"email"}}',false);
do $$ begin if (select count(*) from public.reboot_suggestions) <> 0 then raise exception '5 wrong provider can read'; end if; end $$;
reset role;

-- ---------- 6. Anonymous: no access ----------
set role anon;
do $$ begin
  begin perform 1 from public.reboot_suggestions; raise exception '6 anon can read';
  exception when insufficient_privilege then null; end;
end $$;
reset role;

-- ---------- 7. Bad rows are refused ----------
do $$ begin
  begin insert into public.reboot_suggestions(uid,key,kind,text,for_date,expires_at) values (gen_random_uuid(),'k','note','x','2026-12-18','2026-12-19'); raise exception '7 bad kind allowed';
  exception when check_violation then null; end;
end $$;
select 'PASS: reboot_suggestions (owner-only, SHIRO never sets status, dismissed never reopens, no delete, no anon)' as result;
