import Link from "next/link";
import type { Metadata } from "next";
import { isAdmin } from "@/lib/admin";
import { db } from "@/lib/db";
import { getLang } from "@/lib/lang";
import { tr, type Pair } from "@/lib/questionnaire";
import { LogoutButton } from "@/components/LogoutButton";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Area riservata · Alternative Life", robots: { index: false, follow: false } };

export default async function Admin({ searchParams }: { searchParams: Promise<{ errore?: string }> }) {
  const lang = await getLang();
  const t = (p: Pair) => tr(lang, p);
  if (!(await isAdmin())) {
    const { errore } = await searchParams;
    return (
      <main><section><div className="wrap">
        <h2>{t(["Area riservata", "Private area"])}</h2>
        <form className="admin-login" method="post" action="/api/admin/login">
          <label className="lab" htmlFor="pw">Password</label>
          <input id="pw" name="password" type="password" autoComplete="current-password" required />
          {errore && <p className="err" role="alert">{t(["Password non corretta.", "Wrong password."])}</p>}
          <div className="row"><button type="submit">{t(["Entra", "Sign in"])}</button></div>
        </form>
      </div></section></main>
    );
  }

  const { data: rows, count } = await db()
    .from("sessions")
    .select("id, created_at, code, lang, paid, amount_total, consents, scores, light_report, full_status, contacts(nome, cognome, email, citta)", { count: "exact" })
    .order("created_at", { ascending: false })
    .limit(200);
  const paid = (rows ?? []).filter((r) => r.paid);
  const revenue = paid.reduce((s, r) => s + (Number(r.amount_total) || 0), 0) / 100;
  const cols: Pair[] = [["Data", "Date"], ["Persona", "Person"], ["Città", "City"], ["Alternative Life ID", "Alternative Life ID"], ["Codice", "Code"], ["Archetipo", "Archetype"], ["Report", "Report"], ["Consensi", "Consents"]];

  return (
    <main><section><div className="wrap">
      <p className="count" style={{ marginTop: 0 }}><b>{count ?? 0}</b> {t(["sessioni", "sessions"])} · <b>{paid.length}</b> {t(["report completi venduti", "full reports sold"])} · <b>{revenue.toFixed(2)} €</b> {t(["(ultime 200)", "(last 200)"])}</p>
      <h2>{t(["Area riservata", "Private area"])}</h2>
      <div className="row" style={{ margin: "8px 0 18px" }}>
        <a className="btn" href="/api/admin/export">{t(["Esporta CSV", "Export CSV"])}</a>
        <LogoutButton label={t(["Esci", "Sign out"])} />
      </div>
      <div className="scroll"><table className="stack">
        <thead><tr>{cols.map((c, i) => <th key={i}>{t(c)}</th>)}</tr></thead>
        <tbody>
          {(rows ?? []).map((r) => {
            const c = (Array.isArray(r.contacts) ? r.contacts[0] : r.contacts) as { nome?: string; cognome?: string; email?: string; citta?: string } | null;
            const cs = r.consents as Record<string, boolean>;
            return (
              <tr key={r.id}>
                <td data-l={t(cols[0])}>{new Date(r.created_at).toLocaleString(lang === "en" ? "en-GB" : "it-IT", { timeZone: "Europe/Rome" })}</td>
                <td className="t" data-l={t(cols[1])}>{c?.nome} {c?.cognome}<br /><span className="note">{c?.email}</span></td>
                <td data-l={t(cols[2])}>{c?.citta}</td>
                <td data-l={t(cols[3])}><Link className="pk" href={`/area-riservata/${r.id}`}>{r.code}</Link></td>
                <td data-l={t(cols[4])}>{(r.scores as { codice?: string })?.codice}</td>
                <td data-l={t(cols[5])}>{(r.light_report as { archetipo?: { nome?: string } } | null)?.archetipo?.nome ?? "—"}</td>
                <td data-l={t(cols[6])}>{r.paid ? t(["Completo", "Full"]) + (r.full_status !== "done" ? ` (${r.full_status ?? "…"})` : "") : r.light_report ? t(["Panoramica", "Overview"]) : t(["Incompleto", "Incomplete"])}</td>
                <td data-l={t(cols[7])}>{[cs?.c_ric && t(["statistiche", "statistics"]), cs?.c_mkt && "marketing"].filter(Boolean).join(", ") || "—"}</td>
              </tr>
            );
          })}
        </tbody>
      </table></div>
    </div></section></main>
  );
}
