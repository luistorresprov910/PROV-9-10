create table if not exists public.leads (
 id uuid primary key default gen_random_uuid(),
 name text not null,
 email text not null,
 consent boolean not null default false,
 created_at timestamptz not null default now()
);
alter table public.leads enable row level security;
create policy "Allow anonymous lead signup with consent" on public.leads for insert to anon, authenticated with check (consent = true);
create table if not exists public.orders (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 stripe_session_id text unique not null,
 amount_total integer not null check (amount_total >= 0),
 currency text not null default 'eur',
 payment_status text not null default 'pending' check (payment_status in ('pending','paid','failed','refunded')),
 items jsonb not null default '[]'::jsonb,
 created_at timestamptz not null default now()
);
alter table public.orders enable row level security;
drop policy if exists "Users can read their own orders" on public.orders;
create policy "Users can read their own orders" on public.orders
 for select to authenticated using ((select auth.uid()) = user_id);
grant select on public.orders to authenticated;
create index if not exists orders_user_created_idx on public.orders(user_id, created_at desc);


-- PROV 9:10 account profile metadata (applied in the live project)
alter table public.profiles
  add column if not exists marketing_consent_at timestamptz,
  add column if not exists marketing_consent_source text,
  add column if not exists privacy_accepted_at timestamptz;

-- New public reviews are held for moderation; only approved rows are visible.
alter table public.reviews alter column status set default 'pending';


-- Profiles: customers can only update the guide download timestamp.
-- Consent audit fields are written by the auth trigger, not by the browser.
revoke update on table public.profiles from anon, authenticated;
grant update (full_name, guide_accessed_at) on table public.profiles to authenticated;


-- Private guide download is limited to authenticated users who explicitly requested it.
drop policy if exists "Signed-in members can read the PROV 9:10 guide" on storage.objects;
drop policy if exists "Members who requested the PROV 9:10 guide can read it" on storage.objects;
create policy "Members who requested the PROV 9:10 guide can read it"
on storage.objects for select to authenticated
using (
 bucket_id = 'prov910-guides'
 and name = 'guia-prov910.pdf'
 and exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.guide_consent_at is not null)
);
