import Link from "next/link";
import type { Metadata } from "next";
import { getLang } from "@/lib/lang";

export const metadata: Metadata = { title: "About us · Alternative Life" };

type Person = { name: string; it: React.ReactNode; en: React.ReactNode };

const PEOPLE: Person[] = [
  {
    name: "Masa Rigato",
    it: (
      <>
        Masa Rigato è un imprenditore digitale e una persona poliedrica, nerd da quando era bambino. Si è laureato in imprenditoria digitale,
        sostenibilità e management e ha conseguito certificazioni in cybersecurity: la tecnologia, per lui, è uno strumento per dare forma a idee
        che servono alle persone. Accanto a questo percorso è insegnante esperto di yoga e meditazione, certificato Yoga Alliance, e ha fondato
        Movimento Controvento, un collettivo che unisce movimento, meditazione e atto poetico come forma di resistenza. La scrittura è l&apos;altra
        sua lingua: i suoi ultimi due libri di poesia sono <i>Parlami di cose altre</i> e <i>Scritti da bufera e da riparo</i>, pubblicati da
        Campanotto Editore. In Alternative Life porta la visione d&apos;insieme e la tecnologia che tiene insieme il progetto.
      </>
    ),
    en: (
      <>
        Masa Rigato is a digital entrepreneur with many sides, and a nerd since childhood. He holds a degree in digital entrepreneurship,
        sustainability and management, along with certifications in cybersecurity: to him, technology is a way to give shape to ideas that are
        useful to people. Alongside this he is an experienced yoga and meditation teacher certified by Yoga Alliance, and he founded Movimento
        Controvento, a collective that brings together movement, meditation and the poetic act as a form of resistance. Writing is his other
        language: his two latest poetry books are <i>Parlami di cose altre</i> and <i>Scritti da bufera e da riparo</i>, published by Campanotto
        Editore. In Alternative Life he brings the overall vision and the technology that holds the project together.
      </>
    ),
  },
  {
    name: "Mari Vanutelli",
    it: (
      <>
        Mari Vanutelli è psicologa e ricercatrice in neuroscienze all&apos;Università di Milano. Studia come la mente e il corpo si influenzano a
        vicenda, e porta in Alternative Life il rigore della ricerca scientifica: è lei a dare fondamento alla parte del metodo che legge come
        funziona la tua mente. È anche insegnante di yoga e meditazione avanzata e di anatomia, e unisce così ciò che la scienza misura a ciò che
        la pratica fa sentire. Dedica parte del suo tempo al volontariato nel sociale, convinta che la conoscenza abbia senso quando torna alle
        persone.
      </>
    ),
    en: (
      <>
        Mari Vanutelli is a psychologist and neuroscience researcher at the University of Milan. She studies how mind and body shape each other,
        and brings the rigour of scientific research to Alternative Life: she grounds the part of the method that reads how your mind works. She is
        also a teacher of advanced yoga, meditation and anatomy, joining what science measures with what practice lets you feel. She gives part of
        her time to social volunteering, convinced that knowledge matters when it goes back to people.
      </>
    ),
  },
  {
    name: "Ichi Fedrigo",
    it: (
      <>
        Ichi Fedrigo ha una laurea in comunicazione e marketing e lavora nel campo della mindfulness e dello yoga come insegnante. Si è
        specializzata nell&apos;organizzazione e nella gestione delle startup: sa trasformare un&apos;idea in un progetto che cammina, con persone,
        processi e tempi chiari. In Alternative Life cura il modo in cui il metodo arriva alle persone, tenendo insieme la cura della comunicazione
        e l&apos;attenzione al benessere di chi lo attraversa.
      </>
    ),
    en: (
      <>
        Ichi Fedrigo holds a degree in communication and marketing and works as a mindfulness and yoga teacher. She specialises in organising and
        managing startups: she knows how to turn an idea into a project that moves, with clear people, processes and timing. In Alternative Life
        she shapes how the method reaches people, combining careful communication with attention to the wellbeing of everyone who goes through it.
      </>
    ),
  },
];

export default async function About() {
  const lang = await getLang();
  const en = lang === "en";
  const lead = { fontSize: 20, maxWidth: "38em" } as const;
  return (
    <main>
      <div className="hero"><div className="wrap">
        <p className="mega" aria-hidden="true" style={{ fontSize: "clamp(54px,10vw,128px)" }}>About us</p>
        <h1 className="hp">About us · Alternative Life</h1>
        <p className="lead" style={{ ...lead, marginTop: 28 }}>
          {en
            ? "Three people, three different paths and one shared idea: science and the humanities, technology and inner practice work best together."
            : "Tre persone, tre percorsi diversi e una stessa idea: la scienza e le discipline umanistiche, la tecnologia e le pratiche interiori funzionano meglio insieme."}
        </p>
        {PEOPLE.map((p) => (
          <div key={p.name}>
            <h2 style={{ marginTop: 36 }}>{p.name}</h2>
            <p className="lead" style={lead}>{en ? p.en : p.it}</p>
          </div>
        ))}
        <div className="row" style={{ marginTop: 24 }}><Link className="btn" href="/#sessione">{en ? "Take the questionnaire" : "Inizia il questionario"}</Link></div>
      </div></div>
    </main>
  );
}
