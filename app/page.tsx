import Link from "next/link";
import { getLang } from "@/lib/lang";
import { ui } from "@/lib/ui";
import { Questionnaire } from "@/components/Questionnaire";

export default async function Home() {
  const lang = await getLang();
  return (
    <main>
      <div className="hero" style={{ paddingBlock: "28px 24px" }}>
        <div className="wrap">
          <p className="mega" aria-hidden="true" style={{ fontSize: "clamp(54px,10vw,128px)" }}>Other<br />lives</p>
          <h1 className="hp">otherlives</h1>
          {lang === "en" ? (
            <p className="lead" style={{ marginTop: 18 }}>
              There is no single way to find where you are going. With <Link href="/metodo" className="pk" style={{ fontWeight: 700 }}>the otherlives method</Link> we
              weave together the foundations of the world&apos;s oldest philosophies, from Japanese ikigai to the Stoics, to connect who you are with what you are here for.
              Artificial intelligence turns it into your otherlives ID: the paths that fit you and the signals of your future.
            </p>
          ) : (
            <p className="lead" style={{ marginTop: 18 }}>
              Non esiste un solo modo di capire dove andare. Con <Link href="/metodo" className="pk" style={{ fontWeight: 700 }}>il metodo otherlives</Link> intrecciamo
              i fondamenti delle filosofie più antiche, dall&apos;ikigai giapponese agli stoici, per mettere in relazione chi sei con i tuoi scopi. L&apos;intelligenza
              artificiale lo traduce nel tuo otherlives ID: i percorsi che fanno per te e i segnali del tuo futuro.
            </p>
          )}
          <p className="note">{ui(lang, "dur")}</p>
        </div>
      </div>
      <Questionnaire lang={lang} />
    </main>
  );
}
