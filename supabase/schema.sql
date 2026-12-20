-- Execute no SQL Editor do Supabase.
create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text not null default '',
  body text not null default '',
  cover_url text,
  status text not null default 'draft' check (status in ('draft','published')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.materials (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  category text not null default 'Atividade',
  is_free boolean not null default true,
  price_cents integer check (price_cents is null or price_cents >= 0),
  preview_path text,
  file_path text,
  checkout_url text,
  status text not null default 'draft' check (status in ('draft','published')),
  created_at timestamptz not null default now()
);

create table if not exists public.games (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  route text not null unique,
  category text not null default 'Aprendizagem',
  status text not null default 'published' check (status in ('draft','published')),
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;
alter table public.posts enable row level security;
alter table public.materials enable row level security;
alter table public.games enable row level security;

-- Função central: somente usuários explicitamente cadastrados em admin_users administram.
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public
as $$
  select exists (select 1 from public.admin_users where user_id = auth.uid());
$$;

drop policy if exists "published posts are public" on public.posts;
create policy "published posts are public" on public.posts
for select using (status = 'published' or public.is_admin());
drop policy if exists "admins manage posts" on public.posts;
create policy "admins manage posts" on public.posts
for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "published materials are public" on public.materials;
create policy "published materials are public" on public.materials
for select using (status = 'published' or public.is_admin());
drop policy if exists "admins manage materials" on public.materials;
create policy "admins manage materials" on public.materials
for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "published games are public" on public.games;
create policy "published games are public" on public.games
for select using (status = 'published' or public.is_admin());
drop policy if exists "admins manage games" on public.games;
create policy "admins manage games" on public.games
for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admins can see own admin row" on public.admin_users;
create policy "admins can see own admin row" on public.admin_users
for select using (user_id = auth.uid());
drop policy if exists "admin list managed outside client" on public.admin_users;
create policy "admin list managed outside client" on public.admin_users
for all using (false) with check (false);

-- Storage: crie buckets 'public-assets' (público) e 'paid-materials' (privado).
-- Os arquivos pagos devem ser entregues por Edge Function/plataforma de pagamento,
-- nunca por URL pública persistente.
