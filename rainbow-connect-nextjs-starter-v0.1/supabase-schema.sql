-- Rainbow Connect starter schema

create table if not exists businesses (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  category text not null,
  description text,
  website text,
  phone text,
  email text,
  address text,
  city text default 'Seattle',
  area text,
  latitude numeric,
  longitude numeric,
  badge text,
  emoji text,
  status text default 'draft',
  owner_id uuid,
  created_at timestamp with time zone default now()
);

create table if not exists claims (
  id uuid primary key default gen_random_uuid(),
  business_id uuid references businesses(id),
  owner_name text not null,
  owner_email text not null,
  website text,
  status text default 'pending',
  created_at timestamp with time zone default now()
);

create table if not exists beta_signups (
  id uuid primary key default gen_random_uuid(),
  name text,
  email text not null,
  role text,
  created_at timestamp with time zone default now()
);
