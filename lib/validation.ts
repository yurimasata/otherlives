import { z } from "zod";
import { OPTIONS, type OptionKey } from "./questionnaire";

const text = (max = 1500) => z.string().trim().max(max);
const req = (max = 1500) => text(max).min(1);
const idx = (key: OptionKey) => z.number().int().min(0).max(OPTIONS[key].length - 1);
const multi = (key: OptionKey, max: number, min = 0) => z.array(idx(key)).min(min).max(max).transform((a) => [...new Set(a)]);
const likert = z.number().int().min(1).max(5);

export const contactSchema = z.object({
  nome: req(80),
  cognome: req(80),
  email: z.string().trim().toLowerCase().email().max(200),
  eta: z.coerce.number().int().min(14).max(99),
  citta: req(120),
});

export const answersSchema = z.object({
  situazione: idx("situazione"),
  studio: idx("studio"),
  area_studi: idx("area_studi"),
  paese: idx("paese"),
  ruolo: idx("ruolo").optional(),
  vorrei: multi("vorrei", 2, 1),
  bq0: likert, bq1: likert, bq2: likert, bq3: likert, bq4: likert,
  forze: multi("forze", 4, 1),
  cronotipo: idx("cronotipo"),
  spinta: idx("spinta"),
  esplora: idx("esplora"),
  pressione: idx("pressione"),
  attenzione: idx("attenzione"),
  energia: multi("energia", 2, 1),
  crescita: idx("crescita"),
  att: multi("att", 4, 1),
  flow: multi("flow", 3, 1),
  cause: multi("cause", 3),
  problema: multi("problema", 2, 1),
  ancore: multi("ancore", 3, 1),
  forma: idx("forma"),
  basta: idx("basta").optional(),
  ostacoli: multi("ostacoli", 2),
  controllo: idx("controllo").optional(),
  vita1: idx("vita"),
  vita2: idx("vita"),
  vita3: idx("vita"),
  soddisfazione: z.coerce.number().int().min(0).max(10),
});

export const consentsSchema = z.object({
  c_trat: z.literal(true),
  c_psi: z.literal(true),
  c_ai: z.literal(true),
  c_ric: z.boolean().default(false),
  c_mkt: z.boolean().default(false),
});

export const createSessionSchema = z.object({
  lang: z.enum(["it", "en"]),
  contact: contactSchema,
  answers: answersSchema,
  consents: consentsSchema,
  // campo trappola anti-bot: deve restare vuoto
  website: z.string().max(0).optional(),
});

export const followupAnswersSchema = z.object({
  answers: z.array(z.number().int().min(0).max(9)).min(1).max(3),
});

export type Contact = z.infer<typeof contactSchema>;
export type Answers = z.infer<typeof answersSchema>;
export type Consents = z.infer<typeof consentsSchema>;
