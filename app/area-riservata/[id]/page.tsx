import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { isAdmin } from "@/lib/admin";
import { db, SESSION_COLUMNS, type SessionRow } from "@/lib/db";
import { getLang } from "@/lib/lang";
import { ReportView } from "@/components/ReportView";

export const dynamic = "force-dynamic";

export default async function AdminSession({ params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) redirect("/area-riservata");
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const lang = await getLang();
  const { data: s } = await db().from("sessions").select(SESSION_COLUMNS).eq("id", id).maybeSingle<SessionRow>();
  if (!s) notFound();
  const { data: c } = await db().from("contacts").select("nome, cognome").eq("session_id", id).maybeSingle();
  return (
    <main><section><div className="wrap">
      <p><Link className="pk" href="/area-riservata">← {lang === "en" ? "Private area" : "Area riservata"}</Link></p>
      {s.light_report || s.full_report ? (
        <ReportView lang={lang} reportLang={s.lang} holder={`${c?.nome ?? ""} ${c?.cognome ?? ""}`.trim()} code={s.code} createdAt={s.created_at}
          scores={s.scores} answers={s.answers} light={s.light_report} full={s.full_report} />
      ) : (
        <p className="lead">{lang === "en" ? "No report yet for this session." : "Nessun report per questa sessione."}</p>
      )}
    </div></section></main>
  );
}
