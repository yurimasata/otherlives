import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { emailEnabled, sendFullEmail, sendLightEmail } from "@/lib/email";
import { jsonError, sameOrigin, sessionByToken } from "@/lib/http";

const MAX_RESENDS = 3;

// Rimanda il report all'email della persona (al massimo 3 volte per sessione).
export async function POST(req: Request, { params }: { params: Promise<{ token: string }> }) {
  if (!sameOrigin(req)) return jsonError(403, "origin");
  if (!emailEnabled()) return jsonError(503, "email_disabled");
  const { token } = await params;
  const s = await sessionByToken(token);
  if (!s) return jsonError(404, "not_found");
  const { data: meta } = await db().from("sessions").select("email_resends").eq("id", s.id).single();
  const n = (meta?.email_resends ?? 0) + 1;
  if (n > MAX_RESENDS) return jsonError(429, "too_many");
  const ctx = { sessionId: s.id, lang: s.lang, code: s.code, tokenEnc: null };
  try {
    const sent = s.full_report
      ? await sendFullEmail(ctx, s.full_report, { resend: n, token })
      : s.light_report
        ? await sendLightEmail(ctx, token, s.light_report, { resend: n })
        : false;
    if (!sent) return jsonError(409, "nothing_to_send");
  } catch (e) {
    console.error("Reinvio email fallito", e instanceof Error ? e.message : e);
    return jsonError(502, "email");
  }
  await db().from("sessions").update({ email_resends: n }).eq("id", s.id);
  return NextResponse.json({ ok: true });
}
