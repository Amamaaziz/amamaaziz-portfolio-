-- =====================================================
-- 001_schema.sql  Portfolio schema
-- =====================================================

create extension if not exists "pgcrypto";

-- ---------- Helper: updated_at trigger ----------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------- Admin users (role-based access) ----------
create table public.admin_users (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  role       text not null default 'admin' check (role in ('admin', 'editor')),
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.admin_users
    where user_id = auth.uid() and role = 'admin'
  );
$$;

-- ---------- profiles (single row) ----------
create table public.profiles (
  id             uuid primary key default gen_random_uuid(),
  singleton      boolean not null default true unique check (singleton),
  full_name      text not null,
  title          text not null,
  intro          text,
  bio            text,
  about_interests text[] not null default '{}',
  email          text check (email is null or email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone          text,
  location       text,
  avatar_url     text,
  resume_url     text,
  stats          jsonb not null default '[]'::jsonb,   -- e.g. [{"label":"Projects","value":12}]
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

-- ---------- website_settings (single row) ----------
create table public.website_settings (
  id               uuid primary key default gen_random_uuid(),
  singleton        boolean not null default true unique check (singleton),
  site_title       text not null default 'Portfolio',
  site_description text,
  logo_url         text,
  favicon_url      text,
  footer_text      text,
  theme_settings   jsonb not null default '{}'::jsonb,
  seo_title        text,
  seo_description  text,
  seo_keywords     text[] not null default '{}',
  og_image_url     text,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

-- ---------- social_links ----------
create table public.social_links (
  id         uuid primary key default gen_random_uuid(),
  platform   text not null,
  url        text not null check (url ~* '^https?://|^mailto:'),
  icon       text,
  sort_order int  not null default 0,
  is_visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index idx_social_links_order on public.social_links (sort_order);

-- ---------- skills ----------
create table public.skills (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  category    text not null check (category in (
                'frontend','backend','database','languages','tools','other')),
  proficiency smallint not null default 50 check (proficiency between 0 and 100),
  icon_url    text,
  sort_order  int not null default 0,
  is_visible  boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index idx_skills_category_order on public.skills (category, sort_order);

-- ---------- projects ----------
create table public.projects (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title         text not null,
  short_description text,
  description   text,
  category      text,
  tech_stack    text[] not null default '{}',
  thumbnail_url text,
  images        text[] not null default '{}',
  live_url      text check (live_url is null or live_url ~* '^https?://'),
  github_url    text check (github_url is null or github_url ~* '^https?://'),
  is_featured   boolean not null default false,
  is_published  boolean not null default false,
  sort_order    int not null default 0,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create index idx_projects_published_order on public.projects (is_published, sort_order);
create index idx_projects_category on public.projects (category);
create index idx_projects_featured on public.projects (is_featured) where is_featured;
create index idx_projects_tech_gin on public.projects using gin (tech_stack);

-- ---------- experience ----------
create table public.experience (
  id           uuid primary key default gen_random_uuid(),
  company      text not null,
  job_title    text not null,
  location     text,
  start_date   date not null,
  end_date     date,
  is_current   boolean not null default false,
  description  text,
  responsibilities text[] not null default '{}',
  technologies text[] not null default '{}',
  sort_order   int not null default 0,
  is_visible   boolean not null default true,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  check (end_date is null or end_date >= start_date),
  check (not (is_current and end_date is not null))
);
create index idx_experience_start on public.experience (start_date desc);

-- ---------- education ----------
create table public.education (
  id           uuid primary key default gen_random_uuid(),
  degree       text not null,
  institution  text not null,
  start_date   date,
  end_date     date,
  is_current   boolean not null default false,
  grade        text,                -- CGPA / percentage
  achievements text[] not null default '{}',
  description  text,
  sort_order   int not null default 0,
  is_visible   boolean not null default true,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  check (end_date is null or start_date is null or end_date >= start_date)
);
create index idx_education_order on public.education (sort_order, start_date desc);

-- ---------- certifications ----------
create table public.certifications (
  id             uuid primary key default gen_random_uuid(),
  title          text not null,
  issuer         text not null,
  issue_date     date,
  credential_url text check (credential_url is null or credential_url ~* '^https?://'),
  image_url      text,
  description    text,
  is_achievement boolean not null default false,  -- true = achievement, false = certificate
  sort_order     int not null default 0,
  is_visible     boolean not null default true,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);
create index idx_certs_order on public.certifications (sort_order, issue_date desc);

-- ---------- services ----------
create table public.services (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  description text,
  icon        text,                 -- lucide icon name
  cta_label   text default 'Get in touch',
  cta_url     text,
  sort_order  int not null default 0,
  is_visible  boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index idx_services_order on public.services (sort_order);

-- ---------- contact_messages ----------
create table public.contact_messages (
  id         uuid primary key default gen_random_uuid(),
  name       text not null check (char_length(name) between 1 and 120),
  email      text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  subject    text not null check (char_length(subject) between 1 and 200),
  message    text not null check (char_length(message) between 1 and 5000),
  is_read    boolean not null default false,
  created_at timestamptz not null default now()
);
create index idx_messages_created on public.contact_messages (created_at desc);
create index idx_messages_unread on public.contact_messages (is_read) where not is_read;

-- ---------- admin_activity_logs ----------
create table public.admin_activity_logs (
  id          uuid primary key default gen_random_uuid(),
  admin_id    uuid references auth.users(id) on delete set null,
  action      text not null check (action in ('create','update','delete','login','logout','upload')),
  entity_type text not null,
  entity_id   uuid,
  details     jsonb not null default '{}'::jsonb,
  created_at  timestamptz not null default now()
);
create index idx_logs_created on public.admin_activity_logs (created_at desc);
create index idx_logs_entity on public.admin_activity_logs (entity_type, entity_id);

-- ---------- updated_at triggers ----------
do $$
declare t text;
begin
  foreach t in array array[
    'profiles','website_settings','social_links','skills','projects',
    'experience','education','certifications','services'
  ]
  loop
    execute format(
      'create trigger trg_%I_updated_at before update on public.%I
       for each row execute function public.set_updated_at();', t, t);
  end loop;
end $$;

-- =====================================================
-- Row Level Security
-- =====================================================
alter table public.admin_users          enable row level security;
alter table public.profiles             enable row level security;
alter table public.website_settings     enable row level security;
alter table public.social_links         enable row level security;
alter table public.skills               enable row level security;
alter table public.projects             enable row level security;
alter table public.experience           enable row level security;
alter table public.education            enable row level security;
alter table public.certifications       enable row level security;
alter table public.services             enable row level security;
alter table public.contact_messages     enable row level security;
alter table public.admin_activity_logs  enable row level security;

-- admin_users: an admin can read the list; nobody writes via the API
-- (add admins from the SQL editor, see Part D)
create policy "admins read admin_users" on public.admin_users
  for select using (public.is_admin());

-- Always-public tables (single rows)
create policy "public read profiles" on public.profiles
  for select using (true);
create policy "admin write profiles" on public.profiles
  for all using (public.is_admin()) with check (public.is_admin());

create policy "public read settings" on public.website_settings
  for select using (true);
create policy "admin write settings" on public.website_settings
  for all using (public.is_admin()) with check (public.is_admin());

-- Visible-flag tables: public sees visible rows, admin sees and writes all
create policy "public read social_links" on public.social_links
  for select using (is_visible or public.is_admin());
create policy "admin write social_links" on public.social_links
  for all using (public.is_admin()) with check (public.is_admin());

create policy "public read skills" on public.skills
  for select using (is_visible or public.is_admin());
create policy "admin write skills" on public.skills
  for all using (public.is_admin()) with check (public.is_admin());

create policy "public read experience" on public.experience
  for select using (is_visible or public.is_admin());
create policy "admin write experience" on public.experience
  for all using (public.is_admin()) with check (public.is_admin());

create policy "public read education" on public.education
  for select using (is_visible or public.is_admin());
create policy "admin write education" on public.education
  for all using (public.is_admin()) with check (public.is_admin());

create policy "public read certifications" on public.certifications
  for select using (is_visible or public.is_admin());
create policy "admin write certifications" on public.certifications
  for all using (public.is_admin()) with check (public.is_admin());

create policy "public read services" on public.services
  for select using (is_visible or public.is_admin());
create policy "admin write services" on public.services
  for all using (public.is_admin()) with check (public.is_admin());

-- Projects: public sees published only
create policy "public read projects" on public.projects
  for select using (is_published or public.is_admin());
create policy "admin write projects" on public.projects
  for all using (public.is_admin()) with check (public.is_admin());

-- Contact messages: anyone can submit, only admin can read/update/delete
create policy "anyone can submit message" on public.contact_messages
  for insert with check (is_read = false);
create policy "admin read messages" on public.contact_messages
  for select using (public.is_admin());
create policy "admin update messages" on public.contact_messages
  for update using (public.is_admin()) with check (public.is_admin());
create policy "admin delete messages" on public.contact_messages
  for delete using (public.is_admin());

-- Activity logs: admin only
create policy "admin read logs" on public.admin_activity_logs
  for select using (public.is_admin());
create policy "admin insert logs" on public.admin_activity_logs
  for insert with check (public.is_admin());