import "server-only";
import { Resend } from "resend";
import { db } from "./db";
import { env, siteUrl } from "./env";
import { open } from "./secretbox";
import { tr, type Lang, type Pair } from "./questionnaire";
import type { FullReport, LightReport } from "./report";

// Email transazionali con Resend. Se RESEND_API_KEY non è impostata l'invio viene saltato.

let cached: Resend | null = null;
const resend = () => (cached ??= new Resend(env("RESEND_API_KEY")));
export const emailEnabled = () => !!process.env.RESEND_API_KEY && !!process.env.EMAIL_FROM;

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function layout(lang: Lang, inner: string, link: string, cta: string) {
  const t = (p: Pair) => tr(lang, p);
  return `<!doctype html><html lang="${lang}"><body style="margin:0;background:#f5f2ec;font-family:'Hanken Grotesk',Helvetica,Arial,sans-serif;color:#1f1d1b">
<div style="padding:18px 24px"><table cellpadding="0" cellspacing="0" style="border-collapse:collapse;color:#1f1d1b;font-size:16px;letter-spacing:.02em"><tr><td style="border:1px solid #1f1d1b;padding:8px 16px">PURPOSE</td><td style="border:1px solid #1f1d1b;padding:8px 12px">ID</td></tr></table></div>
<div style="max-width:560px;margin:0 auto;padding:28px 24px;line-height:1.55">${inner}
<p style="margin:28px 0"><a href="${link}" style="background:#1f1d1b;color:#f5f2ec;text-decoration:none;font-weight:600;padding:14px 22px;border-radius:0;display:inline-block">${esc(cta)}</a></p>
<p style="font-size:13px;color:#7a756d">${esc(t(["Il link è personale: non condividerlo. Dal report puoi scaricarlo in PDF o cancellare i tuoi dati in ogni momento.", "This link is personal: please don't share it. From the report you can download it as a PDF or delete your data at any time."]))}</p>
<p style="font-size:13px;color:#7a756d">${esc(t(["Ricevi questa email perché hai compilato il questionario Purposy.", "You are receiving this email because you completed the Purposy questionnaire."]))}</p>
</div></body></html>`;
}

const p = (s: string, style = "") => `<p style="${style}">${esc(s)}</p>`;

interface Ctx { sessionId: string; lang: Lang; code: string; tokenEnc: string | null }

async function contactOf(sessionId: string) {
  const { data } = await db().from("contacts").select("nome, email").eq("session_id", sessionId).maybeSingle();
  return data as { nome: string; email: string } | null;
}

async function send(kind: string, ctx: Ctx, to: string, subject: string, html: string, text: string) {
  const { error } = await resend().emails.send(
    { from: env("EMAIL_FROM"), to, subject, html, text, replyTo: process.env.EMAIL_REPLY_TO || undefined },
    { idempotencyKey: `${kind}/${ctx.sessionId}` },
  );
  if (error) throw new Error(`Resend: ${error.message}`);
}

/** Email con la panoramica gratuita e il link personale. */
export async function sendLightEmail(ctx: Ctx, token: string, r: LightReport, opts: { resend?: number } = {}) {
  if (!emailEnabled()) return false;
  const c = await contactOf(ctx.sessionId);
  if (!c) return false;
  const t = (x: Pair) => tr(ctx.lang, x);
  const link = `${siteUrl()}/r/${token}`;
  const subject = t([`Il tuo Purpose ID ${ctx.code}`, `Your Purpose ID ${ctx.code}`]);
  const inner =
    p(t([`Ciao ${c.nome},`, `Hi ${c.nome},`])) +
    p(t(["ecco il tuo Purpose ID.", "here is your Purpose ID."])) +
    `<p style="font-weight:300;font-size:34px;letter-spacing:-.03em;color:#1f1d1b;margin:8px 0">${esc(ctx.code)}</p>` +
    p(t(["Archetipo", "Archetype"]), "font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#7a756d;margin-bottom:0") +
    p(r.archetipo.nome, "font-weight:800;font-size:20px;margin-top:2px") +
    p(`“${r.frase_guida}”`, "font-weight:700;font-size:18px") +
    p(r.sintesi, "color:#3a3733") +
    p(t(["Nel report trovi le tue quattro frequenze, la radice che ti parla oggi e i titoli dei tre percorsi più compatibili. Con il report completo li scopri tutti, con le nove radici, i segnali sul futuro e un piano di 90 giorni.", "In the report you'll find your four frequencies, the root speaking to you today and the titles of your three best-fitting paths. The full report explains them all, with the nine roots, signals about your future and a 90-day plan."]), "color:#3a3733");
  const text = `${t([`Ciao ${c.nome}, ecco il tuo Purpose ID`, `Hi ${c.nome}, here is your Purpose ID`])} ${ctx.code}.\n\n${r.archetipo.nome}\n"${r.frase_guida}"\n\n${r.sintesi}\n\n${link}`;
  await send(opts.resend ? `light-resend-${opts.resend}` : "light", ctx, c.email, subject, layout(ctx.lang, inner, link, t(["Apri il tuo report", "Open your report"])), text);
  return true;
}

/** Email quando il report completo è pronto. */
export async function sendFullEmail(ctx: Ctx, r: FullReport, opts: { resend?: number; token?: string } = {}) {
  if (!emailEnabled()) return false;
  const token = opts.token ?? (ctx.tokenEnc ? open(ctx.tokenEnc) : null);
  if (!token) return false;
  const c = await contactOf(ctx.sessionId);
  if (!c) return false;
  const t = (x: Pair) => tr(ctx.lang, x);
  const link = `${siteUrl()}/r/${token}`;
  const best = r.percorsi[0];
  const subject = t([`Il tuo report completo Purposy è pronto · ${ctx.code}`, `Your full Purposy report is ready · ${ctx.code}`]);
  const inner =
    p(t([`Ciao ${c.nome},`, `Hi ${c.nome},`])) +
    p(t(["grazie. Il tuo report completo è pronto.", "thank you. Your full report is ready."])) +
    p(r.archetipo.nome, "font-weight:800;font-size:20px") +
    p(`“${r.frase_guida}”`, "font-weight:700;font-size:18px") +
    `<p style="margin:0;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#7a756d">${esc(t(["Potenziale", "Potential"]))}</p><p style="margin:2px 0 14px;font-weight:300;font-size:40px;color:#1f1d1b">${r.indicatore_futuro.potenziale}</p>` +
    (best ? p(t(["Il percorso più compatibile", "Your best-fitting path"]), "font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#7a756d;margin-bottom:0") + p(`${best.titolo} · ${best.compatibilita}%`, "font-weight:800;margin-top:2px") + p(`${t(["Primo passo", "First step"])}: ${best.primo_passo}`, "color:#3a3733") : "") +
    p(t(["Nel report trovi anche cosa ti dicono le nove radici, i tuoi tre futuri commentati, i segnali a 1, 3 e 5 anni e il piano di 90 giorni. Puoi scaricarlo in PDF.", "The report also includes what the nine roots tell you, your three futures reviewed, signals at 1, 3 and 5 years and the 90-day plan. You can download it as a PDF."]), "color:#3a3733");
  const text = `${t(["Il tuo report completo Purposy è pronto", "Your full Purposy report is ready"])}: ${ctx.code}\n\n${r.archetipo.nome}\n"${r.frase_guida}"\n\n${link}`;
  await send(opts.resend ? `full-resend-${opts.resend}` : "full", ctx, c.email, subject, layout(ctx.lang, inner, link, t(["Apri il report completo", "Open the full report"])), text);
  return true;
}
