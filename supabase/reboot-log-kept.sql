-- SHIRO's "I did it": one small door into Reboot's synced document (SHIRO spec 041).
-- Bao, 2026-11-28 (Brain chat, spec 041 Q1): "A: one small door (Recommended)". He was shown: one small function in
-- Reboot's database that only his Google sign-in can use; it adds or removes one "kept today" mark; Reboot keeps the
-- old copy in its history; SHIRO never touches the rest of his Reboot; GPT makes the change.
-- Apply AFTER reboot-sync.sql and reboot-owner-read.sql (it reuses public.reboot_owner_read_allowed()), in project
-- brepokoccawgqtxqxuwg. Adds two functions and nothing else: no table, policy, grant on a table, or Shiori/Kiyo object.
--
-- reboot_log_kept(goal_id, shiro_id): adds ONE log {id:'shiro-'||shiro_id, goalId, run, date: today in Reboot's own time
--   zone, state:'success', createdAt, updatedAt} to document.logs. Only for a live goal whose kept day is a plain success
--   (type daily, or weekly-frequency counted in days; no checklist or daily minimum in any version), on or after its start.
--   Writes nothing when that goal already has a success log for this run and day, or when this shiro_id was written.
-- reboot_unlog_kept(shiro_id): removes that one log, only if it is today's and Reboot hasn't changed it since.
-- Every write snapshots the previous document into reboot_sync_versions and raises the revision, under the same row
-- lock as reboot_sync_write, so Reboot's devices see a normal new revision and merge it (sync-merge.ts, by log id).
-- Returns {result, revision, log_id, day}. result: written | already_kept | already_written | removed | not_found |
-- not_plain | not_live | not_started | changed_in_reboot | not_today | no_document.
begin;

create or replace function public.reboot_log_kept(goal_id text, shiro_id text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  cur public.reboot_sync_state;
  doc jsonb; goal jsonb; tz text; today date; stamp text; log_id text; new_log jsonb; crit jsonb;
begin
  if not public.reboot_owner_read_allowed() then raise exception 'Not allowed' using errcode = '42501'; end if;
  if goal_id is null or goal_id !~ '^[A-Za-z0-9_-]{1,64}$' or shiro_id is null or shiro_id !~ '^[A-Za-z0-9-]{8,64}$' then
    raise exception 'Invalid goal or SHIRO id' using errcode = '22023';
  end if;
  select * into cur from public.reboot_sync_state where owner = 'gbao.n.vo@gmail.com' for update;
  doc := cur.document;
  if doc is null or doc->>'schema' is distinct from '1' or jsonb_typeof(doc->'goals') <> 'array' or jsonb_typeof(doc->'logs') <> 'array' then
    return jsonb_build_object('result', 'no_document', 'revision', cur.revision);
  end if;
  log_id := 'shiro-' || shiro_id;
  tz := doc->'settings'->>'timezone';
  if tz is null or not exists (select 1 from pg_catalog.pg_timezone_names where name = tz) then tz := 'America/Detroit'; end if;
  today := (pg_catalog.now() at time zone tz)::date;

  if exists (select 1 from jsonb_array_elements(doc->'logs') l where l->>'id' = log_id) then
    return jsonb_build_object('result', 'already_written', 'revision', cur.revision, 'log_id', log_id, 'day', today);
  end if;
  select g into goal from jsonb_array_elements(doc->'goals') g where g->>'id' = goal_id limit 1;
  if goal is null or coalesce(goal->>'status', '') not in ('active', 'not-started') then
    return jsonb_build_object('result', 'not_live', 'revision', cur.revision, 'day', today);
  end if;
  if coalesce(goal->>'type', '') not in ('daily', 'weekly-frequency') then
    return jsonb_build_object('result', 'not_plain', 'revision', cur.revision, 'day', today);
  end if;
  for crit in select goal->'original' union all select v->'criteria' from jsonb_array_elements(coalesce(goal->'versions', '[]'::jsonb)) v loop
    -- A weekly goal counts here only when it counts days: one counted in sessions would count a same-day log from
    -- another device twice (Reboot's weekValue).
    if crit ? 'checklist' or crit ? 'dailyMin' or (goal->>'type' = 'weekly-frequency' and coalesce(crit->>'unit', '') <> 'days') then
      return jsonb_build_object('result', 'not_plain', 'revision', cur.revision, 'day', today);
    end if;
  end loop;
  if jsonb_typeof(goal->'run') <> 'number' then raise exception 'Goal has no run' using errcode = '22023'; end if;
  if goal->>'start' is not null and goal->>'start' > today::text then
    return jsonb_build_object('result', 'not_started', 'revision', cur.revision, 'day', today);
  end if;
  if exists (select 1 from jsonb_array_elements(doc->'logs') l
              where l->>'goalId' = goal_id and l->'run' = goal->'run' and l->>'date' = today::text and l->>'state' = 'success') then
    return jsonb_build_object('result', 'already_kept', 'revision', cur.revision, 'day', today);
  end if;

  stamp := to_char(pg_catalog.now() at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"');
  new_log := jsonb_build_object('id', log_id, 'goalId', goal_id, 'run', goal->'run', 'date', today::text,
                                'state', 'success', 'createdAt', stamp, 'updatedAt', stamp);
  insert into public.reboot_sync_versions(owner, revision, document) values (cur.owner, cur.revision, cur.document) on conflict do nothing;
  update public.reboot_sync_state set revision = revision + 1, document = jsonb_set(doc, '{logs}', (doc->'logs') || jsonb_build_array(new_log)), updated_at = pg_catalog.now()
   where owner = cur.owner returning * into cur;
  delete from public.reboot_sync_versions where owner = cur.owner and revision < cur.revision - 20;
  return jsonb_build_object('result', 'written', 'revision', cur.revision, 'log_id', log_id, 'day', today);
end $$;

create or replace function public.reboot_unlog_kept(shiro_id text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  cur public.reboot_sync_state;
  doc jsonb; tz text; today date; log_id text; found jsonb;
begin
  if not public.reboot_owner_read_allowed() then raise exception 'Not allowed' using errcode = '42501'; end if;
  if shiro_id is null or shiro_id !~ '^[A-Za-z0-9-]{8,64}$' then raise exception 'Invalid SHIRO id' using errcode = '22023'; end if;
  select * into cur from public.reboot_sync_state where owner = 'gbao.n.vo@gmail.com' for update;
  doc := cur.document;
  if doc is null or jsonb_typeof(doc->'logs') <> 'array' then return jsonb_build_object('result', 'no_document', 'revision', cur.revision); end if;
  log_id := 'shiro-' || shiro_id;
  tz := doc->'settings'->>'timezone';
  if tz is null or not exists (select 1 from pg_catalog.pg_timezone_names where name = tz) then tz := 'America/Detroit'; end if;
  today := (pg_catalog.now() at time zone tz)::date;
  select l into found from jsonb_array_elements(doc->'logs') l where l->>'id' = log_id limit 1;
  if found is null then return jsonb_build_object('result', 'not_found', 'revision', cur.revision, 'log_id', log_id); end if;
  if found->>'updatedAt' is distinct from found->>'createdAt' or found->>'state' <> 'success' then
    return jsonb_build_object('result', 'changed_in_reboot', 'revision', cur.revision, 'log_id', log_id);
  end if;
  if found->>'date' <> today::text then return jsonb_build_object('result', 'not_today', 'revision', cur.revision, 'log_id', log_id); end if;
  insert into public.reboot_sync_versions(owner, revision, document) values (cur.owner, cur.revision, cur.document) on conflict do nothing;
  update public.reboot_sync_state
     set revision = revision + 1, updated_at = pg_catalog.now(),
         document = jsonb_set(doc, '{logs}', coalesce((select jsonb_agg(l order by n) from jsonb_array_elements(doc->'logs') with ordinality x(l, n) where l->>'id' <> log_id), '[]'::jsonb))
   where owner = cur.owner returning * into cur;
  delete from public.reboot_sync_versions where owner = cur.owner and revision < cur.revision - 20;
  return jsonb_build_object('result', 'removed', 'revision', cur.revision, 'log_id', log_id);
end $$;

revoke all on function public.reboot_log_kept(text, text) from public, anon;
revoke all on function public.reboot_unlog_kept(text) from public, anon;
grant execute on function public.reboot_log_kept(text, text) to authenticated;
grant execute on function public.reboot_unlog_kept(text) to authenticated;
commit;

-- Rollback (if ever needed). It removes only the two functions; any log SHIRO wrote stays a normal Reboot log.
-- begin;
-- drop function if exists public.reboot_log_kept(text, text);
-- drop function if exists public.reboot_unlog_kept(text);
-- commit;
