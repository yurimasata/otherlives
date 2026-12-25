import Link from "next/link";
import { getLang } from "@/lib/lang";
import { ui } from "@/lib/ui";
import { Questionnaire } from "@/components/Questionnaire";

export default async function Home() {
  const lang = await getLang();
  const en = lang === "en";
  return (
    <main>
      <section id="intro" aria-label="Purpose ID">
        <div className="wrap">
          <div className="pgrid">
            <div className="pg-title"><h1><span>Purpose</span><span>ID</span></h1></div>
            <div className="pg-d1 dots" aria-hidden="true" />
            <div className="pg-e1" /><div className="pg-e2" /><div className="pg-e3" />
            <div className="pg-e4" />
            <div className="pg-d2 dots2" aria-hidden="true" />
            <div className="pg-main">
              <a href="#sessione"><span className="ar" aria-hidden="true">↓</span><span>{en ? "Are you living your purpose, or someone else’s? Find yours." : "Stai vivendo il tuo scopo, o quello di qualcun altro? Trova il tuo."}</span></a>
            </div>
          </div>
        </div>
      </section>
      <div className="hero" id="inizio" style={{ paddingBlock: "28px 24px" }}>
        <div className="wrap">
          {en ? (
            <p className="lead" style={{ marginTop: 18 }}>
              A <Link href="/metodo" className="pk" style={{ fontWeight: 700 }}>method of analysis</Link> that sets the oldest wisdom and neuroscience against
              your own predispositions, to help you recognise your purpose and live it every day. The result is your Purpose ID.
            </p>
          ) : (
            <p className="lead" style={{ marginTop: 18 }}>
              Un <Link href="/metodo" className="pk" style={{ fontWeight: 700 }}>metodo di analisi</Link> che mette a confronto le saggezze più antiche
              e le neuroscienze con le tue predisposizioni, per aiutarti a riconoscere il tuo scopo e a viverlo ogni giorno. Il risultato è il tuo Purpose ID.
            </p>
          )}
          <p className="note">{ui(lang, "dur")}</p>
        </div>
      </div>
      <Questionnaire lang={lang} />
    </main>
  );
}
