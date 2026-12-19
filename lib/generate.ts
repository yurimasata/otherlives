import "server-only";
import { db, SESSION_COLUMNS, type SessionRow } from "./db";
import { generateFullReport } from "./ai";
import { aiPayload } from "./scoring";
import { sendFullEmail } from "./email";

const STALE_MINUTES = 10;

/**
 * Genera il report completo di una sessione pagata. Idempotente: prende un "lock"
 * con un update condizionale, così webhook e pagina non lo generano due volte.
 */
export async function ensureFullReport(sessionId: string): Promise<"done" | "generating" | "error" | "unpaid"> {
  const stale = new Date(Date.now() - STALE_MINUTES * 60_000).toISOString();
  const { data: locked, error } = await db()
    .from("sessions")
    .update({ full_status: "generating", full_started_at: new Date().toISOString() })
    .eq("id", sessionId)
    .eq("paid", true)
    .or(`full_status.is.null,full_status.eq.error,and(full_status.eq.generating,full_started_at.lt.${stale})`)
    .select(SESSION_COLUMNS)
    .maybeSingle<SessionRow>();
  if (error) throw error;
  if (!locked) {
    const { data } = await db().from("sessions").select("paid, full_status").eq("id", sessionId).maybeSingle();
    if (!data?.paid) return "unpaid";
    return (data.full_status as "done" | "generating" | "error") ?? "generating";
  }
  try {
    const { data: contact } = await db().from("contacts").select("nome").eq("session_id", sessionId).maybeSingle();
    const followups = locked.followups.map((f, i) => ({ q: f.q, a: locked.followup_answers?.[i] ?? "" }));
    const payload = aiPayload(locked.lang, contact?.nome ?? "", locked.answers, locked.scores, followups);
    const report = await generateFullReport(locked.lang, payload, locked.scores.ikigai, locked.light_report);
    await db().from("sessions").update({ full_report: report, full_status: "done" }).eq("id", sessionId);
    try {
      const { data: extra } = await db().from("sessions").select("token_enc, full_email_at").eq("id", sessionId).maybeSingle();
      if (!extra?.full_email_at && (await sendFullEmail({ sessionId, lang: locked.lang, code: locked.code, tokenEnc: extra?.token_enc ?? null }, report)))
        await db().from("sessions").update({ full_email_at: new Date().toISOString() }).eq("id", sessionId);
    } catch (e) {
      console.error("Email report completo non inviata", e instanceof Error ? e.message : e);
    }
    return "done";
  } catch (e) {
    console.error("Generazione report completo fallita", sessionId, e instanceof Error ? e.message : e);
    await db().from("sessions").update({ full_status: "error" }).eq("id", sessionId);
    return "error";
  }
}
