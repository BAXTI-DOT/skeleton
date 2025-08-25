create extension if not exists pgcrypto;

create table if not exists users (
    id uuid primary key default gen_random_uuid(),
    email text not null unique,
    name text not null,
    password_hash text not null,
    is_verify boolean not null default false,
    is_recovery_password_verify boolean not null default false,
    last_verify_code int,
    verify_attempt_count int default 0,
    verify_code_send_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create table if not exists password_reset_tokens (
    token text primary key,
    user_id uuid not null references users(id) on delete cascade,
    expires_at timestamptz not null,
    used boolean not null default false,
    created_at timestamptz not null default now()
);

create table if not exists products (
    id uuid primary key default gen_random_uuid(),
    name text not null,
    description text,
    price numeric(10,2) not null,
    category text,
    created_by uuid not null references users(id) on delete cascade,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

insert into users (email, name, password_hash)
values ('demo@example.com', 'Demo User', '$2a$10$2f1rC1O3YlXnH1tY9Bq0Qe2z4x0yU8m7nH8o6Z2nJr1yG3lX2yD9a')
on conflict (email) do nothing;
