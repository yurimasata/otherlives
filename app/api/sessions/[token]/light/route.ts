import { NextResponse, after } from "next/server";
import { db } from "@/lib/db";
import { followupAnswersSchema } from "@/lib/validation";
import { aiPayload } from "@/lib/scoring";
import { generateLightReport, AiError } from "@/lib/ai";
import { jsonError, sameOrigin, sessionByToken } from "@/lib/http";
import { sendLightEmail } from "@/lib/email";

export const maxDuration = 120;

// Salva le risposte di approfondimento e genera la panoramica gratuita (una sola volta).
export async function POST(req: Request, { params }: { params: Promise<{ token: string }> }) {
  if (!sameOrigin(req)) return jsonError(403, "origin");
  const { token } = await params;
  const s = await sessionByToken(token);
  if (!s) return jsonError(404, "not_found");
  if (s.light_report) return NextResponse.json({ ok: true });

  const body = await req.json().catch(() => ({}));
  let followupAnswers: string[] = [];
  if (s.followups.length) {
    const parsed = followupAnswersSchema.safeParse(body);
    if (!parsed.success || parsed.data.answers.length !== s.followups.length) return jsonError(400, "invalid");
    const picked = parsed.data.answers.map((i, k) => s.followups[k].options[i]);
    if (picked.some((x) => x === undefined)) return jsonError(400, "invalid");
    followupAnswers = picked as string[];
  }

  const { data: contact } = await db().from("contacts").select("nome").eq("session_id", s.id).maybeSingle();
  const followups = s.followups.map((f, i) => ({ q: f.q, a: followupAnswers[i] ?? "" }));
  try {
    const light = await generateLightReport(s.lang, aiPayload(s.lang, contact?.nome ?? "", s.answers, s.scores, followups), s.scores.ikigai);
    const { error } = await db().from("sessions").update({ light_report: light, followup_answers: followupAnswers }).eq("id", s.id).is("light_report", null);
    if (error) return jsonError(500, "db");
    after(async () => {
      try {
        if (await sendLightEmail({ sessionId: s.id, lang: s.lang, code: s.code, tokenEnc: null }, token, light))
          await db().from("sessions").update({ light_email_at: new Date().toISOString() }).eq("id", s.id);
      } catch (e) {
        console.error("Email panoramica non inviata", e instanceof Error ? e.message : e);
      }
    });
    return NextResponse.json({ ok: true });
  } catch (e) {
    if (e instanceof AiError && e.kind === "rate_limited") return jsonError(503, "ai_busy");
    console.error("Panoramica non generata", e instanceof Error ? e.message : e);
    return jsonError(502, "ai");
  }
}
