-- =========================================================
-- schema.sql
-- Estrutura do banco de dados da imobiliária (Supabase / PostgreSQL)
-- =========================================================

-- Extensão para geração de UUIDs
create extension if not exists "pgcrypto";

-- =========================================================
-- Tabela: agents (corretores)
-- =========================================================
create table if not exists agents (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  photo       text,
  phone       text not null,
  email       text,
  instagram   text,
  specialty   text,
  created_at  timestamptz not null default now()
);

-- =========================================================
-- Tabela: properties (imóveis)
-- =========================================================
create table if not exists properties (
  id           uuid primary key default gen_random_uuid(),
  title        text not null,
  description  text,
  price        numeric(14, 2) not null,
  city         text not null,
  state        text not null,
  type         text not null check (type in ('casa', 'apartamento', 'terreno', 'comercial', 'cobertura')),
  purpose      text not null check (purpose in ('venda', 'aluguel', 'lancamento')),
  bedrooms     integer default 0,
  bathrooms    integer default 0,
  garage       integer default 0,
  area         numeric(10, 2) not null,
  featured     boolean not null default false,
  agent_id     uuid references agents(id) on delete set null,
  created_at   timestamptz not null default now()
);

create index if not exists idx_properties_type on properties(type);
create index if not exists idx_properties_city on properties(city);
create index if not exists idx_properties_purpose on properties(purpose);
create index if not exists idx_properties_featured on properties(featured);

-- =========================================================
-- Tabela: property_images (galeria de imagens)
-- =========================================================
create table if not exists property_images (
  id            uuid primary key default gen_random_uuid(),
  property_id   uuid not null references properties(id) on delete cascade,
  image_url     text not null,
  "order"       integer not null default 0
);

create index if not exists idx_property_images_property_id on property_images(property_id);

-- =========================================================
-- Tabela: testimonials (depoimentos)
-- =========================================================
create table if not exists testimonials (
  id          uuid primary key default gen_random_uuid(),
  client      text not null,
  photo       text,
  rating      integer not null check (rating between 1 and 5),
  comment     text not null,
  created_at  timestamptz not null default now()
);

-- =========================================================
-- Tabela: settings (configurações gerais da empresa)
-- =========================================================
create table if not exists settings (
  id            uuid primary key default gen_random_uuid(),
  company_name  text not null,
  phone         text,
  email         text,
  whatsapp      text,
  address       text,
  instagram     text,
  facebook      text,
  youtube       text,
  logo          text
);

-- =========================================================
-- Row Level Security (RLS)
-- Libera leitura pública (SELECT) para o site institucional.
-- Operações de escrita devem ser feitas via painel administrativo
-- autenticado (a implementar futuramente), nunca pela chave anon.
-- =========================================================

alter table properties enable row level security;
alter table property_images enable row level security;
alter table agents enable row level security;
alter table testimonials enable row level security;
alter table settings enable row level security;

create policy "Public read properties" on properties for select using (true);
create policy "Public read property_images" on property_images for select using (true);
create policy "Public read agents" on agents for select using (true);
create policy "Public read testimonials" on testimonials for select using (true);
create policy "Public read settings" on settings for select using (true);

-- =========================================================
-- Políticas de escrita — restritas a usuários autenticados
-- (contas de admin, criadas manualmente em Authentication > Users).
-- Não existe cadastro público de usuários no site, então "authenticated"
-- aqui já equivale a "administrador".
-- =========================================================

create policy "Authenticated write properties" on properties
  for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

create policy "Authenticated write property_images" on property_images
  for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

create policy "Authenticated write agents" on agents
  for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

create policy "Authenticated write testimonials" on testimonials
  for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

create policy "Authenticated write settings" on settings
  for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

-- =========================================================
-- Storage — bucket público para upload de imagens pelo painel admin
-- (fotos de imóveis, corretores, depoimentos e logo da empresa)
-- =========================================================

insert into storage.buckets (id, name, public)
values ('uploads', 'uploads', true)
on conflict (id) do nothing;

create policy "Public read uploads" on storage.objects
  for select using (bucket_id = 'uploads');

create policy "Authenticated upload to uploads" on storage.objects
  for insert with check (bucket_id = 'uploads' and auth.role() = 'authenticated');

create policy "Authenticated update uploads" on storage.objects
  for update using (bucket_id = 'uploads' and auth.role() = 'authenticated');

create policy "Authenticated delete uploads" on storage.objects
  for delete using (bucket_id = 'uploads' and auth.role() = 'authenticated');
