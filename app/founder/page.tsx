import Link from "next/link";
import type { Metadata } from "next";
import { getLang } from "@/lib/lang";

export const metadata: Metadata = { title: "Founder · otherlives" };

export default async function Founder() {
  const lang = await getLang();
  return (
    <main>
      <div className="hero"><div className="wrap">
        <p className="mega" aria-hidden="true" style={{ fontSize: "clamp(54px,10vw,128px)" }}>{lang === "en" ? <>The<br />founder</> : <>Il<br />founder</>}</p>
        <h1 style={{ fontSize: "clamp(28px,4.4vw,44px)", textTransform: "uppercase", marginTop: 28 }}>Massimo Rigato</h1>
        {lang === "en" ? (
          <p className="lead" style={{ fontSize: 20, maxWidth: "38em" }}>
            Massimo Rigato is a digital entrepreneur working where technology, security and human purpose meet. After a Master&apos;s degree in Cybersecurity,
            he now works as a Cybersecurity &amp; AI Governance Manager, shaping how organisations protect their systems and govern artificial intelligence.
            Alongside it runs a path of alternative studies: he is an experienced yoga and meditation teacher certified by Yoga Alliance. He founded otherlives
            and Movimento Controvento, a collective rooted in movement and meditation that uses the poetic act as a form of resistance and as training in direct,
            unfiltered expression. He is the author of <i>Parlami di cose altre</i> and <i>Scritti da bufera e da riparo</i>, both published by Campanotto Editore.
          </p>
        ) : (
          <p className="lead" style={{ fontSize: 20, maxWidth: "38em" }}>
            Massimo Rigato è un imprenditore digitale che lavora dove tecnologia, sicurezza e scopo umano si incontrano. Dopo un master in Cybersecurity,
            oggi è Cybersecurity &amp; AI Governance Manager: definisce come le organizzazioni proteggono i propri sistemi e governano l&apos;intelligenza
            artificiale. Accanto corre un percorso di studi alternativi: è insegnante esperto di yoga e meditazione, certificato Yoga Alliance. Ha fondato
            otherlives e Movimento Controvento, un collettivo legato al movimento e alla meditazione che usa l&apos;atto poetico come forma di resistenza e come
            allenamento all&apos;espressività diretta. È autore di <i>Parlami di cose altre</i> e <i>Scritti da bufera e da riparo</i>, entrambi pubblicati da
            Campanotto Editore.
          </p>
        )}
        <div className="row" style={{ marginTop: 24 }}><Link className="btn" href="/#sessione">{lang === "en" ? "Take the questionnaire" : "Inizia il questionario"}</Link></div>
      </div></div>
    </main>
  );
}
