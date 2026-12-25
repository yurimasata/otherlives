import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { type Followup, followupJsonSchema, fullJsonSchema, fullReportZ, lightJsonSchema, lightReportZ, type FullReport, type LightReport } from "./report";
import { langName, methodText } from "./scoring";
import type { Lang } from "./questionnaire";

// Tutte le chiamate all'AI avvengono solo lato server: la chiave non arriva mai al browser.
// Modello: Claude Opus 5.5. I fallback lato server sono attivi: se il modello rifiuta una
// richiesta per una categoria di sicurezza, l'API la ripete su un modello di riserva.

const MODEL = "claude-opus-5-5";
const client = new Anthropic({ maxRetries: 2, timeout: 280_000 });

export class AiError extends Error {
  constructor(public kind: "refusal" | "truncated" | "invalid" | "rate_limited" | "api", message: string) {
    super(message);
  }
}

async function askJson<T>(
  prompt: string,
  schema: Record<string, unknown>,
  validator: z.ZodType<T>,
  opts: { effort: "low" | "medium" | "high"; maxTokens: number },
): Promise<T> {
  let msg;
  try {
    msg = await client.beta.messages.create({
      model: MODEL,
      max_tokens: opts.maxTokens,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: opts.effort, format: { type: "json_schema", schema } },
      messages: [{ role: "user", content: prompt }],
    });
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) throw new AiError("rate_limited", "Limite di richieste AI raggiunto");
    if (e instanceof Anthropic.APIError) throw new AiError("api", `Errore API ${e.status ?? ""}: ${e.message}`);
    throw e;
  }
  if (msg.stop_reason === "refusal") throw new AiError("refusal", "Il modello ha rifiutato la richiesta");
  if (msg.stop_reason === "max_tokens") throw new AiError("truncated", "Risposta troncata");
  const text = msg.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("");
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new AiError("invalid", "Risposta non in formato JSON");
  }
  const parsed = validator.safeParse(data);
  if (!parsed.success) throw new AiError("invalid", "Risposta non conforme allo schema");
  return parsed.data;
}

const CONTEXT_RULES = `Regole di contesto, sempre valide:
- Paese: ogni consiglio (percorsi, formazione, primo passo, previsioni, piano) deve essere realistico per il paese in cui vive la persona: mercato del lavoro, accesso a istruzione e formazione, diritti e libertà (anche per donne e minoranze), sicurezza, connessione e possibilità di lavoro da remoto, costo e lingua dei corsi. Se il contesto è difficile (per esempio guerra, crisi economica, forti limiti all'istruzione o alla libertà), proponi strade sicure e praticabili lì, o online, senza dare per scontate opportunità che non ci sono. Non nominare mai la politica in modo giudicante.
- Studi: se la persona ha studi umanistici, consiglia masterclass, workshop o corsi brevi per colmare le competenze tecniche e digitali utili al suo scopo; se ha studi molto tecnici o scientifici, consiglia percorsi formativi umanistici (scrittura, filosofia, comunicazione, relazioni, arte) che completino il suo profilo; se ha studi misti o nessun ambito, consiglia ciò che manca rispetto ai percorsi proposti.`;
const preamble = (lang: Lang) => `Sei il motore di analisi di Purposy, un servizio di orientamento personale. ${methodText(lang)}
${CONTEXT_RULES}`;

export async function generateFollowups(lang: Lang, payload: unknown): Promise<Followup[]> {
  const prompt = `${preamble(lang)}
Leggi le risposte e scrivi esattamente 3 domande di approfondimento personali, rivolte alla persona con il "tu" (in inglese "you"), brevi (massimo 20 parole), sui punti più incerti o contraddittori. Ognuna deve nascere da una radice diversa, senza nominarla. Non ripetere domande già fatte. Non chiedere dati sanitari.
Ogni domanda è a risposta chiusa: dai esattamente 4 opzioni brevi (massimo 8 parole ciascuna), diverse tra loro e plausibili per questa persona, che coprano posizioni davvero diverse.
LINGUA DELLE DOMANDE: ${langName(lang)}.
Risposte (JSON): ${JSON.stringify(payload)}`;
  const r = await askJson(prompt, followupJsonSchema, z.object({ domande: z.array(z.object({ domanda: z.string(), opzioni: z.array(z.string()) })) }), { effort: "low", maxTokens: 4000 });
  return r.domande
    .map((d) => ({ q: d.domanda.trim(), options: d.opzioni.map((o) => o.trim()).filter(Boolean).slice(0, 4) }))
    .filter((d) => d.q && d.options.length >= 2)
    .slice(0, 3);
}

export async function generateLightReport(lang: Lang, payload: unknown, ikigaiHint: unknown): Promise<LightReport> {
  const prompt = `${preamble(lang)}
Scrivi la versione gratuita (panoramica) del report Purposy: breve, concreta, calda ma onesta, rivolta alla persona con il "tu". Nessun linguaggio clinico, nessuna diagnosi. Dai peso alle risposte di approfondimento.
- archetipo: nome di 2-4 parole evocative e descrizione di 2 frasi.
- frase_guida: una frase in prima persona che sintetizza lo scopo della persona.
- sintesi: 3 frasi.
- ikigai: punteggi 0-100 (puoi correggere quelli indicativi).
- forze: 3 punti di forza.
- anteprima_percorsi: i titoli (massimo 6 parole) dei 3 percorsi più compatibili, che verranno spiegati nel report completo.
- radice_chiave: la radice che oggi parla di più a questa persona (nome come dato) e un messaggio di 2 frasi.
LINGUA DI TUTTI I TESTI: ${langName(lang)}. Le chiavi JSON restano come nello schema.
Punteggi ikigai indicativi: ${JSON.stringify(ikigaiHint)}.
Dati (JSON): ${JSON.stringify(payload)}`;
  return askJson(prompt, lightJsonSchema, lightReportZ, { effort: "medium", maxTokens: 8000 });
}

export async function generateFullReport(lang: Lang, payload: unknown, ikigaiHint: unknown, light?: LightReport | null): Promise<FullReport> {
  const prompt = `${preamble(lang)}
Analizza le risposte alla luce di ogni radice e mettile in relazione con gli scopi della persona. Produci il report completo: personale, concreto, caldo ma onesto, rivolto alla persona con il "tu". Nessun linguaggio clinico, nessuna diagnosi. Dai peso alle risposte di approfondimento.
- archetipo (nome di 2-4 parole e descrizione di 2 frasi), frase_guida (prima persona), sintesi (4-5 frasi).
- radici: tutte e nove le radici, nell'ordine dato, con il loro nome come dato, ciascuna con 1-2 frasi su cosa dice in concreto a questa persona.
- ikigai: punteggi 0-100 e 3 voci per ciascun cerchio (ami, bravo, mondo, pagato).
- interessi_lettura (2 frasi sul codice RIASEC e gli ambienti adatti), personalita_lettura (3 frasi, tono non clinico), valori_lettura (2 frasi sulle cose a cui non rinuncia).
- vite: commenta le tre vite che la persona ha scelto, nello stesso ordine: titolo breve, 2 frasi, risonanza 0-100.
- forze: 4 punti di forza. rischi: 3 aree di attenzione.
- percorsi: esattamente 3 percorsi realistici per età, situazione e risposte, ordinati per compatibilità (0-100): anche ruoli ibridi, progetti o combinazioni, non solo nomi di mestieri. Per ciascuno: 2-3 radici che lo sostengono, perché (2 frasi), un primo passo concreto.
- previsione a 1, 3 e 5 anni: un'indicazione plausibile se la persona segue il percorso migliore, non una promessa.
- piano90: 3 fasi con etichetta del periodo (es. "Settimane 1-4") e azione concreta.
- mente: leggi le risposte della lente neuroscientifica (cronotipo, spinta, esplora, pressione, attenzione, energia, crescita). lettura: 3 frasi su come funziona la mente della persona, tono non clinico; condizioni: 3 condizioni ideali concrete (orari, ritmo, ambiente); leva: 1 frase sulla leva motivazionale più forte. Usa queste risposte anche per rendere percorsi e piano di 90 giorni compatibili con i ritmi, la motivazione e l'attenzione della persona. Presentale come spunti ispirati alla ricerca, non come misure del cervello né come diagnosi.
- contesto: 1-2 frasi su come il paese in cui vive la persona apre o limita le sue possibilità, e come ne hai tenuto conto.
- formazione: esattamente 3 proposte formative che completino gli studi della persona secondo le regole di contesto. Per ciascuna: tipo (masterclass, workshop, corso breve, percorso online...), tema concreto, perché (1-2 frasi). Devono essere accessibili nel suo paese o online.
- indicatore_futuro: potenziale 0-100 e 2 frasi su quanto la persona è vicina al proprio scopo e cosa la sbloccherebbe.
LINGUA DI TUTTI I TESTI: ${langName(lang)}. Le chiavi JSON restano come nello schema.
Punteggi ikigai indicativi: ${JSON.stringify(ikigaiHint)}.
${light ? `Panoramica già consegnata alla persona (resta coerente, approfondisci; i percorsi in anteprima erano: ${JSON.stringify(light.anteprima_percorsi)}): ${JSON.stringify({ archetipo: light.archetipo, frase_guida: light.frase_guida })}.` : ""}
Dati (JSON): ${JSON.stringify(payload)}`;
  return askJson(prompt, fullJsonSchema, fullReportZ, { effort: "high", maxTokens: 16000 });
}
