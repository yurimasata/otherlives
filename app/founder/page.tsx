import Link from "next/link";
import type { Metadata } from "next";
import { getLang } from "@/lib/lang";
import { tr, type Pair } from "@/lib/questionnaire";

export const metadata: Metadata = { title: "Founder · otherlives" };

export default async function Founder() {
  const lang = await getLang();
  const t = (p: Pair) => tr(lang, p);
  const P = ({ children }: { children: React.ReactNode }) => <p style={{ color: "var(--txt)", fontSize: 18 }}>{children}</p>;
  return (
    <main>
      <div className="hero"><div className="wrap">
        <p className="mega" aria-hidden="true" style={{ fontSize: "clamp(54px,10vw,128px)" }}>{lang === "en" ? <>The<br />founder</> : <>Il<br />founder</>}</p>
        <h1 className="hp">Massimo Rigato</h1>
        <div className="rgrid" style={{ marginTop: 28 }}>
          <div className="idcard">
            <span className="lab">Founder</span>
            <div className="code" style={{ fontSize: "clamp(34px,5vw,54px)" }}>Massimo Rigato</div>
            <div><div className="lab">{t(["Chi è", "Is"])}</div><div className="arch">{t(["Imprenditore digitale · Security strategist · Insegnante di yoga e meditazione · Poeta e autore", "Digital entrepreneur · Security strategist · Yoga and meditation teacher · Poet and author"])}</div></div>
            <div><div className="lab">{t(["Studi", "Studies"])}</div><div className="arch">{t(["Master in Cybersecurity · Insegnante certificato Yoga Alliance", "Master's in Cybersecurity · Yoga Alliance certified teacher"])}</div></div>
            <div><div className="lab">{t(["Lavoro", "Day job"])}</div><div className="arch">Cybersecurity &amp; AI Governance Manager</div></div>
            <div><div className="lab">{t(["Ha fondato", "Builds"])}</div><div className="arch">otherlives · Movimento Controvento</div></div>
          </div>
          {lang === "en" ? (
            <div>
              <P>Massimo Rigato is a digital entrepreneur working where technology, security and human purpose meet. He combines a Master&apos;s degree in Cybersecurity with a path of alternative studies: he is an experienced yoga and meditation teacher certified by Yoga Alliance. He works as a Cybersecurity &amp; AI Governance Manager, shaping how organisations protect their systems and govern artificial intelligence.</P>
              <P>Beyond otherlives, he founded <b>Movimento Controvento</b>, a collective rooted in movement and meditation that uses the poetic act as a form of resistance and as training in direct, unfiltered expression.</P>
              <P>He is the author of two books published by Campanotto Editore.</P>
            </div>
          ) : (
            <div>
              <P>Massimo Rigato è un imprenditore digitale che lavora dove tecnologia, sicurezza e scopo umano si incontrano. Unisce un master in Cybersecurity a un percorso di studi alternativi: è insegnante esperto di yoga e meditazione, certificato Yoga Alliance. Lavora come Cybersecurity &amp; AI Governance Manager, definendo come le organizzazioni proteggono i propri sistemi e governano l&apos;intelligenza artificiale.</P>
              <P>Oltre a otherlives ha fondato <b>Movimento Controvento</b>, un collettivo legato al movimento e alla meditazione che usa l&apos;atto poetico come forma di resistenza e come allenamento all&apos;espressività diretta.</P>
              <P>È autore di due libri pubblicati da Campanotto Editore.</P>
            </div>
          )}
        </div>
      </div></div>
      <section><div className="wrap">
        <p className="lab">{t(["Libri", "Books"])}</p>
        <h2>{t(["Pubblicazioni", "Published work"])}</h2>
        <div className="scroll"><table className="stack"><thead><tr><th>{t(["Titolo", "Title"])}</th><th>{t(["Editore", "Publisher"])}</th></tr></thead><tbody>
          <tr><td className="t" data-l={t(["Titolo", "Title"])}>Parlami di cose altre</td><td data-l={t(["Editore", "Publisher"])}>Campanotto Editore</td></tr>
          <tr><td className="t" data-l={t(["Titolo", "Title"])}>Scritti da bufera e da riparo</td><td data-l={t(["Editore", "Publisher"])}>Campanotto Editore</td></tr>
        </tbody></table></div>
        <div className="row" style={{ marginTop: 24 }}><Link className="btn" href="/#sessione">{t(["Inizia il questionario", "Take the questionnaire"])}</Link></div>
      </div></section>
    </main>
  );
}
