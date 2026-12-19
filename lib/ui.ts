import type { Lang, Pair } from "./questionnaire";

// Testi dell'interfaccia in italiano e inglese.
export const UI = {
  navQ: ["Questionario", "Questionnaire"],
  navM: ["Il metodo", "The method"],
  navF: ["Founder", "Founder"],
  footer: ["otherlives · orientamento personale secondo il metodo otherlives", "otherlives · personal guidance following the otherlives method"],
  terms: ["Termini", "Terms"],
  dur: ["Circa 8 minuti · puoi tornare indietro in ogni momento", "About 8 minutes · you can go back at any time"],
  last: ["Il mio ultimo otherlives ID", "My latest otherlives ID"],
  journey: ["Il tuo tragitto", "Your journey"],
  back: ["Indietro", "Back"],
  next: ["Avanti", "Next"],
  generate: ["Genera il mio otherlives ID", "Generate my otherlives ID"],
  choose: ["Scegli…", "Choose…"],
  complete: ["Completa: ", "Please complete: "],
  start: ["Inizia il questionario", "Take the questionnaire"],
  reading: ["L'AI sta leggendo le tue risposte…", "The AI is reading your answers…"],
  weaving: ["Sto intrecciando le tue radici…", "Weaving your roots together…"],
  errGeneric: ["Qualcosa non ha funzionato. Riprova tra poco.", "Something went wrong. Please try again shortly."],
  errRate: ["Hai già creato diverse sessioni nell'ultima ora. Riprova più tardi.", "You have already created several sessions in the last hour. Please try again later."],
  errAi: ["L'intelligenza artificiale è occupata in questo momento. Riprova tra qualche minuto.", "The AI is busy right now. Please try again in a few minutes."],
  retry: ["Riprova", "Try again"],
} satisfies Record<string, Pair>;

export const ui = (lang: Lang, k: keyof typeof UI) => (lang === "en" ? UI[k][1] : UI[k][0]);
