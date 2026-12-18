-- SHIRO's suggestions for Reboot (Dec 18, 2026).
-- Bao, Dec 18: "Integrate shiro to that" (the Reboot upgrade); the Brain ruled it covers these flows: owner-only RLS,
-- one tap in Reboot, no A Story, no chat text. Agreed with SHIRO's main chat (row shape, key, upsert).
-- Apply AFTER reboot-sync.sql and reboot-owner-read.sql, in project brepokoccawgqtxqxuwg, only after Bao's yes for
-- this exact migration (GPT ops).
--
-- Who can do what:
--   SHIRO (Bao's own Google session, role `authenticated`): insert and upsert its own rows (uid = auth.uid()), read
--   them back. It can never change `status`, never delete, never touch another uid's rows.
--   Reboot's Worker (service_role, bypasses RLS): reads suggestions into the app and sets status when Bao taps
--   Add to today / Not today. Nothing becomes a to-do without that tap.
-- Checks verified JWT claims only (public.reboot_owner_read_allowed(), from reboot-owner-read.sql).
begin;
create table if not exists public.reboot_suggestions (
  id          bigint generated always as identity primary key,
  uid         uuid not null default auth.uid(),
  key         text not null check (length(key) between 1 and 200),
  kind        text not null check (kind in ('todo','event','brief')),
  text        text not null check (length(text) between 1 and 300),
  source      text not null default '' check (length(source) <= 200),
  for_date    date not null,
  expires_at  timestamptz not null,
  status      text not null default 'open' check (status in ('open','accepted','dismissed')),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  constraint reboot_suggestions_uid_key unique (uid, key)
);
create index if not exists reboot_suggestions_open_idx on public.reboot_suggestions (uid, for_date) where status = 'open';

-- Status belongs to Bao's tap in Reboot. A client session (SHIRO) can never set or change it: a new row always starts
-- open, and an upsert onto an existing row keeps its status (so a dismissed suggestion is never reopened).
create or replace function public.reboot_suggestions_guard() returns trigger
language plpgsql set search_path = '' as $$
begin
  if current_setting('role', true) is distinct from 'service_role' and coalesce(auth.role(), '') <> 'service_role' then
    if tg_op = 'INSERT' then
      new.status := 'open';
    else
      new.status := old.status;
      new.uid := old.uid;
      if old.status = 'dismissed' then
        -- A dismissed suggestion stays exactly as it was.
        new.text := old.text; new.kind := old.kind; new.source := old.source;
        new.for_date := old.for_date; new.expires_at := old.expires_at;
      end if;
    end if;
  end if;
  new.updated_at := now();
  return new;
end $$;
drop trigger if exists reboot_suggestions_guard on public.reboot_suggestions;
create trigger reboot_suggestions_guard before insert or update on public.reboot_suggestions
  for each row execute function public.reboot_suggestions_guard();

alter table public.reboot_suggestions enable row level security;
revoke all on public.reboot_suggestions from anon, authenticated;
grant select, insert, update on public.reboot_suggestions to authenticated;
grant usage on sequence public.reboot_suggestions_id_seq to authenticated;

do $$ begin
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='reboot_suggestions' and policyname='reboot_suggest_owner_select') then
    create policy reboot_suggest_owner_select on public.reboot_suggestions for select to authenticated
      using ((select public.reboot_owner_read_allowed()) and uid = (select auth.uid()));
  end if;
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='reboot_suggestions' and policyname='reboot_suggest_owner_insert') then
    create policy reboot_suggest_owner_insert on public.reboot_suggestions for insert to authenticated
      with check ((select public.reboot_owner_read_allowed()) and uid = (select auth.uid()));
  end if;
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='reboot_suggestions' and policyname='reboot_suggest_owner_update') then
    create policy reboot_suggest_owner_update on public.reboot_suggestions for update to authenticated
      using ((select public.reboot_owner_read_allowed()) and uid = (select auth.uid()))
      with check ((select public.reboot_owner_read_allowed()) and uid = (select auth.uid()));
  end if;
  -- Restrictive backstop: nothing else gets through, even if a later policy is added by mistake. No delete policy exists.
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='reboot_suggestions' and policyname='reboot_suggest_google_owner_only') then
    create policy reboot_suggest_google_owner_only on public.reboot_suggestions as restrictive for all to authenticated
      using ((select public.reboot_owner_read_allowed())) with check ((select public.reboot_owner_read_allowed()));
  end if;
end $$;
commit;

-- Rollback (if ever needed):
-- begin;
-- drop table if exists public.reboot_suggestions;
-- drop function if exists public.reboot_suggestions_guard();
-- commit;
