import { z } from "zod";

// Tipi e schemi dei report. Lo schema JSON va all'API (structured outputs),
// lo schema zod ricontrolla la risposta prima di salvarla.

const score = z.number().transform((n) => Math.max(0, Math.min(100, Math.round(n))));
const str = z.string();

export const lightReportZ = z.object({
  archetipo: z.object({ nome: str, descrizione: str }),
  frase_guida: str,
  sintesi: str,
  ikigai: z.object({ passione: score, vocazione: score, missione: score, professione: score }),
  forze: z.array(str).transform((a) => a.slice(0, 4)),
  anteprima_percorsi: z.array(str).transform((a) => a.slice(0, 3)),
  radice_chiave: z.object({ radice: str, messaggio: str }),
});
export type LightReport = z.infer<typeof lightReportZ>;

export const fullReportZ = z.object({
  archetipo: z.object({ nome: str, descrizione: str }),
  frase_guida: str,
  sintesi: str,
  radici: z.array(z.object({ radice: str, messaggio: str })),
  ikigai: z.object({
    punteggi: z.object({ passione: score, vocazione: score, missione: score, professione: score }),
    cerchi: z.object({ ami: z.array(str), bravo: z.array(str), mondo: z.array(str), pagato: z.array(str) }),
  }),
  interessi_lettura: str,
  personalita_lettura: str,
  valori_lettura: str,
  vite: z.array(z.object({ titolo: str, commento: str, risonanza: score })).transform((a) => a.slice(0, 3)),
  forze: z.array(str),
  rischi: z.array(str),
  percorsi: z
    .array(z.object({ titolo: str, radici: str, perche: str, compatibilita: score, primo_passo: str }))
    .transform((a) => a.slice(0, 3)),
  previsione: z.object({ anno1: str, anno3: str, anno5: str }),
  piano90: z.array(z.object({ periodo: str, azione: str })),
  mente: z.object({ lettura: str, condizioni: z.array(str).transform((a) => a.slice(0, 4)), leva: str }),
  contesto: str,
  formazione: z.array(z.object({ tipo: str, tema: str, perche: str })).transform((a) => a.slice(0, 3)),
  indicatore_futuro: z.object({ potenziale: score, spiegazione: str }),
});
export type FullReport = z.infer<typeof fullReportZ>;

type JSONSchema = Record<string, unknown>;
const S: JSONSchema = { type: "string" };
const I: JSONSchema = { type: "integer" };
const arr = (items: JSONSchema): JSONSchema => ({ type: "array", items });
const obj = (properties: Record<string, JSONSchema>): JSONSchema => ({
  type: "object",
  properties,
  required: Object.keys(properties),
  additionalProperties: false,
});

export const followupJsonSchema = obj({ domande: arr(obj({ domanda: S, opzioni: arr(S) })) });
export type Followup = { q: string; options: string[] };

const ikigaiScores = obj({ passione: I, vocazione: I, missione: I, professione: I });

export const lightJsonSchema = obj({
  archetipo: obj({ nome: S, descrizione: S }),
  frase_guida: S,
  sintesi: S,
  ikigai: ikigaiScores,
  forze: arr(S),
  anteprima_percorsi: arr(S),
  radice_chiave: obj({ radice: S, messaggio: S }),
});

export const fullJsonSchema = obj({
  archetipo: obj({ nome: S, descrizione: S }),
  frase_guida: S,
  sintesi: S,
  radici: arr(obj({ radice: S, messaggio: S })),
  ikigai: obj({ punteggi: ikigaiScores, cerchi: obj({ ami: arr(S), bravo: arr(S), mondo: arr(S), pagato: arr(S) }) }),
  interessi_lettura: S,
  personalita_lettura: S,
  valori_lettura: S,
  vite: arr(obj({ titolo: S, commento: S, risonanza: I })),
  forze: arr(S),
  rischi: arr(S),
  percorsi: arr(obj({ titolo: S, radici: S, perche: S, compatibilita: I, primo_passo: S })),
  previsione: obj({ anno1: S, anno3: S, anno5: S }),
  piano90: arr(obj({ periodo: S, azione: S })),
  mente: obj({ lettura: S, condizioni: arr(S), leva: S }),
  contesto: S,
  formazione: arr(obj({ tipo: S, tema: S, perche: S })),
  indicatore_futuro: obj({ potenziale: I, spiegazione: S }),
});
