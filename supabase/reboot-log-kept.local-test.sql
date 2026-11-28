-- Behaviour test for reboot-log-kept.sql. LOCAL ONLY: run it in a throwaway Postgres that has the Supabase role and auth
-- mocks, reboot-sync.sql, reboot-owner-read.sql and reboot-log-kept.sql applied. It plants a fake document, so it must
-- never run against the hosted project (Reboot's ops rule: never write to, seed or alter the journal row there).
-- It prints PASS, or stops at the first failed check.
\set ON_ERROR_STOP on
do $$ begin
  if exists (select 1 from public.reboot_sync_state where document ? 'journals' and jsonb_array_length(document->'journals') > 0) then
    raise exception 'This looks like a real Reboot row. Local test only.';
  end if;
end $$;

-- A fake document: a daily goal, a checklist goal, a daily-minimum goal, a paused goal, a goal starting tomorrow,
-- and a daily goal already logged today in Reboot.
delete from public.reboot_sync_versions; delete from public.reboot_sync_state;
insert into public.reboot_sync_state(owner, revision, document) values ('gbao.n.vo@gmail.com', 5, jsonb_build_object(
  'schema', 1, 'settings', jsonb_build_object('timezone', 'America/Detroit'),
  'goals', jsonb_build_array(
    jsonb_build_object('id', 'g1', 'type', 'daily', 'status', 'active', 'run', 2, 'start', '2026-01-01', 'original', jsonb_build_object('target', 30), 'versions', '[]'::jsonb),
    jsonb_build_object('id', 'g2', 'type', 'daily', 'status', 'active', 'run', 1, 'start', '2026-01-01', 'original', jsonb_build_object('target', 30, 'checklist', jsonb_build_array('a','b')), 'versions', '[]'::jsonb),
    jsonb_build_object('id', 'g3', 'type', 'weekly-frequency', 'status', 'active', 'run', 1, 'start', '2026-01-01', 'original', jsonb_build_object('target', 3), 'versions', jsonb_build_array(jsonb_build_object('id','v1','criteria', jsonb_build_object('target', 3, 'dailyMin', 20)))),
    jsonb_build_object('id', 'g4', 'type', 'daily', 'status', 'paused', 'run', 1, 'start', '2026-01-01', 'original', jsonb_build_object('target', 30), 'versions', '[]'::jsonb),
    jsonb_build_object('id', 'g5', 'type', 'daily', 'status', 'not-started', 'run', 1, 'start', '2999-01-01', 'original', jsonb_build_object('target', 30), 'versions', '[]'::jsonb),
    jsonb_build_object('id', 'g6', 'type', 'daily', 'status', 'active', 'run', 1, 'start', '2026-01-01', 'original', jsonb_build_object('target', 30), 'versions', '[]'::jsonb),
    jsonb_build_object('id', 'g8', 'type', 'weekly-frequency', 'status', 'active', 'run', 1, 'start', '2026-01-01', 'original', jsonb_build_object('target', 3, 'unit', 'sessions'), 'versions', '[]'::jsonb),
    jsonb_build_object('id', 'g9', 'type', 'weekly-frequency', 'status', 'active', 'run', 1, 'start', '2026-01-01', 'original', jsonb_build_object('target', 3, 'unit', 'days'), 'versions', '[]'::jsonb),
    jsonb_build_object('id', 'g7', 'type', 'measurement', 'status', 'active', 'run', 1, 'start', '2026-01-01', 'original', jsonb_build_object('target', 30), 'versions', '[]'::jsonb)),
  'logs', jsonb_build_array(jsonb_build_object('id', 'r1', 'goalId', 'g6', 'run', 1, 'date', ((now() at time zone 'America/Detroit')::date)::text, 'state', 'success', 'createdAt', 'x', 'updatedAt', 'x')),
  'journals', '[]'::jsonb, 'edits', '[]'::jsonb));

set role authenticated;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-0000000000a1","email":"gbao.n.vo@gmail.com","app_metadata":{"provider":"google"}}', false);
do $$ declare r jsonb; d jsonb; begin
  r := public.reboot_log_kept('g1', 'test-0001-aaaa');
  if r->>'result' <> 'written' or (r->>'revision')::int <> 6 then raise exception '1 write: %', r; end if;
  -- the table is not readable as definer only; read it back through the owner's SELECT rule
  select document into d from public.reboot_sync_state;
  if (select count(*) from jsonb_array_elements(d->'logs') l where l->>'goalId' = 'g1' and l->'run' = '2'::jsonb and l->>'state' = 'success') <> 1 then raise exception '1 log not stored: %', d->'logs'; end if;
  if (select count(*) from public.reboot_sync_versions where revision = 5) <> 1 then raise exception '1 old copy not kept'; end if;
  r := public.reboot_log_kept('g1', 'test-0001-aaaa');
  if r->>'result' <> 'already_written' or (r->>'revision')::int <> 6 then raise exception '2 retry: %', r; end if;
  r := public.reboot_log_kept('g1', 'test-0002-bbbb');
  if r->>'result' <> 'already_kept' or (r->>'revision')::int <> 6 then raise exception '3 second tap: %', r; end if;
  r := public.reboot_log_kept('g6', 'test-0003-cccc');
  if r->>'result' <> 'already_kept' then raise exception '4 kept in Reboot: %', r; end if;
  if public.reboot_log_kept('g2', 'test-0004-dddd')->>'result' <> 'not_plain' then raise exception '5 checklist'; end if;
  if public.reboot_log_kept('g3', 'test-0005-eeee')->>'result' <> 'not_plain' then raise exception '6 daily minimum in a version'; end if;
  if public.reboot_log_kept('g7', 'test-0006-ffff')->>'result' <> 'not_plain' then raise exception '7 measurement'; end if;
  if public.reboot_log_kept('g8', 'test-0013-oooo')->>'result' <> 'not_plain' then raise exception '7b weekly counted in sessions'; end if;
  if public.reboot_log_kept('g9', 'test-0014-pppp')->>'result' <> 'written' then raise exception '7c weekly counted in days'; end if;
  if public.reboot_log_kept('g4', 'test-0007-gggg')->>'result' <> 'not_live' then raise exception '8 paused'; end if;
  if public.reboot_log_kept('nope', 'test-0008-hhhh')->>'result' <> 'not_live' then raise exception '9 unknown goal'; end if;
  if public.reboot_log_kept('g5', 'test-0009-iiii')->>'result' <> 'not_started' then raise exception '10 future start'; end if;
  begin perform public.reboot_log_kept('g1', 'x'); raise exception '11 short id allowed'; exception when invalid_parameter_value then null; end;
  begin perform public.reboot_log_kept('g1''; drop', 'test-0010-jjjj'); raise exception '12 odd goal id allowed'; exception when invalid_parameter_value then null; end;
  if public.reboot_unlog_kept('test-9999-zzzz')->>'result' <> 'not_found' then raise exception '13 undo unknown'; end if;
  perform public.reboot_unlog_kept('test-0014-pppp');
  r := public.reboot_unlog_kept('test-0001-aaaa');
  if r->>'result' <> 'removed' or (r->>'revision')::int <> 9 then raise exception '14 undo: %', r; end if;
  select document into d from public.reboot_sync_state;
  if exists (select 1 from jsonb_array_elements(d->'logs') l where l->>'id' = 'shiro-test-0001-aaaa') then raise exception '14 log still there'; end if;
  if (select count(*) from jsonb_array_elements(d->'logs')) <> 1 then raise exception '14 other logs touched'; end if;
  if d - 'logs' <> (select document - 'logs' from public.reboot_sync_versions where revision = 5) then raise exception '15 something else changed'; end if;
end $$;
reset role;

-- 16. A log SHIRO wrote, then edited in Reboot: undo refuses. 17. Yesterday's SHIRO log: undo refuses.
update public.reboot_sync_state set document = jsonb_set(document, '{logs}', (document->'logs') || jsonb_build_array(
  jsonb_build_object('id', 'shiro-test-0011-kkkk', 'goalId', 'g1', 'run', 2, 'date', ((now() at time zone 'America/Detroit')::date)::text, 'state', 'success', 'createdAt', 'a', 'updatedAt', 'b'),
  jsonb_build_object('id', 'shiro-test-0012-llll', 'goalId', 'g1', 'run', 2, 'date', ((now() at time zone 'America/Detroit')::date - 1)::text, 'state', 'success', 'createdAt', 'a', 'updatedAt', 'a')));
set role authenticated;
do $$ begin
  if public.reboot_unlog_kept('test-0011-kkkk')->>'result' <> 'changed_in_reboot' then raise exception '16 edited in Reboot'; end if;
  if public.reboot_unlog_kept('test-0012-llll')->>'result' <> 'not_today' then raise exception '17 yesterday'; end if;
end $$;

-- 18. Another account, the owner email through another provider, and anon are all refused.
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-0000000000b2","email":"other@example.test","app_metadata":{"provider":"google"},"user_metadata":{"email":"gbao.n.vo@gmail.com"}}', false);
do $$ begin
  begin perform public.reboot_log_kept('g1', 'test-0020-mmmm'); raise exception '18 other account allowed'; exception when insufficient_privilege then null; end;
end $$;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-0000000000a1","email":"gbao.n.vo@gmail.com","app_metadata":{"provider":"email"}}', false);
do $$ begin
  begin perform public.reboot_unlog_kept('test-0011-kkkk'); raise exception '18 wrong provider allowed'; exception when insufficient_privilege then null; end;
end $$;
reset role;
set role anon;
do $$ begin
  begin perform public.reboot_log_kept('g1', 'test-0021-nnnn'); raise exception '18 anon allowed'; exception when insufficient_privilege then null; end;
end $$;
reset role;
-- 19. Still no direct table write for the signed-in role.
do $$ begin
  if has_table_privilege('authenticated', 'public.reboot_sync_state', 'insert,update,delete') then raise exception '19 table write granted'; end if;
end $$;
select 'PASS: write once, retry and second tap no-ops, kept-in-Reboot respected, checklist/minimum/measurement/paused/future refused, undo only today and only unchanged, nothing else changed, others refused' as result;
