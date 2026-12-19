import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { env } from "./env";
import type { Scores } from "./scoring";
import type { FullReport, LightReport } from "./report";
import type { Answers, Consents } from "./validation";
import type { Lang } from "./questionnaire";

// Client con service role: usato solo nel server. Le tabelle hanno RLS attivo
// senza policy pubbliche, quindi dal browser non si legge né si scrive nulla.
let cached: SupabaseClient | null = null;
export function db(): SupabaseClient {
  cached ??= createClient(env("SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"), {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return cached;
}

export interface SessionRow {
  id: string;
  code: string;
  lang: Lang;
  answers: Answers;
  scores: Scores;
  consents: Consents;
  followups: { q: string; options: string[] }[];
  followup_answers: string[] | null;
  light_report: LightReport | null;
  full_report: FullReport | null;
  full_status: "generating" | "done" | "error" | null;
  paid: boolean;
  paid_at: string | null;
  created_at: string;
}

export const SESSION_COLUMNS =
  "id, code, lang, answers, scores, consents, followups, followup_answers, light_report, full_report, full_status, paid, paid_at, created_at";
