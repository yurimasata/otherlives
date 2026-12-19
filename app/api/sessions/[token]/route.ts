import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { jsonError, sameOrigin, sessionByToken } from "@/lib/http";

// Diritto alla cancellazione: elimina sessione e contatti (cascade).
export async function DELETE(req: Request, { params }: { params: Promise<{ token: string }> }) {
  if (!sameOrigin(req)) return jsonError(403, "origin");
  const s = await sessionByToken((await params).token);
  if (!s) return jsonError(404, "not_found");
  const { error } = await db().from("sessions").delete().eq("id", s.id);
  if (error) return jsonError(500, "db");
  return NextResponse.json({ ok: true });
}
