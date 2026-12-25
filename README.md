# Purposy

Sito di orientamento personale: un questionario bilingue (IT/EN) di circa 8 minuti, il **metodo Purposy** (nove radici filosofiche più strumenti moderni) e un report scritto dall'AI, il **Purpose ID**.

- **Panoramica gratuita**: archetipo, scopo in una frase, ikigai, personalità, interessi, la radice chiave e i titoli dei tre percorsi.
- **Report completo a pagamento** (Stripe): le nove radici, i percorsi spiegati, le tre vite, i segnali a 1, 3 e 5 anni, il potenziale e il piano di 90 giorni.

## Stack

| Parte | Scelta |
|---|---|
| App | Next.js 15 (App Router), TypeScript, hosting su Vercel |
| Database | Supabase (Postgres) in regione UE, RLS attivo, accesso solo dal server |
| AI | API di Claude (`claude-opus-5-5`) solo lato server, con output strutturato |
| Pagamenti | Stripe Checkout, sblocco solo dal webhook firmato |
| Email | Resend: panoramica e report completo con il link personale |

## Come funziona

1. Il questionario raccoglie risposte e consensi (art. 9 GDPR). Il server salva i **contatti** in una tabella separata dalle **risposte**.
2. All'AI arrivano solo il nome di battesimo e le risposte: mai cognome o email.
3. L'AI scrive tre domande di approfondimento, poi la panoramica gratuita.
4. La persona riceve un **link personale** `/r/<token>`: nel database c'è solo l'hash del token.
5. Per il report completo: conferma della rinuncia al recesso, Stripe Checkout, webhook `checkout.session.completed` → sessione pagata → generazione del report completo.
6. Email automatiche (Resend): alla panoramica arriva il link personale con archetipo, frase guida e sintesi; dopo il pagamento arriva l'avviso che il report completo è pronto, con potenziale e percorso migliore. Dal report c'è anche "Inviamelo via email" (massimo 3 reinvii). Il report si scarica in PDF dalla stampa del browser. La persona può cancellare i propri dati dal report.
7. `/area-riservata`: elenco sessioni, incassi, dettaglio report, export CSV (protetta da password).

**Fallback AI**: le chiamate usano i fallback lato server dell'API (`server-side-fallback-2026-07-01`, `fallbacks: "default"`). Se il modello rifiuta una richiesta per una categoria di sicurezza, l'API la ripete su un modello di riserva.

## Setup

### 1. Supabase
1. Crea un progetto su [supabase.com](https://supabase.com) in una **regione UE** (es. Frankfurt).
2. SQL Editor → incolla ed esegui, in ordine, `supabase/migrations/001_init.sql` e `002_email.sql`.
3. Project settings → API: copia `Project URL` e la `service_role` key.
4. Facoltativo: attiva l'estensione `pg_cron` e la pulizia automatica dopo 24 mesi (riga in fondo alla migrazione).

### 2. Anthropic
Crea una API key su [console.anthropic.com](https://console.anthropic.com) e imposta un limite di spesa mensile.

### 3. Stripe
1. Crea il prodotto "Purpose ID completo" con un prezzo una tantum (es. 19 € IVA inclusa) e copia il `price_...`.
2. Developers → Webhooks → endpoint `https://thepurpose.id/api/stripe/webhook` con gli eventi `checkout.session.completed` e `checkout.session.async_payment_succeeded`. Copia il signing secret `whsec_...`.
3. Per l'IVA: attiva Stripe Tax e metti `STRIPE_AUTOMATIC_TAX=true`, oppure valuta Stripe Managed Payments (Stripe fa da merchant of record).
4. In locale: `stripe listen --forward-to localhost:3000/api/stripe/webhook`.

### 4. Resend (email)
1. Crea un account su [resend.com](https://resend.com) e aggiungi il dominio thepurpose.id (scegli la regione UE), poi inserisci i record DNS che ti indica (SPF, DKIM).
2. Crea una API key con permesso di solo invio e imposta `RESEND_API_KEY`, `EMAIL_FROM` (es. `Purpose ID <report@thepurpose.id>`) e `TOKEN_ENC_KEY`.
3. Senza queste variabili il sito funziona lo stesso, ma non invia email.

### 5. Variabili d'ambiente
Copia `.env.example` in `.env.local` e compila. Su Vercel: Project → Settings → Environment Variables. Le chiavi segrete non vanno mai nel codice.

### 6. Avvio
```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build
```

### 7. Dominio thepurpose.id e deploy su Vercel
Il sito vive su **https://thepurpose.id** (www.thepurpose.id reindirizza lì).

1. Importa il repository su Vercel e aggiungi le variabili d'ambiente di `.env.example`, con `NEXT_PUBLIC_SITE_URL=https://thepurpose.id`.
2. Vercel → Project → Settings → Domains: aggiungi `thepurpose.id` e `www.thepurpose.id` (imposta www come redirect verso thepurpose.id).
3. Dal registrar del dominio inserisci i record DNS che Vercel mostra in quella pagina: un record `A` per `thepurpose.id` e un `CNAME` per `www`. In alternativa usa i nameserver di Vercel.
4. Resend → Domains: aggiungi `thepurpose.id` (regione UE), inserisci i record SPF, DKIM e MX che indica e attendi la verifica. Poi `EMAIL_FROM=Purpose ID <report@thepurpose.id>`.
5. Stripe → Developers → Webhooks: endpoint `https://thepurpose.id/api/stripe/webhook` (eventi `checkout.session.completed` e `checkout.session.async_payment_succeeded`), poi aggiorna `STRIPE_WEBHOOK_SECRET`. In Stripe → Settings → Business imposta anche il sito pubblico `https://thepurpose.id`.
6. Rifai il deploy: link nelle email, ritorno da Stripe, canonical e sitemap usano `NEXT_PUBLIC_SITE_URL`.

Le route dell'AI usano fino a 300 secondi (`maxDuration`): sul piano Hobby il limite è più basso, serve il piano Pro.

## Prima del lancio
- Completare titolare, P.IVA e contatti in `components/PrivacyText.tsx` e `app/termini/page.tsx`, e far validare i testi da un consulente privacy.
- DPA con Vercel, Supabase, Anthropic, Stripe e Resend; registro dei trattamenti; DPIA (dati art. 9).
- Limite di richieste più robusto (es. Upstash) se arriva traffico.

## Struttura
```
app/            pagine e API (sessions, checkout, webhook, admin)
components/     questionario, report, azioni
lib/            dati del questionario, punteggi, AI, database, Stripe
supabase/       migrazione SQL
```
