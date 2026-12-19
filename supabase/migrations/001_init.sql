-- otherlives: schema iniziale.
-- Eseguire in Supabase (SQL editor o `supabase db push`), progetto in regione UE.
-- Accesso solo dal server con la service role key: RLS attivo e nessuna policy
-- per i ruoli anon e authenticated, quindi il browser non può leggere né scrivere.

create extension if not exists pgcrypto;

create table public.sessions (
  id uuid primary key default gen_random_uuid(),
  token_hash text not null unique,            -- sha256 del token nel link personale
  code text not null unique,                   -- otherlives ID, es. OL-ABCD-EF23
  lang text not null check (lang in ('it', 'en')),
  answers jsonb not null,                      -- risposte senza dati di contatto
  scores jsonb not null,
  consents jsonb not null,
  followups jsonb not null default '[]'::jsonb,
  followup_answers jsonb,
  light_report jsonb,
  full_report jsonb,
  full_status text check (full_status in ('generating', 'done', 'error')),
  full_started_at timestamptz,
  paid boolean not null default false,
  paid_at timestamptz,
  stripe_checkout_id text,
  amount_total integer,
  currency text,
  withdrawal_waiver_at timestamptz,            -- rinuncia al recesso per contenuto digitale
  ip_hash text,                                -- HMAC dell'IP, solo per il limite di richieste
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index sessions_created_at_idx on public.sessions (created_at desc);
create index sessions_ip_recent_idx on public.sessions (ip_hash, created_at);

-- Dati di contatto separati dalle risposte (minimizzazione, GDPR art. 5 e 25)
create table public.contacts (
  session_id uuid primary key references public.sessions(id) on delete cascade,
  nome text not null,
  cognome text not null,
  email text not null,
  eta smallint check (eta between 14 and 99),
  citta text,
  indirizzo text,
  marketing boolean not null default false,
  created_at timestamptz not null default now()
);

create index contacts_email_idx on public.contacts (email);

create or replace function public.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end $$;

create trigger sessions_touch before update on public.sessions
  for each row execute function public.touch_updated_at();

alter table public.sessions enable row level security;
alter table public.contacts enable row level security;
revoke all on public.sessions, public.contacts from anon, authenticated;

-- Conservazione: cancella le sessioni più vecchie di 24 mesi (vedi informativa).
create or replace function public.purge_old_sessions() returns integer
language sql security definer set search_path = '' as $$
  with d as (
    delete from public.sessions where created_at < now() - interval '24 months' returning 1
  ) select count(*)::integer from d;
$$;
revoke all on function public.purge_old_sessions() from public, anon, authenticated;

-- Facoltativo, con l'estensione pg_cron attiva (Database > Extensions):
-- select cron.schedule('otherlives-purge', '0 3 * * *', 'select public.purge_old_sessions()');
