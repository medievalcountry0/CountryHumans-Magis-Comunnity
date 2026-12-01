-- Country Humans Magic Community: esquema completo unificado
-- Ejecutar en Supabase > SQL Editor. No contiene contraseñas ni claves privadas.

create extension if not exists pgcrypto;

-- 1. Perfiles y roles
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role text not null default 'viewer' check (role in ('admin','editor','viewer')),
  created_at timestamptz not null default now()
);

-- 2. Entradas del Grimorio (jerarquía multinivel + contenido enriquecido + portadas)
create table if not exists public.entries (
  id uuid primary key default gen_random_uuid(),
  module text not null check (module in ('inicio','lore','castas','fichas','biblioteca')),
  title text not null,
  slug text not null,
  category text,
  summary text,
  body text not null default '',
  content_json jsonb,
  cover_image text,
  cover_alt text,
  parent_id uuid references public.entries(id) on delete cascade,
  sort_order integer not null default 0,
  created_by uuid references auth.users(id),
  updated_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(module, slug)
);

-- Asegurar columnas si la tabla ya existía de una versión anterior
alter table public.entries add column if not exists content_json jsonb;
alter table public.entries add column if not exists cover_image text;
alter table public.entries add column if not exists cover_alt text;
alter table public.entries add column if not exists parent_id uuid references public.entries(id) on delete cascade;

-- 3. Configuración global del portal y plantilla oficial de ficha
create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  site_title text not null default 'Grimorio Central',
  site_subtitle text not null default 'Country Humans Magic Community',
  ficha_title text not null default 'Estructura Oficial de Ficha de Personaje',
  ficha_instructions text not null default '',
  ficha_template text not null default '',
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id)
);

-- 4. Historial de versiones de artículos
create table if not exists public.entry_versions (
  id uuid primary key default gen_random_uuid(),
  entry_id uuid not null,
  module text,
  title text,
  slug text,
  category text,
  summary text,
  body text,
  content_json jsonb,
  cover_image text,
  cover_alt text,
  parent_id uuid,
  sort_order integer,
  changed_by uuid references auth.users(id),
  changed_at timestamptz not null default now()
);

-- 5. Funciones auxiliares de autorización
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, display_name, role)
  values (new.id, coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email,'@',1)), 'viewer')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

create or replace function public.is_member()
returns boolean language sql stable security definer set search_path = public
as $$
  select exists(select 1 from public.profiles where id = auth.uid());
$$;

create or replace function public.can_edit()
returns boolean language sql stable security definer set search_path = public
as $$
  select exists(select 1 from public.profiles where id = auth.uid() and role in ('admin','editor'));
$$;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public
as $$
  select exists(select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

-- 6. Row Level Security (acceso privado exclusivo para miembros autenticados)
alter table public.profiles enable row level security;
alter table public.entries enable row level security;
alter table public.site_settings enable row level security;
alter table public.entry_versions enable row level security;

-- Políticas de profiles
drop policy if exists "Members can read own profile" on public.profiles;
create policy "Members can read own profile" on public.profiles
for select to authenticated using (id = auth.uid() or public.is_admin());

drop policy if exists "Admins can update profiles" on public.profiles;
create policy "Admins can update profiles" on public.profiles
for update to authenticated using (public.is_admin()) with check (public.is_admin());

-- Políticas de entries
drop policy if exists "Members can read entries" on public.entries;
create policy "Members can read entries" on public.entries
for select to authenticated using (public.is_member());

drop policy if exists "Editors can insert entries" on public.entries;
create policy "Editors can insert entries" on public.entries
for insert to authenticated with check (public.can_edit());

drop policy if exists "Editors can update entries" on public.entries;
create policy "Editors can update entries" on public.entries
for update to authenticated using (public.can_edit()) with check (public.can_edit());

drop policy if exists "Admins can delete entries" on public.entries;
create policy "Admins can delete entries" on public.entries
for delete to authenticated using (public.is_admin());

-- Políticas de site_settings
drop policy if exists "Members can read site_settings" on public.site_settings;
create policy "Members can read site_settings" on public.site_settings
for select to authenticated using (public.is_member());

drop policy if exists "Editors can upsert site_settings" on public.site_settings;
create policy "Editors can upsert site_settings" on public.site_settings
for insert to authenticated with check (public.can_edit());

drop policy if exists "Editors can update site_settings" on public.site_settings;
create policy "Editors can update site_settings" on public.site_settings
for update to authenticated using (public.can_edit()) with check (public.can_edit());

-- Políticas de entry_versions
drop policy if exists "Admins can read entry_versions" on public.entry_versions;
create policy "Admins can read entry_versions" on public.entry_versions
for select to authenticated using (public.is_admin());

drop policy if exists "System can insert entry_versions" on public.entry_versions;
create policy "System can insert entry_versions" on public.entry_versions
for insert to authenticated with check (public.can_edit());

-- 7. Triggers de actualización y guardado automático de historial
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  new.updated_by = auth.uid();
  return new;
end;
$$;

drop trigger if exists entries_updated_at on public.entries;
create trigger entries_updated_at before update on public.entries
for each row execute procedure public.set_updated_at();

create or replace function public.record_entry_version()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  if (
    old.title is distinct from new.title or
    old.body is distinct from new.body or
    old.content_json is distinct from new.content_json or
    old.summary is distinct from new.summary or
    old.category is distinct from new.category
  ) then
    insert into public.entry_versions (
      entry_id, module, title, slug, category, summary, body,
      content_json, cover_image, cover_alt, parent_id, sort_order, changed_by
    ) values (
      old.id, old.module, old.title, old.slug, old.category, old.summary, old.body,
      old.content_json, old.cover_image, old.cover_alt, old.parent_id, old.sort_order, auth.uid()
    );
  end if;
  return new;
end;
$$;

drop trigger if exists entries_record_version on public.entries;
create trigger entries_record_version after update on public.entries
for each row execute procedure public.record_entry_version();

-- 8. Función RPC para restaurar una versión anterior (solo admin)
create or replace function public.restore_entry_version(version_id uuid)
returns void language plpgsql security definer set search_path = public
as $$
declare
  v public.entry_versions%rowtype;
begin
  if not public.is_admin() then
    raise exception 'Solo los administradores pueden restaurar versiones.';
  end if;

  select * into v from public.entry_versions where id = version_id;
  if not found then
    raise exception 'Versión no encontrada.';
  end if;

  update public.entries
  set
    title = coalesce(v.title, title),
    category = v.category,
    summary = v.summary,
    body = coalesce(v.body, ''),
    content_json = v.content_json,
    cover_image = v.cover_image,
    cover_alt = v.cover_alt,
    updated_at = now(),
    updated_by = auth.uid()
  where id = v.entry_id;
end;
$$;

-- 9. Storage bucket para imágenes del Grimorio
insert into storage.buckets (id, name, public)
values ('grimorio-images', 'grimorio-images', true)
on conflict (id) do nothing;

drop policy if exists "Authenticated users can view grimorio images" on storage.objects;
create policy "Authenticated users can view grimorio images" on storage.objects
for select to authenticated using (bucket_id = 'grimorio-images');

drop policy if exists "Editors can upload grimorio images" on storage.objects;
create policy "Editors can upload grimorio images" on storage.objects
for insert to authenticated with check (bucket_id = 'grimorio-images' and public.can_edit());

drop policy if exists "Admins can delete grimorio images" on storage.objects;
create policy "Admins can delete grimorio images" on storage.objects
for delete to authenticated using (bucket_id = 'grimorio-images' and public.is_admin());

-- IMPORTANTE: luego de crear tu usuario desde Supabase Authentication,
-- asignale role='admin' desde Table Editor > profiles.
-- No habilites el registro público de usuarios.
