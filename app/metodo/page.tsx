import Link from "next/link";
import type { Metadata } from "next";
import { getLang } from "@/lib/lang";
import { ROOTS, tr, type Pair } from "@/lib/questionnaire";

export const metadata: Metadata = { title: "Il metodo · otherlives" };

const JOURNEY: [Pair, Pair][] = [
  [["Ti racconti", "Tell your story"], ["Sette brevi passaggi: chi sei, da dove parti, come sei fatto, cosa ti accende, a chi vuoi servire, cosa conta per te e tre futuri possibili. Ogni passaggio nasce da una o più radici.", "Seven short steps: who you are, where you start from, how you are made, what lights you up, who you want to serve, what matters to you and three possible futures. Each step grows from one or more roots."]],
  [["Dai il consenso", "Give consent"], ["Leggi l'informativa e autorizzi il trattamento, prima che l'AI veda qualsiasi risposta.", "You read the privacy notice and authorise processing before the AI sees any answer."]],
  [["Rispondi a tre domande solo tue", "Answer three questions written for you"], ["L'AI legge le risposte e scrive tre domande di approfondimento dove il quadro è ancora incerto o contraddittorio.", "The AI reads your answers and writes three follow-up questions where the picture is still unclear or contradictory."]],
  [["Ricevi il tuo otherlives ID", "Get your otherlives ID"], ["Gratis ricevi la panoramica: archetipo, il tuo scopo in una frase, le quattro frequenze dell'ikigai e la radice che ti parla oggi. Con il report completo, cosa ti dice ogni radice, i percorsi in cui le radici si incontrano, i segnali sul futuro e un piano di 90 giorni.", "For free you get the overview: your archetype, your purpose in one sentence, the four ikigai frequencies and the root speaking to you today. The full report adds what each root tells you, the paths where the roots meet, signals about your future and a 90-day plan."]],
];
const TOOLS: [Pair, Pair][] = [
  [["Interessi RIASEC di John Holland", "John Holland's RIASEC interests"], ["Sei famiglie di attività che ti attraggono e il tuo codice di tre lettere.", "Six families of activities that attract you and your three-letter code."]],
  [["Big Five", "Big Five"], ["Apertura, coscienziosità, estroversione, gradevolezza e stabilità emotiva.", "Openness, conscientiousness, extraversion, agreeableness and emotional stability."]],
  [["Àncore di carriera di Edgar Schein", "Edgar Schein's career anchors"], ["Le cose a cui non rinunceresti mai nel lavoro.", "The things you would never give up at work."]],
  [["Odyssey Plan, dal metodo Designing Your Life", "Odyssey Plan, from Designing Your Life"], ["Tre versioni alternative dei tuoi prossimi cinque anni.", "Three alternative versions of your next five years."]],
];
const AI: [Pair, Pair][] = [
  [["Fa dialogare le radici", "It makes the roots talk"], ["Legge le risposte alla luce di ogni filosofia e cerca i punti in cui si incontrano.", "It reads your answers in the light of each philosophy and looks for where they meet."]],
  [["Propone, non decide", "It suggests, it doesn't decide"], ["I percorsi hanno una compatibilità indicativa. I segnali a 1, 3 e 5 anni sono scenari plausibili, non promesse.", "Paths come with an indicative fit. The 1, 3 and 5-year signals are plausible scenarios, not promises."]],
  [["Vede il minimo", "It sees the minimum"], ["All'AI non arrivano cognome, indirizzo ed email.", "Your surname, address and email never reach the AI."]],
  [["Non è una diagnosi", "It is not a diagnosis"], ["otherlives è uno strumento di riflessione e orientamento: non sostituisce uno psicologo né un orientatore professionista.", "otherlives is a tool for reflection and guidance: it does not replace a psychologist or a professional career counsellor."]],
];

export default async function Metodo() {
  const lang = await getLang();
  const t = (p: Pair) => tr(lang, p);
  const head = (cols: Pair[]) => <thead><tr>{cols.map((c, i) => <th key={i}>{t(c)}</th>)}</tr></thead>;
  const rootCols: Pair[] = [["Radice", "Root"], ["Da dove viene", "Where it comes from"], ["Il principio", "The principle"], ["Cosa ti chiede", "What it asks you"]];
  return (
    <main>
      <div className="hero"><div className="wrap">
        <p className="mega" aria-hidden="true" style={{ fontSize: "clamp(54px,10vw,128px)" }}>{lang === "en" ? <>The<br />method</> : <>Il<br />metodo</>}</p>
        <h1 className="hp">{t(["Il metodo otherlives", "The otherlives method"])}</h1>
        <p className="lead" style={{ marginTop: 22 }}>{t(["Per secoli, culture lontanissime si sono fatte la stessa domanda: per cosa vale la pena vivere? Il metodo otherlives intreccia le loro risposte. Ogni filosofia è una radice che illumina un aspetto diverso del tuo scopo: chi sei, cosa ti accende, cosa dipende da te, a chi servi, cosa ti basta. Le domande del questionario nascono da queste radici, e l'intelligenza artificiale le fa dialogare tra loro.", "For centuries, cultures far apart have asked the same question: what is worth living for? The otherlives method weaves their answers together. Each philosophy is a root that lights up a different side of your purpose: who you are, what lights you up, what depends on you, who you serve, what is enough. The questions in the questionnaire grow from these roots, and artificial intelligence makes them talk to each other."])}</p>
        <div className="row"><Link className="btn" href="/#sessione">{t(["Inizia il questionario", "Take the questionnaire"])}</Link></div>
      </div></div>
      <section><div className="wrap"><p className="lab">{t(["Le radici", "The roots"])}</p><h2>{t(["Nove saggezze, un solo filo", "Nine wisdoms, one thread"])}</h2>
        <div className="scroll"><table className="stack">{head(rootCols)}<tbody>
          {ROOTS.map((r, i) => { const row = lang === "en" ? r.en : r.it; return <tr key={i}>{row.map((c, j) => <td key={j} className={j === 0 ? "t" : undefined} data-l={t(rootCols[j])}>{c}</td>)}</tr>; })}
        </tbody></table></div></div></section>
      <section><div className="wrap"><p className="lab">{t(["Il tragitto", "The journey"])}</p><h2>{t(["Come si svolge", "How it works"])}</h2>
        <div className="scroll"><table className="stack">{head([["Passaggio", "Step"], ["Cosa succede", "What happens"]])}<tbody>
          {JOURNEY.map(([a, b], i) => <tr key={i}><td className="t" data-l={t(["Passaggio", "Step"])}>{t(a)}</td><td data-l={t(["Cosa succede", "What happens"])}>{t(b)}</td></tr>)}
        </tbody></table></div></div></section>
      <section><div className="wrap"><p className="lab">{t(["Gli strumenti moderni", "Modern tools"])}</p><h2>{t(["Antico, ma misurabile", "Ancient, yet measurable"])}</h2>
        <p style={{ maxWidth: "44em", color: "var(--txt)" }}>{t(["Accanto alle radici, alcune domande si ispirano a strumenti dell'orientamento contemporaneo, così il report unisce saggezza e misura.", "Alongside the roots, some questions draw on tools from contemporary career guidance, so the report combines wisdom and measurement."])}</p>
        <div className="scroll"><table className="stack">{head([["Strumento", "Tool"], ["Cosa misura", "What it measures"]])}<tbody>
          {TOOLS.map(([a, b], i) => <tr key={i}><td className="t" data-l={t(["Strumento", "Tool"])}>{t(a)}</td><td data-l={t(["Cosa misura", "What it measures"])}>{t(b)}</td></tr>)}
        </tbody></table></div>
        <p className="note" style={{ marginTop: 14 }}>{t(["Le domande sono versioni brevi ispirate a questi strumenti, non i test ufficiali.", "The questions are short versions inspired by these tools, not the official tests."])}</p></div></section>
      <section><div className="wrap"><p className="lab">{t(["L'intelligenza artificiale", "Artificial intelligence"])}</p><h2>{t(["Cosa fa e cosa non fa", "What it does and doesn't do"])}</h2>
        <div className="diff">{AI.map(([a, b], i) => <div key={i}><b>{t(a)}</b>{t(b)}</div>)}</div></div></section>
    </main>
  );
}
