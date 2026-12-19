import { NextResponse } from "next/server";
import { ensureFullReport } from "@/lib/generate";
import { jsonError, sameOrigin, sessionByToken } from "@/lib/http";

export const maxDuration = 300;

// Chiamato dalla pagina del report dopo il pagamento: genera il report completo
// se il webhook non l'ha già fatto, oppure restituisce lo stato.
export async function POST(req: Request, { params }: { params: Promise<{ token: string }> }) {
  if (!sameOrigin(req)) return jsonError(403, "origin");
  const s = await sessionByToken((await params).token);
  if (!s) return jsonError(404, "not_found");
  if (!s.paid) return jsonError(402, "unpaid");
  if (s.full_status === "done") return NextResponse.json({ status: "done" });
  return NextResponse.json({ status: await ensureFullReport(s.id) });
}
