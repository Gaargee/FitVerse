-- ============================================================
-- FitVerse Supabase SQL Schema
-- Run this in your Supabase SQL Editor
-- ============================================================

-- Enable UUID generation
create extension if not exists "uuid-ossp";

-- ============================================================
-- TABLES
-- ============================================================

-- Categories
create table if not exists categories (
  id          bigserial primary key,
  name        text not null,
  image_url   text,
  created_at  timestamptz default now()
);

-- Products
create table if not exists products (
  id           bigserial primary key,
  name         text not null,
  description  text,
  price        numeric(10, 2) not null,
  image_url    text,
  images       text[] default '{}',
  category_id  bigint references categories(id) on delete set null,
  rating       numeric(3, 1) default 0,
  sizes        text[] default '{"XS","S","M","L","XL"}',
  is_new       boolean default false,
  is_trending  boolean default false,
  created_at   timestamptz default now()
);

-- Cart Items
create table if not exists cart_items (
  id          bigserial primary key,
  user_id     uuid references auth.users(id) on delete cascade,
  product_id  bigint references products(id) on delete cascade,
  quantity    int not null default 1,
  size        text,
  created_at  timestamptz default now(),
  unique (user_id, product_id, size)
);

-- Orders
create table if not exists orders (
  id           bigserial primary key,
  user_id      uuid references auth.users(id) on delete set null,
  total_price  numeric(10, 2) not null,
  status       text default 'Processing',
  address      jsonb,
  created_at   timestamptz default now()
);

-- Order Items
create table if not exists order_items (
  id          bigserial primary key,
  order_id    bigint references orders(id) on delete cascade,
  product_id  bigint references products(id) on delete set null,
  quantity    int not null,
  size        text,
  price       numeric(10, 2) not null
);

-- ============================================================
-- ROW-LEVEL SECURITY (RLS)
-- ============================================================

alter table categories  enable row level security;
alter table products    enable row level security;
alter table cart_items  enable row level security;
alter table orders      enable row level security;
alter table order_items enable row level security;

-- Categories & Products: public read
create policy "Public can read categories"
  on categories for select using (true);

create policy "Public can read products"
  on products for select using (true);

-- Cart: users manage their own cart
create policy "Users manage own cart"
  on cart_items for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Orders: users see their own orders
create policy "Users read own orders"
  on orders for select using (auth.uid() = user_id);

create policy "Users create own orders"
  on orders for insert with check (auth.uid() = user_id);

-- Order Items: users see their own order items
create policy "Users read own order items"
  on order_items for select
  using (
    exists (
      select 1 from orders
      where orders.id = order_items.order_id
        and orders.user_id = auth.uid()
    )
  );

-- ============================================================
-- SEED DATA
-- ============================================================

insert into categories (name, image_url) values
  ('Dresses',     'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600'),
  ('Co-ords',     'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600'),
  ('Tops',        'https://images.unsplash.com/photo-1551163943-3f7f9b0e9f70?w=600'),
  ('Casual Wear', 'https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?w=600'),
  ('Party Wear',  'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600');

insert into products (name, description, price, image_url, category_id, rating, is_new, is_trending) values
  ('Blush Maxi Dress',      'Elegant flowing maxi dress in soft blush pink.', 4999, 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800', 1, 4.8, true,  true),
  ('Beige Linen Co-ord Set','Sophisticated matching set in premium linen blend.', 6499, 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800', 2, 4.6, true,  true),
  ('Floral Wrap Dress',     'Romantic wrap dress with delicate floral print.',   3799, 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800', 1, 4.5, false, true),
  ('Brown Ruched Bodycon',  'Figure-hugging ruched dress in warm caramel brown.',3299, 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800', 5, 4.7, true,  false),
  ('Cream Puff Sleeve Top', 'Dreamy puff-sleeve top in soft ivory cream.',       2199, 'https://images.unsplash.com/photo-1551163943-3f7f9b0e9f70?w=800', 3, 4.4, true,  false),
  ('Rose Gold Party Gown',  'Showstopping rose gold gown with metallic shimmer.',8999, 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800', 5, 4.9, true,  true),
  ('Casual Linen Trousers', 'Relaxed wide-leg trousers in natural linen.',       2899, 'https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?w=800', 4, 4.3, false, false),
  ('Off-Shoulder Mini',     'Playful off-shoulder mini dress in soft blush.',    2599, 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800', 1, 4.6, true,  true);
