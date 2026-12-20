import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin";
import { db } from "@/lib/db";

const cell = (v: unknown) => {
  let s = v == null ? "" : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; // evita formula injection in Excel
  return `"${s.replace(/"/g, '""')}"`;
};

export async function GET() {
  if (!(await isAdmin())) return new NextResponse("forbidden", { status: 403 });
  const { data, error } = await db()
    .from("sessions")
    .select("created_at, code, lang, paid, amount_total, consents, scores, light_report, contacts(nome, cognome, email, eta, citta, marketing)")
    .order("created_at", { ascending: false })
    .limit(5000);
  if (error) return new NextResponse("db error", { status: 500 });
  const head = ["data", "codice", "lingua", "nome", "cognome", "email", "eta", "citta", "pagato", "importo", "riasec", "archetipo", "consenso_statistiche", "consenso_marketing"];
  const rows = (data ?? []).map((r) => {
    const c = (Array.isArray(r.contacts) ? r.contacts[0] : r.contacts) as Record<string, unknown> | null;
    const consents = r.consents as Record<string, boolean>;
    return [r.created_at, r.code, r.lang, c?.nome, c?.cognome, c?.email, c?.eta, c?.citta, r.paid ? "si" : "no",
      r.amount_total != null ? (Number(r.amount_total) / 100).toFixed(2) : "", (r.scores as { codice?: string })?.codice,
      (r.light_report as { archetipo?: { nome?: string } } | null)?.archetipo?.nome, consents?.c_ric ? "si" : "no", consents?.c_mkt ? "si" : "no"];
  });
  const csv = "\uFEFF" + [head, ...rows].map((r) => r.map(cell).join(";")).join("\r\n");
  return new NextResponse(csv, {
    headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="alternative-life-${new Date().toISOString().slice(0, 10)}.csv"`, "cache-control": "no-store" },
  });
}
