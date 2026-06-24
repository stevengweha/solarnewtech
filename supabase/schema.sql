-- ============================================================
--  SCHÉMA SUPABASE – Site Vitrine Équipement Solaire
-- ============================================================

create extension if not exists "uuid-ossp";

-- CATÉGORIES
create table if not exists categories (
  id         uuid primary key default uuid_generate_v4(),
  name       text not null,
  slug       text not null unique,
  created_at timestamptz default now()
);

insert into categories (name, slug) values
  ('Panneaux Solaires', 'panneaux-solaires'),
  ('Onduleurs',         'onduleurs'),
  ('Batteries',         'batteries'),
  ('Kits Complets',     'kits-complets'),
  ('Accessoires',       'accessoires');

-- PRODUITS
create table if not exists products (
  id           uuid primary key default uuid_generate_v4(),
  name         text not null,
  slug         text not null unique,
  description  text,
  price        numeric(10, 2) not null,
  power_watts  integer,
  image_url    text,
  category_id  uuid references categories(id) on delete set null,
  in_stock     boolean default true,
  featured     boolean default false,
  created_at   timestamptz default now(),
  updated_at   timestamptz default now()
);

create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger products_updated_at
  before update on products
  for each row execute function update_updated_at();

-- TÉMOIGNAGES
create table if not exists testimonials (
  id         uuid primary key default uuid_generate_v4(),
  author     text not null,
  location   text,
  content    text not null,
  rating     integer check (rating between 1 and 5) default 5,
  published  boolean default false,
  created_at timestamptz default now()
);

-- DEMANDES DE CONTACT
create table if not exists contact_requests (
  id          uuid primary key default uuid_generate_v4(),
  name        text not null,
  email       text not null,
  phone       text,
  subject     text,
  message     text not null,
  status      text default 'new' check (status in ('new', 'in_progress', 'done')),
  created_at  timestamptz default now()
);

-- FAQ
create table if not exists faq (
  id         uuid primary key default uuid_generate_v4(),
  question   text not null,
  answer     text not null,
  position   integer default 0,
  created_at timestamptz default now()
);

insert into faq (question, answer, position) values
  ('Comment fonctionne un panneau solaire ?', 'Un panneau solaire convertit la lumière du soleil en électricité via l''effet photovoltaïque. Les cellules en silicium absorbent les photons et génèrent un courant continu, converti en courant alternatif par l''onduleur.', 1),
  ('Quelle puissance me faut-il ?', 'Cela dépend de votre consommation annuelle. Comptez environ 1 kWc pour 1 000 kWh/an. Notre équipe vous aide à dimensionner votre installation gratuitement.', 2),
  ('Quelle est la durée de vie d''une installation ?', 'Les panneaux durent 25 à 30 ans avec une baisse de rendement infime (~0,5 %/an). Les onduleurs se remplacent après 10 à 15 ans.', 3),
  ('Livrez-vous partout en France ?', 'Oui, toute la France métropolitaine et la Corse. Des frais spécifiques peuvent s''appliquer selon votre zone.', 4),
  ('Quelles garanties proposez-vous ?', '10 à 25 ans sur les panneaux selon les fabricants, 5 ans sur les onduleurs et batteries, avec SAV réactif inclus.', 5);

-- ROW-LEVEL SECURITY
alter table products          enable row level security;
alter table categories        enable row level security;
alter table testimonials      enable row level security;
alter table contact_requests  enable row level security;
alter table faq               enable row level security;

create policy "Public read products"    on products    for select using (true);
create policy "Public read categories"  on categories  for select using (true);
create policy "Public read testimonials" on testimonials for select using (published = true);
create policy "Public read faq"         on faq         for select using (true);
create policy "Public insert contact"   on contact_requests for insert with check (true);
