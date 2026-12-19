import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { createSessionSchema } from "@/lib/validation";
import { aiPayload, computeScores } from "@/lib/scoring";
import { generateFollowups } from "@/lib/ai";
import { clientIp, hashIp, hashToken, newCode, newToken } from "@/lib/tokens";
import { jsonError, sameOrigin } from "@/lib/http";
import { seal } from "@/lib/secretbox";

export const maxDuration = 60;
const MAX_SESSIONS_PER_HOUR = 5;

// Crea una sessione: salva risposte e contatti (in tabelle separate),
// calcola i punteggi e chiede all'AI tre domande di approfondimento.
export async function POST(req: Request) {
  if (!sameOrigin(req)) return jsonError(403, "origin");
  const parsed = createSessionSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return jsonError(400, "invalid");
  const { lang, contact, answers, consents } = parsed.data;

  const ipHash = hashIp(clientIp(req.headers));
  const since = new Date(Date.now() - 3600_000).toISOString();
  const { count } = await db().from("sessions").select("id", { count: "exact", head: true }).eq("ip_hash", ipHash).gte("created_at", since);
  if ((count ?? 0) >= MAX_SESSIONS_PER_HOUR) return jsonError(429, "rate_limited");

  const scores = computeScores(answers);
  const token = newToken();
  const { data: session, error } = await db()
    .from("sessions")
    .insert({
      token_hash: hashToken(token),
      token_enc: process.env.TOKEN_ENC_KEY ? seal(token) : null,
      code: newCode(),
      lang,
      answers,
      scores,
      consents,
      ip_hash: ipHash,
    })
    .select("id")
    .single();
  if (error || !session) return jsonError(500, "db");

  const { error: cErr } = await db().from("contacts").insert({
    session_id: session.id,
    nome: contact.nome,
    cognome: contact.cognome,
    email: contact.email,
    eta: contact.eta,
    citta: contact.citta,
    indirizzo: contact.indirizzo || null,
    marketing: consents.c_mkt,
  });
  if (cErr) {
    await db().from("sessions").delete().eq("id", session.id);
    return jsonError(500, "db");
  }

  let followups: { q: string; options: string[] }[] = [];
  try {
    followups = await generateFollowups(lang, aiPayload(lang, contact.nome, answers, scores));
    await db().from("sessions").update({ followups }).eq("id", session.id);
  } catch (e) {
    // senza domande di approfondimento si prosegue comunque
    console.error("Domande di approfondimento non generate", e instanceof Error ? e.message : e);
  }
  return NextResponse.json({ token, followups });
}
