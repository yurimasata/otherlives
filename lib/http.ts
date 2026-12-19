import "server-only";
import { NextResponse } from "next/server";
import { db, SESSION_COLUMNS, type SessionRow } from "./db";
import { hashToken, isTokenShape } from "./tokens";

export const jsonError = (status: number, error: string) => NextResponse.json({ error }, { status });

export async function sessionByToken(token: string) {
  if (!isTokenShape(token)) return null;
  const { data } = await db().from("sessions").select(SESSION_COLUMNS).eq("token_hash", hashToken(token)).maybeSingle<SessionRow>();
  return data;
}

/** Accetta solo richieste dal nostro sito (difesa CSRF per le POST). */
export function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === req.headers.get("host");
  } catch {
    return false;
  }
}
