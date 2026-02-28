create extension if not exists pgcrypto;

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  package_id text not null,
  package_name text not null,
  amount_zar integer not null,
  currency text not null default 'ZAR',
  customer_full_name text not null,
  customer_email text not null,
  customer_phone text not null,
  business_name text,
  notes text,
  status text not null,
  payment_provider text not null,
  provider_payment_id text,
  provider_reference text,
  raw_webhook_payload text,
  created_at timestamptz not null default now(),
  paid_at timestamptz
);

create index if not exists orders_status_idx on public.orders (status);
create index if not exists orders_customer_email_idx on public.orders (customer_email);
create index if not exists orders_created_at_idx on public.orders (created_at desc);
