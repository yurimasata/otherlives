import Link from "next/link";
import type { Metadata } from "next";
import { getLang } from "@/lib/lang";
import { ROOTS, tr, type Pair } from "@/lib/questionnaire";

export const metadata: Metadata = { title: "Il metodo · Alternative Life" };

const JOURNEY: [Pair, Pair][] = [
  [["Ti racconti", "Tell your story"], ["Otto brevi passaggi: chi sei, da dove parti, come sei fatto, come funziona la tua mente, cosa ti accende, come essere utile, cosa conta per te e tre futuri possibili. Ogni passaggio nasce da una o più radici o da una ricerca neuroscientifica.", "Eight short steps: who you are, where you start from, how you are made, how your mind works, what lights you up, how you want to be of use, what matters to you and three possible futures. Each step grows from one or more roots or from neuroscience research."]],
  [["Dai il consenso", "Give consent"], ["Leggi l'informativa e autorizzi il trattamento, prima che le tue risposte vengano analizzate.", "You read the privacy notice and authorise processing before your answers are analysed."]],
  [["Rispondi a tre domande solo tue", "Answer three questions written for you"], ["Il metodo legge le tue risposte e ti propone tre domande di approfondimento dove il quadro è ancora incerto o contraddittorio.", "The method reads your answers and asks you three follow-up questions where the picture is still unclear or contradictory."]],
  [["Ricevi il tuo Alternative Life ID", "Get your Alternative Life ID"], ["Gratis ricevi la panoramica: archetipo, il tuo scopo in una frase, le quattro frequenze dell'ikigai e la radice che ti parla oggi. Con il report completo, cosa ti dice ogni radice, come funziona la tua mente, i percorsi in cui le radici si incontrano, i segnali sul futuro e un piano di 90 giorni.", "For free you get the overview: your archetype, your purpose in one sentence, the four ikigai frequencies and the root speaking to you today. The full report adds what each root tells you, how your mind works, the paths where the roots meet, signals about your future and a 90-day plan."]],
];
const NEURO: [Pair, Pair, Pair][] = [
  [["Cronotipo", "Chronotype"], ["Ritmi circadiani e cronobiologia (questionario di Horne e Östberg)", "Circadian rhythms and chronobiology (Horne and Östberg questionnaire)"], ["In quali ore sei più lucido", "When your mind is sharpest"]],
  [["Approccio ed evitamento", "Approach and avoidance"], ["Sistemi BIS e BAS (Gray; Carver e White)", "BIS and BAS systems (Gray; Carver and White)"], ["Cosa ti muove: conquistare o proteggere", "What drives you: reaching or protecting"]],
  [["Esplorare o consolidare", "Explore or exploit"], ["Equilibrio tra esplorazione e sfruttamento, sistema dopaminergico", "The exploration–exploitation balance and the dopamine system"], ["Quanta novità ti serve", "How much novelty you need"]],
  [["Attivazione ottimale", "Optimal arousal"], ["Legge di Yerkes-Dodson", "The Yerkes–Dodson law"], ["Come rendi sotto pressione", "How you perform under pressure"]],
  [["Attenzione", "Attention"], ["Studi su attenzione sostenuta e costo del cambio di compito", "Research on sustained attention and task-switching costs"], ["Se lavori meglio a lungo o a sprint", "Whether you work best in long stretches or sprints"]],
  [["Motivazione intrinseca", "Intrinsic motivation"], ["Teoria dell'autodeterminazione (Deci e Ryan) e circuiti della ricompensa", "Self-determination theory (Deci and Ryan) and reward circuits"], ["Cosa ti dà energia", "What gives you energy"]],
  [["Neuroplasticità", "Neuroplasticity"], ["Plasticità cerebrale e mentalità di crescita (Dweck)", "Brain plasticity and growth mindset (Dweck)"], ["Quanto pensi di poter cambiare", "How much you believe you can change"]],
];
const TOOLS: [Pair, Pair][] = [
  [["Interessi RIASEC di John Holland", "John Holland's RIASEC interests"], ["Sei famiglie di attività che ti attraggono e il tuo codice di tre lettere.", "Six families of activities that attract you and your three-letter code."]],
  [["Big Five", "Big Five"], ["Apertura, coscienziosità, estroversione, gradevolezza e stabilità emotiva.", "Openness, conscientiousness, extraversion, agreeableness and emotional stability."]],
  [["Àncore di carriera di Edgar Schein", "Edgar Schein's career anchors"], ["Le cose a cui non rinunceresti mai nel lavoro.", "The things you would never give up at work."]],
  [["Odyssey Plan, dal metodo Designing Your Life", "Odyssey Plan, from Designing Your Life"], ["Tre versioni alternative dei tuoi prossimi cinque anni.", "Three alternative versions of your next five years."]],
];
const ANALYSIS: [Pair, Pair][] = [
  [["Unisce saggezza e scienza", "It joins wisdom and science"], ["Legge le risposte alla luce di ogni filosofia e delle ricerche sulla mente, e cerca i punti in cui si incontrano.", "It reads your answers in the light of each philosophy and of research on the mind, and looks for where they meet."]],
  [["Propone, non decide", "It suggests, it doesn't decide"], ["I percorsi hanno una compatibilità indicativa. I segnali a 1, 3 e 5 anni sono scenari plausibili, non promesse.", "Paths come with an indicative fit. The 1, 3 and 5-year signals are plausible scenarios, not promises."]],
  [["Usa il minimo", "It uses the minimum"], ["Per l'analisi non servono cognome ed email.", "Your surname and email are not used in the analysis."]],
  [["Non è una diagnosi", "It is not a diagnosis"], ["Alternative Life è uno strumento di riflessione e orientamento: non sostituisce uno psicologo né un orientatore professionista.", "Alternative Life is a tool for reflection and guidance: it does not replace a psychologist or a professional career counsellor."]],
];

export default async function Metodo() {
  const lang = await getLang();
  const t = (p: Pair) => tr(lang, p);
  const head = (cols: Pair[]) => <thead><tr>{cols.map((c, i) => <th key={i}>{t(c)}</th>)}</tr></thead>;
  const rootCols: Pair[] = [["Radice", "Root"], ["Da dove viene", "Where it comes from"], ["Il principio", "The principle"], ["Cosa ti chiede", "What it asks you"]];
  return (
    <main>
      <div className="hero"><div className="wrap">
        <p className="mega" aria-hidden="true" style={{ fontSize: "clamp(54px,10vw,128px)" }}>{t(["Il metodo", "The method"])}</p>
        <h1 className="hp">{t(["Il metodo Alternative Life", "The Alternative Life method"])}</h1>
        <p className="lead" style={{ marginTop: 22 }}>{t(["Per secoli, culture lontanissime si sono fatte la stessa domanda: per cosa vale la pena vivere? Il metodo Alternative Life intreccia le loro risposte con ciò che oggi le neuroscienze sanno di motivazione, energia e attenzione. Le filosofie sono radici che illuminano il tuo scopo: chi sei, cosa ti accende, cosa dipende da te, come essere utile, cosa ti basta. Le neuroscienze mostrano come funziona la tua mente: i tuoi ritmi, cosa ti muove, come rendi al meglio. L'analisi mette le due prospettive a confronto con le tue predisposizioni.", "For centuries, cultures far apart have asked the same question: what is worth living for? The Alternative Life method weaves their answers together with what neuroscience now knows about motivation, energy and attention. The philosophies are roots that light up your purpose: who you are, what lights you up, what depends on you, how you can be of use, what is enough. Neuroscience shows how your mind works: your rhythms, what drives you, how you perform at your best. The analysis sets both perspectives against your own predispositions."])}</p>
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
      <section><div className="wrap"><p className="lab">{t(["Le neuroscienze", "Neuroscience"])}</p><h2>{t(["Saggezza antica, scienza della mente", "Ancient wisdom, the science of the mind"])}</h2>
        <p style={{ maxWidth: "44em", color: "var(--txt)" }}>{t(["Le radici dicono dove guardare, le neuroscienze aiutano a capire come funzioni. Un passaggio del questionario esplora energia, motivazione e attenzione, e l'analisi ne tiene conto per proporti percorsi e un piano adatti ai tuoi ritmi.", "The roots show where to look; neuroscience helps explain how you work. One step of the questionnaire explores energy, motivation and attention, and the analysis uses it to suggest paths and a plan that suit your rhythms."])}</p>
        <div className="scroll"><table className="stack">{head([["Ambito", "Area"], ["Ricerca di riferimento", "Research it draws on"], ["Cosa ti chiede", "What it asks you"]])}<tbody>
          {NEURO.map(([a, b, c], i) => <tr key={i}><td className="t" data-l={t(["Ambito", "Area"])}>{t(a)}</td><td data-l={t(["Ricerca di riferimento", "Research it draws on"])}>{t(b)}</td><td data-l={t(["Cosa ti chiede", "What it asks you"])}>{t(c)}</td></tr>)}
        </tbody></table></div>
        <p className="note" style={{ marginTop: 14 }}>{t(["Domande brevi ispirate alla ricerca, non test clinici né misure del cervello.", "Short questions inspired by research, not clinical tests or brain measurements."])}</p></div></section>
      <section><div className="wrap"><p className="lab">{t(["Gli strumenti moderni", "Modern tools"])}</p><h2>{t(["Antico, ma misurabile", "Ancient, yet measurable"])}</h2>
        <p style={{ maxWidth: "44em", color: "var(--txt)" }}>{t(["Accanto alle radici, alcune domande si ispirano a strumenti dell'orientamento contemporaneo, così il report unisce saggezza e misura.", "Alongside the roots, some questions draw on tools from contemporary career guidance, so the report combines wisdom and measurement."])}</p>
        <div className="scroll"><table className="stack">{head([["Strumento", "Tool"], ["Cosa misura", "What it measures"]])}<tbody>
          {TOOLS.map(([a, b], i) => <tr key={i}><td className="t" data-l={t(["Strumento", "Tool"])}>{t(a)}</td><td data-l={t(["Cosa misura", "What it measures"])}>{t(b)}</td></tr>)}
        </tbody></table></div>
        <p className="note" style={{ marginTop: 14 }}>{t(["Le domande sono versioni brevi ispirate a questi strumenti, non i test ufficiali.", "The questions are short versions inspired by these tools, not the official tests."])}</p></div></section>
      <section><div className="wrap"><p className="lab">{t(["L'analisi", "The analysis"])}</p><h2>{t(["Cosa fa e cosa non fa", "What it does and doesn't do"])}</h2>
        <div className="diff">{ANALYSIS.map(([a, b], i) => <div key={i}><b>{t(a)}</b>{t(b)}</div>)}</div></div></section>
    </main>
  );
}
