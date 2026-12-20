import type { Lang, Pair } from "./questionnaire";

// Testi dell'interfaccia in italiano e inglese.
export const UI = {
  navQ: ["Questionario", "Questionnaire"],
  navM: ["Il metodo", "The method"],
  navF: ["About us", "About us"],
  footer: ["Alternative Life · orientamento personale secondo il metodo Alternative Life", "Alternative Life · personal guidance following the Alternative Life method"],
  terms: ["Termini", "Terms"],
  dur: ["Circa 8 minuti · puoi tornare indietro in ogni momento", "About 8 minutes · you can go back at any time"],
  last: ["Il mio ultimo Alternative Life ID", "My latest Alternative Life ID"],
  journey: ["Il tuo tragitto", "Your journey"],
  back: ["Indietro", "Back"],
  next: ["Avanti", "Next"],
  generate: ["Genera il mio Alternative Life ID", "Generate my Alternative Life ID"],
  choose: ["Scegli…", "Choose…"],
  complete: ["Completa: ", "Please complete: "],
  start: ["Inizia il questionario", "Take the questionnaire"],
  reading: ["Sto leggendo le tue risposte…", "Reading your answers…"],
  weaving: ["Sto intrecciando le tue radici…", "Weaving your roots together…"],
  errGeneric: ["Qualcosa non ha funzionato. Riprova tra poco.", "Something went wrong. Please try again shortly."],
  errRate: ["Hai già creato diverse sessioni nell'ultima ora. Riprova più tardi.", "You have already created several sessions in the last hour. Please try again later."],
  errAi: ["L'analisi è occupata in questo momento. Riprova tra qualche minuto.", "The analysis is busy right now. Please try again in a few minutes."],
  retry: ["Riprova", "Try again"],
} satisfies Record<string, Pair>;

export const ui = (lang: Lang, k: keyof typeof UI) => (lang === "en" ? UI[k][1] : UI[k][0]);
