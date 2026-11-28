-- Hosted check for reboot-log-kept.sql, run after it is applied. Read-only and rolled back: it never calls the
-- functions as the owner, so it never touches his Reboot row. It checks the two functions exist with the right
-- settings and grants, that anon and another account are refused, and that no table privilege changed.
begin;
do $$ declare f record; begin
  for f in select p.proname, p.prosecdef, p.proconfig from pg_proc p join pg_namespace n on n.oid = p.pronamespace
            where n.nspname = 'public' and p.proname in ('reboot_log_kept', 'reboot_unlog_kept') loop
    if not f.prosecdef then raise exception '% is not security definer', f.proname; end if;
    if f.proconfig is null or not ('search_path=""' = any(f.proconfig)) then raise exception '% has no empty search_path', f.proname; end if;
  end loop;
  if (select count(*) from pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname = 'public' and p.proname in ('reboot_log_kept', 'reboot_unlog_kept')) <> 2 then
    raise exception 'Expected exactly the two functions';
  end if;
  if has_function_privilege('anon', 'public.reboot_log_kept(text, text)', 'execute') or has_function_privilege('anon', 'public.reboot_unlog_kept(text)', 'execute') then raise exception 'anon can execute'; end if;
  if not has_function_privilege('authenticated', 'public.reboot_log_kept(text, text)', 'execute') then raise exception 'authenticated cannot execute'; end if;
  if has_table_privilege('authenticated', 'public.reboot_sync_state', 'insert,update,delete') or has_table_privilege('authenticated', 'public.reboot_sync_versions', 'insert,update,delete') then raise exception 'Client table write privilege'; end if;
  if not exists (select 1 from storage.buckets where id = 'reboot-photos' and public = false) then raise exception 'Photo bucket public or missing'; end if;
end $$;
set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-0000000000b2","email":"other@example.test","app_metadata":{"provider":"google"},"user_metadata":{"email":"gbao.n.vo@gmail.com"}}', true);
do $$ begin
  begin perform public.reboot_log_kept('g1', 'check-0000-0000'); raise exception 'Another account allowed'; exception when insufficient_privilege then null; end;
end $$;
reset role;
rollback;
select 'PASS: two functions, security definer with empty search_path, signed-in only, another account refused, no table write privilege, photos private; rolled back' as result;
