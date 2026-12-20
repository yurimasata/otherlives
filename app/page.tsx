import Link from "next/link";
import { getLang } from "@/lib/lang";
import { ui } from "@/lib/ui";
import { Questionnaire } from "@/components/Questionnaire";

export default async function Home() {
  const lang = await getLang();
  const en = lang === "en";
  return (
    <main>
      <section className="intro" id="intro" aria-label="Alternative Life">
        <div className="wrap"><h1 className="giant"><span>Alternative</span> <span>Life</span></h1></div>
      </section>
      <div className="hero" id="inizio" style={{ paddingBlock: "28px 24px" }}>
        <div className="wrap">
          <p className="payoff">
            {en ? "Did you choose the life you’re living, or was it chosen for you?" : "La vita che vivi l’hai scelta tu, o l’hanno scelta per te?"}
            <br /><span className="pk">{en ? "Unlock your alternatives." : "Sblocca le tue alternative."}</span>
          </p>
          {en ? (
            <p className="lead" style={{ marginTop: 18 }}>
              A <Link href="/metodo" className="pk" style={{ fontWeight: 700 }}>method of analysis</Link> that sets the oldest wisdom against your own
              predispositions, to inspire a life true to who you are. The result is your Alternative Life ID.
            </p>
          ) : (
            <p className="lead" style={{ marginTop: 18 }}>
              Un <Link href="/metodo" className="pk" style={{ fontWeight: 700 }}>metodo di analisi</Link> che mette a confronto le saggezze più antiche
              con le tue predisposizioni, per ispirarti una vita coerente con chi sei. Il risultato è il tuo Alternative Life ID.
            </p>
          )}
          <p className="note">{ui(lang, "dur")}</p>
        </div>
      </div>
      <Questionnaire lang={lang} />
    </main>
  );
}
