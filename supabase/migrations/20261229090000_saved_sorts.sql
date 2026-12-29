create table if not exists public.saved_sorts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null default 'Untitled sort',
  dataset_id text not null,
  dataset_version text not null,
  save_type text not null default 'Progress'
    check (save_type in ('Progress', 'Last Result')),
  payload text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists saved_sorts_owner_updated_idx
  on public.saved_sorts (user_id, updated_at desc);

alter table public.saved_sorts enable row level security;

revoke all on public.saved_sorts from anon, public;
grant select, insert, update, delete on public.saved_sorts to authenticated;

drop policy if exists "Users can read their own saves"
  on public.saved_sorts;
create policy "Users can read their own saves"
  on public.saved_sorts for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can create their own saves"
  on public.saved_sorts;
create policy "Users can create their own saves"
  on public.saved_sorts for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update their own saves"
  on public.saved_sorts;
create policy "Users can update their own saves"
  on public.saved_sorts for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete their own saves"
  on public.saved_sorts;
create policy "Users can delete their own saves"
  on public.saved_sorts for delete to authenticated
  using ((select auth.uid()) = user_id);
