-- ============================================================================
-- NAEMCON Semiconductors — Supabase Admin Backend Schema & Security Policies
-- Follows Supabase RLS, Data API GRANT, and Storage security best practices.
-- ============================================================================

-- 1. Admin allowlist (ONLY users listed here can mutate catalog or media)
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text unique not null,
  created_at timestamptz not null default now()
);

-- Explicit Data API privileges (least-privilege)
revoke all on public.admin_users from anon, authenticated;
grant select on public.admin_users to authenticated;

alter table public.admin_users enable row level security;

drop policy if exists "Admins can read own row" on public.admin_users;
create policy "Admins can read own row"
  on public.admin_users for select
  to authenticated
  using ((select auth.uid()) = user_id);

-- Shared updated_at trigger (SECURITY INVOKER — safe by default)
create or replace function public.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Clean up legacy SECURITY DEFINER helper if it existed from an earlier draft
drop function if exists public.is_admin();

-- 2. Manufacturers table
create table if not exists public.manufacturers (
  id text primary key,
  name text not null unique check (char_length(trim(name)) > 0),
  short_name text not null default '',
  logo_src text not null default '',
  region text not null default '',
  founded text not null default '',
  focus text not null default '',
  process_focus text not null default '',
  certifications text not null default '',
  description text not null default '',
  tags text[] not null default '{}',
  show_in_line_card boolean not null default true,
  updated_at timestamptz not null default now()
);

grant select on public.manufacturers to anon, authenticated;
grant insert, update, delete on public.manufacturers to authenticated;

drop trigger if exists manufacturers_set_updated_at on public.manufacturers;
create trigger manufacturers_set_updated_at
  before update on public.manufacturers
  for each row execute function public.set_updated_at();

alter table public.manufacturers enable row level security;

drop policy if exists "Public can read manufacturers" on public.manufacturers;
create policy "Public can read manufacturers"
  on public.manufacturers for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can insert manufacturers" on public.manufacturers;
create policy "Admins can insert manufacturers"
  on public.manufacturers for insert
  to authenticated
  with check (
    exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can update manufacturers" on public.manufacturers;
create policy "Admins can update manufacturers"
  on public.manufacturers for update
  to authenticated
  using (
    exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can delete manufacturers" on public.manufacturers;
create policy "Admins can delete manufacturers"
  on public.manufacturers for delete
  to authenticated
  using (
    exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  );

-- 3. Products table (Category is required; Subcategory is optional)
create table if not exists public.products (
  id text primary key,
  part_number text not null unique check (char_length(trim(part_number)) > 0),
  name text not null check (char_length(trim(name)) > 0),
  manufacturer_id text not null default '',
  category text not null check (char_length(trim(category)) > 0),
  subcategory text not null default '',
  grade text not null default 'Industrial',
  package text not null default 'SMD',
  mount text not null default 'SMD',
  featured boolean not null default false,
  node_rank integer not null default 999,
  badge text not null default '',
  sample_status text not null default 'In Stock',
  stock_qty integer check (stock_qty is null or stock_qty >= 0),
  lead_time text not null default '',
  summary text not null check (char_length(trim(summary)) > 0),
  datasheet_note text not null default '',
  image_url text not null default '',
  tags text[] not null default '{}',
  pricing_tiers jsonb not null default '[]'::jsonb,
  key_specs jsonb not null default '[]'::jsonb,
  specs jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create index if not exists products_category_idx on public.products (category);
create index if not exists products_subcategory_idx on public.products (subcategory);
create index if not exists products_manufacturer_idx on public.products (manufacturer_id);
create index if not exists products_featured_idx on public.products (featured);

grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;

drop trigger if exists products_set_updated_at on public.products;
create trigger products_set_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

alter table public.products enable row level security;

drop policy if exists "Public can read products" on public.products;
create policy "Public can read products"
  on public.products for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can insert products" on public.products;
create policy "Admins can insert products"
  on public.products for insert
  to authenticated
  with check (
    exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can update products" on public.products;
create policy "Admins can update products"
  on public.products for update
  to authenticated
  using (
    exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can delete products" on public.products;
create policy "Admins can delete products"
  on public.products for delete
  to authenticated
  using (
    exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  );

-- 4. Public Storage Bucket for Product Images & Manufacturer Logos
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'naemcon-media',
  'naemcon-media',
  true,
  5242880,
  array['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml']
)
on conflict (id) do update set
  public = true,
  file_size_limit = 5242880,
  allowed_mime_types = array['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml'];

drop policy if exists "Public can view naemcon media" on storage.objects;
create policy "Public can view naemcon media"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'naemcon-media');

drop policy if exists "Admins can upload naemcon media" on storage.objects;
create policy "Admins can upload naemcon media"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'naemcon-media'
    and exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can update naemcon media" on storage.objects;
create policy "Admins can update naemcon media"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'naemcon-media'
    and exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  )
  with check (
    bucket_id = 'naemcon-media'
    and exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can delete naemcon media" on storage.objects;
create policy "Admins can delete naemcon media"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'naemcon-media'
    and exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  );

-- 5. Datasheet AI Knowledge Base (Q&A training pairs — global or per part)
create table if not exists public.ai_knowledge (
  id uuid primary key default gen_random_uuid(),
  part_number text not null default '',
  question text not null check (char_length(trim(question)) > 0),
  keywords text[] not null default '{}',
  answer text not null check (char_length(trim(answer)) > 0),
  category text not null default 'General',
  active boolean not null default true,
  updated_at timestamptz not null default now()
);

create index if not exists ai_knowledge_part_number_idx on public.ai_knowledge (part_number);
create index if not exists ai_knowledge_active_idx on public.ai_knowledge (active);

grant select on public.ai_knowledge to anon, authenticated;
grant insert, update, delete on public.ai_knowledge to authenticated;

drop trigger if exists ai_knowledge_set_updated_at on public.ai_knowledge;
create trigger ai_knowledge_set_updated_at
  before update on public.ai_knowledge
  for each row execute function public.set_updated_at();

alter table public.ai_knowledge enable row level security;

drop policy if exists "Public can read active ai knowledge" on public.ai_knowledge;
create policy "Public can read active ai knowledge"
  on public.ai_knowledge for select
  to anon
  using (active = true);

drop policy if exists "Authenticated can read active or admin all ai knowledge" on public.ai_knowledge;
create policy "Authenticated can read active or admin all ai knowledge"
  on public.ai_knowledge for select
  to authenticated
  using (
    active = true
    or exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can insert ai knowledge" on public.ai_knowledge;
create policy "Admins can insert ai knowledge"
  on public.ai_knowledge for insert
  to authenticated
  with check (
    exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can update ai knowledge" on public.ai_knowledge;
create policy "Admins can update ai knowledge"
  on public.ai_knowledge for update
  to authenticated
  using (
    exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can delete ai knowledge" on public.ai_knowledge;
create policy "Admins can delete ai knowledge"
  on public.ai_knowledge for delete
  to authenticated
  using (
    exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  );

-- 6. Datasheet Notes (pasted PDF excerpts, pinouts, lifecycle notes per part)
create table if not exists public.datasheet_notes (
  id uuid primary key default gen_random_uuid(),
  part_number text not null check (char_length(trim(part_number)) > 0),
  title text not null check (char_length(trim(title)) > 0),
  content text not null check (char_length(trim(content)) > 0),
  source_note text not null default '',
  active boolean not null default true,
  updated_at timestamptz not null default now()
);

create index if not exists datasheet_notes_part_number_idx on public.datasheet_notes (part_number);
create index if not exists datasheet_notes_active_idx on public.datasheet_notes (active);

grant select on public.datasheet_notes to anon, authenticated;
grant insert, update, delete on public.datasheet_notes to authenticated;

drop trigger if exists datasheet_notes_set_updated_at on public.datasheet_notes;
create trigger datasheet_notes_set_updated_at
  before update on public.datasheet_notes
  for each row execute function public.set_updated_at();

alter table public.datasheet_notes enable row level security;

drop policy if exists "Public can read active datasheet notes" on public.datasheet_notes;
create policy "Public can read active datasheet notes"
  on public.datasheet_notes for select
  to anon
  using (active = true);

drop policy if exists "Authenticated can read active or admin all datasheet notes" on public.datasheet_notes;
create policy "Authenticated can read active or admin all datasheet notes"
  on public.datasheet_notes for select
  to authenticated
  using (
    active = true
    or exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can insert datasheet notes" on public.datasheet_notes;
create policy "Admins can insert datasheet notes"
  on public.datasheet_notes for insert
  to authenticated
  with check (
    exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can update datasheet notes" on public.datasheet_notes;
create policy "Admins can update datasheet notes"
  on public.datasheet_notes for update
  to authenticated
  using (
    exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  );

drop policy if exists "Admins can delete datasheet notes" on public.datasheet_notes;
create policy "Admins can delete datasheet notes"
  on public.datasheet_notes for delete
  to authenticated
  using (
    exists (
      select 1 from public.admin_users
      where user_id = (select auth.uid())
    )
  );
