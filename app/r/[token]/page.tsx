import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getLang } from "@/lib/lang";
import { sessionByToken } from "@/lib/http";
import { db } from "@/lib/db";
import { ReportView } from "@/components/ReportView";
import { ReportTools, UnlockOrWait } from "@/components/ReportActions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Alternative Life ID", robots: { index: false, follow: false } };

export default async function ReportPage({ params, searchParams }: { params: Promise<{ token: string }>; searchParams: Promise<{ pagato?: string }> }) {
  const [{ token }, sp, lang] = await Promise.all([params, searchParams, getLang()]);
  const s = await sessionByToken(token);
  if (!s) notFound();
  const { data: c } = await db().from("contacts").select("nome, cognome").eq("session_id", s.id).maybeSingle();

  return (
    <main>
      <section id="sessione" style={{ paddingTop: 32 }}>
        <div className="wrap">
          {s.light_report || s.full_report ? (
            <>
              <ReportView
                lang={lang}
                reportLang={s.lang}
                holder={`${c?.nome ?? ""} ${c?.cognome ?? ""}`.trim()}
                code={s.code}
                createdAt={s.created_at}
                scores={s.scores}
                answers={s.answers}
                light={s.light_report}
                full={s.full_report}
              />
              <UnlockOrWait lang={lang} token={token} paid={s.paid} hasFull={!!s.full_report} justPaid={sp.pagato === "1"} priceLabel={process.env.PRICE_LABEL ?? "19 €"} />
              <ReportTools lang={lang} token={token} />
            </>
          ) : (
            <p className="lead">{lang === "en" ? "This session has no report yet. Go back to the questionnaire to complete it." : "Questa sessione non ha ancora un report. Torna al questionario per completarla."}</p>
          )}
        </div>
      </section>
    </main>
  );
}
