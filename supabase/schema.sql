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
 user_id uuid not null references auth.users(id),
 stripe_session_id text unique not null,
 amount_total integer not null,
 currency text not null default 'eur',
 payment_status text not null default 'pending',
 items jsonb not null,
 created_at timestamptz not null default now()
);
alter table public.orders enable row level security;
create policy "Users can read their own orders" on public.orders for select to authenticated using (auth.uid() = user_id);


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
