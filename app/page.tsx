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
          <div className="pgrid2">
            <div className="p2-d" aria-hidden="true" />
            <h1><span className="p2-t">Purpose</span><span className="p2-i">ID</span></h1>
            <a className="p2-q" href="#sessione">{en ? "Are you living your purpose, or someone else’s? Find yours." : "Stai vivendo il tuo scopo, o quello di qualcun altro? Trova il tuo."}</a>
            <a className="p2-a" href="#sessione" aria-label={en ? "Start" : "Inizia"}>↓</a>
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
