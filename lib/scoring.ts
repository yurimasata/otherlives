import { ATT_RIASEC, ANCHOR_CODES, BIG5, RIASEC, ROOTS, STEPS, optionLabel, tr, type Lang, type OptionKey } from "./questionnaire";
import type { Answers } from "./validation";

export interface Scores {
  ikigai: { passione: number; vocazione: number; missione: number; professione: number };
  riasec: Record<string, number>;
  codice: string;
  big5: Record<string, number>;
  ancore: string[];
}

const clamp = (x: number) => Math.max(5, Math.min(100, Math.round(x)));
const pct = (v: number) => Math.round(((v - 1) / 4) * 100);

/** Punteggi indicativi calcolati dalle risposte (il modello può correggere quelli ikigai). */
export function computeScores(a: Answers): Scores {
  const att = a.att;
  const formaBonus = [15, 12, 10, 12, 5][a.forma] ?? 5;
  const situazioneBonus = [0, 4, 5].includes(a.situazione) ? 0 : 15;
  const ikigai = {
    passione: clamp(25 + att.length * 8 + a.flow.length * 6 + a.vorrei.length * 5),
    vocazione: clamp(25 + a.forze.length * 10 + (a.ruolo != null ? 10 : 0)),
    missione: clamp(20 + a.cause.length * 10 + a.problema.length * 8),
    professione: clamp(30 + formaBonus + situazioneBonus),
  };
  const riasec = Object.fromEntries(
    RIASEC.map(([k]) => [k, Math.round((ATT_RIASEC.filter((x, i) => x === k && att.includes(i)).length / 2) * 100)]),
  );
  const codice = Object.entries(riasec).sort((x, y) => y[1] - x[1]).filter((e) => e[1] > 0).slice(0, 3).map((e) => e[0]).join("");
  const big5 = Object.fromEntries(BIG5.map(([k], i) => [k, pct(a[`bq${i}` as "bq0"])]));
  return { ikigai, riasec, codice, big5, ancore: a.ancore.map((i) => ANCHOR_CODES[i]) };
}

/**
 * Prepara i dati da inviare al modello: solo il nome di battesimo, mai cognome o email.
 * Le opzioni vengono tradotte in testo nella lingua della sessione.
 */
export function aiPayload(lang: Lang, nome: string, a: Answers, scores: Scores, followups?: { q: string; a: string }[]) {
  const out: Record<string, unknown> = { nome };
  for (const step of STEPS) {
    for (const f of step.fields) {
      if (f.contact || f.type === "likert") continue;
      const v = (a as Record<string, unknown>)[f.id];
      const key = f.opts ?? (f.id as OptionKey);
      if (f.type === "select") out[f.id] = optionLabel(lang, key, v as number | undefined);
      else if (f.type === "chips") out[f.id] = (v as number[]).map((i) => optionLabel(lang, key, i));
      else out[f.id] = v;
    }
  }
  out.codice_interessi_RIASEC = scores.codice;
  out.big_five_0_100 = Object.fromEntries(BIG5.map(([k, n]) => [n[1], scores.big5[k]]));
  if (followups?.length) out.approfondimento = followups.map((f) => ({ domanda: f.q, risposta: f.a }));
  return out;
}

export const rootsFor = (lang: Lang) => ROOTS.map((r) => (lang === "en" ? r.en : r.it));

export const methodText = (lang: Lang) =>
  `Il metodo Alternative Life intreccia nove radici filosofiche: ${rootsFor(lang).map((r) => `${r[0]} (${r[2]})`).join("; ")}. ` +
  "Accanto, strumenti moderni: interessi RIASEC, Big Five, àncore di carriera di Schein, Odyssey Plan. " +
  "E una lente neuroscientifica: cronotipo e ritmi circadiani, sistemi di approccio ed evitamento (Gray; Carver e White), " +
  "equilibrio tra esplorare e consolidare (sistema dopaminergico), attivazione ottimale (Yerkes-Dodson), stile di attenzione, " +
  "motivazione intrinseca (teoria dell'autodeterminazione di Deci e Ryan), neuroplasticità e mentalità di crescita (Dweck).";

export const langName = (lang: Lang) => tr(lang, ["italiano", "English (British spelling, warm and natural)"]);

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
export function makeCode(bytes: Uint8Array) {
  let s = "";
  bytes.slice(0, 8).forEach((b, i) => {
    s += ALPHABET[b % ALPHABET.length];
    if (i === 3) s += "-";
  });
  return `OL-${s}`;
}
