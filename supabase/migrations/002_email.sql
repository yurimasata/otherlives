-- otherlives: invio del report via email.
-- token_enc: token del link personale cifrato (AES-256-GCM, chiave TOKEN_ENC_KEY
-- solo nel server), serve per rimandare il link quando il report completo è pronto.
alter table public.sessions
  add column if not exists token_enc text,
  add column if not exists light_email_at timestamptz,
  add column if not exists full_email_at timestamptz,
  add column if not exists email_resends smallint not null default 0;
