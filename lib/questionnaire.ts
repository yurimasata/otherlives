// Dati del questionario, condivisi tra client e server.
// Le opzioni sono salvate per indice e mostrate nella lingua scelta.

export type Lang = "it" | "en";
export type Pair = readonly [it: string, en: string];

export const tr = (lang: Lang, p: Pair) => (lang === "en" ? p[1] : p[0]);

export const ROOTS: ReadonlyArray<{
  it: readonly [string, string, string, string];
  en: readonly [string, string, string, string];
}> = [
  { it: ["Ikigai", "Tradizione giapponese", "La ragione per cui ti alzi la mattina, dove si incontrano ciò che ami, ciò che sai fare, ciò che serve al mondo e ciò che ti sostiene.", "Cosa ti accende e cosa sai fare"], en: ["Ikigai", "Japanese tradition", "The reason you get up in the morning, where what you love, what you are good at, what the world needs and what sustains you meet.", "What lights you up and what you are good at"] },
  { it: ["Conosci te stesso", "Grecia antica, tempio di Delfi e Socrate", "Nessuna direzione è possibile senza sapere chi si è davvero.", "Come sei fatto"], en: ["Know thyself", "Ancient Greece, the temple at Delphi and Socrates", "No direction is possible without knowing who you really are.", "How you are made"] },
  { it: ["Aretè ed eudaimonia", "Aristotele, IV secolo a.C.", "La felicità piena nasce dall'esprimere la propria eccellenza.", "I tuoi punti di forza"], en: ["Arete and eudaimonia", "Aristotle, 4th century BC", "Full happiness comes from expressing your own excellence.", "Your strengths"] },
  { it: ["Wu wei", "Taoismo, Tao Te Ching", "Agire senza forzare, seguendo la propria natura: quando il fare scorre da sé.", "Quando perdi il senso del tempo"], en: ["Wu wei", "Taoism, Tao Te Ching", "Acting without forcing, following your own nature: when doing flows by itself.", "When you lose track of time"] },
  { it: ["Svadharma", "India, Bhagavad Gita", "Meglio seguire il proprio cammino, anche imperfetto, che quello di un altro.", "Cosa vorresti fare davvero"], en: ["Svadharma", "India, Bhagavad Gita", "Better to follow your own path, even imperfectly, than someone else's.", "What you really want to do"] },
  { it: ["Ubuntu", "Africa australe", "Io sono perché noi siamo: lo scopo si compie nella relazione con gli altri.", "A chi vuoi servire"], en: ["Ubuntu", "Southern Africa", "I am because we are: purpose is fulfilled in relation to others.", "Who you want to serve"] },
  { it: ["Retto sostentamento", "Buddhismo, Ottuplice sentiero", "Guadagnarsi da vivere senza nuocere, in un lavoro coerente con i propri valori.", "Cause e valori"], en: ["Right livelihood", "Buddhism, the Noble Eightfold Path", "Earning a living without causing harm, in work consistent with your values.", "Causes and values"] },
  { it: ["Dicotomia del controllo", "Stoicismo, Epitteto e Marco Aurelio", "Distinguere ciò che dipende da noi da ciò che non dipende, e agire solo sul primo.", "Cosa ti frena e quanto dipende da te"], en: ["Dichotomy of control", "Stoicism, Epictetus and Marcus Aurelius", "Telling apart what depends on us from what doesn't, and acting only on the first.", "What holds you back and how much depends on you"] },
  { it: ["Misura epicurea", "Epicuro, III secolo a.C.", "Una vita buona chiede poco: amicizia, tempo, serenità. Sapere cosa basta libera.", "Cosa ti basta davvero"], en: ["Epicurean measure", "Epicurus, 3rd century BC", "A good life asks for little: friendship, time, serenity. Knowing what is enough sets you free.", "What is truly enough for you"] },
];

export const OPTIONS = {
  situazione: [["Studente", "Student"], ["Dipendente", "Employee"], ["Libero professionista", "Freelancer"], ["Imprenditore", "Entrepreneur"], ["In cerca di lavoro", "Looking for work"], ["In transizione / pausa", "In transition / on a break"], ["Pensionato", "Retired"]],
  studio: [["Licenza media", "Middle school"], ["Diploma", "High school diploma"], ["Laurea triennale", "Bachelor's degree"], ["Laurea magistrale", "Master's degree"], ["Master o dottorato", "Postgraduate or PhD"], ["Altro", "Other"]],
  forze: [["Comunicare", "Communicating"], ["Analizzare", "Analysing"], ["Creare", "Creating"], ["Organizzare", "Organising"], ["Guidare persone", "Leading people"], ["Ascoltare", "Listening"], ["Vendere", "Selling"], ["Risolvere problemi", "Solving problems"], ["Imparare in fretta", "Learning fast"], ["Lavorare con le mani", "Working with my hands"], ["Scrivere", "Writing"], ["Numeri", "Numbers"], ["Empatia", "Empathy"], ["Visione", "Vision"], ["Precisione", "Precision"], ["Tecnologia", "Technology"]],
  att: [["Costruire, riparare, usare strumenti", "Building, fixing, using tools"], ["Lavorare all'aperto o con il corpo", "Working outdoors or with my body"], ["Analizzare dati e fenomeni", "Analysing data and phenomena"], ["Fare ricerca, risolvere problemi complessi", "Researching, solving complex problems"], ["Creare: testi, immagini, musica, design", "Creating: words, images, music, design"], ["Esprimermi senza regole rigide", "Expressing myself without rigid rules"], ["Insegnare, curare, aiutare a crescere", "Teaching, caring, helping people grow"], ["Lavorare in gruppo, a contatto con le persone", "Working in a team, close to people"], ["Convincere, vendere, guidare progetti", "Persuading, selling, leading projects"], ["Prendere decisioni e rischiare", "Making decisions and taking risks"], ["Organizzare informazioni e procedure", "Organising information and procedures"], ["Lavorare con metodo e scadenze chiare", "Working with method and clear deadlines"]],
  cause: [["Ambiente e clima", "Environment and climate"], ["Istruzione", "Education"], ["Salute mentale", "Mental health"], ["Povertà e disuguaglianze", "Poverty and inequality"], ["Innovazione", "Innovation"], ["Comunità locale", "Local community"], ["Diritti e inclusione", "Rights and inclusion"], ["Cultura e arte", "Culture and art"], ["Animali", "Animals"], ["Anziani", "Older people"], ["Giovani", "Young people"], ["Imprenditoria", "Entrepreneurship"], ["Alimentazione", "Food"], ["Tecnologia etica", "Ethical technology"]],
  ancore: [["Diventare un vero esperto", "Becoming a true expert"], ["Guidare persone", "Leading people"], ["Autonomia: decidere come e dove lavorare", "Autonomy: deciding how and where I work"], ["Stabilità e reddito sicuro", "Stability and a secure income"], ["Creare qualcosa di mio", "Creating something of my own"], ["Servire una causa", "Serving a cause"], ["Sfide sempre più difficili", "Ever harder challenges"], ["Tempo per famiglia, salute e vita privata", "Time for family, health and private life"]],
  forma: [["Dipendente in azienda", "Employed in a company"], ["Libero professionista", "Freelance"], ["Imprenditore / startup", "Entrepreneur / startup"], ["Misto", "A mix"], ["Non so ancora", "Not sure yet"]],
  basta: [["Fino a 25.000 €", "Up to €25,000"], ["25–40.000 €", "€25–40,000"], ["40–70.000 €", "€40–70,000"], ["70–120.000 €", "€70–120,000"], ["Oltre 120.000 €", "Over €120,000"]],
  controllo: [["Quasi niente", "Almost nothing"], ["In parte", "Partly"], ["Molto", "A lot"], ["Quasi tutto", "Almost everything"]],
} as const satisfies Record<string, ReadonlyArray<Pair>>;

export type OptionKey = keyof typeof OPTIONS;

/** Famiglia RIASEC di ciascuna attività in OPTIONS.att, nello stesso ordine. */
export const ATT_RIASEC = ["R", "R", "I", "I", "A", "A", "S", "S", "E", "E", "C", "C"] as const;
/** Àncora di carriera di Schein per ciascuna voce di OPTIONS.ancore. */
export const ANCHOR_CODES = ["TF", "GM", "AU", "SE", "EC", "SV", "CH", "LS"] as const;

export const RIASEC: ReadonlyArray<readonly [string, Pair]> = [
  ["R", ["Realistico", "Realistic"]], ["I", ["Investigativo", "Investigative"]], ["A", ["Artistico", "Artistic"]],
  ["S", ["Sociale", "Social"]], ["E", ["Intraprendente", "Enterprising"]], ["C", ["Convenzionale", "Conventional"]],
];
export const BIG5: ReadonlyArray<readonly [string, Pair]> = [
  ["O", ["Apertura", "Openness"]], ["C", ["Coscienziosità", "Conscientiousness"]], ["E", ["Estroversione", "Extraversion"]],
  ["A", ["Gradevolezza", "Agreeableness"]], ["N", ["Stabilità emotiva", "Emotional stability"]],
];
export const BIG5_ITEMS: ReadonlyArray<Pair> = [
  ["Mi piace sperimentare idee e strade nuove", "I enjoy trying out new ideas and paths"],
  ["Porto a termine ciò che inizio, anche quando è noioso", "I finish what I start, even when it gets boring"],
  ["Stare con molte persone mi dà energia", "Being around lots of people gives me energy"],
  ["Metto spesso i bisogni degli altri prima dei miei", "I often put other people's needs before mine"],
  ["Resto calmo e lucido sotto pressione", "I stay calm and clear-headed under pressure"],
];
export const IKIGAI: ReadonlyArray<readonly [key: "passione" | "vocazione" | "missione" | "professione", Pair, string]> = [
  ["passione", ["Ciò che ami", "What you love"], "var(--pink)"],
  ["vocazione", ["Ciò in cui sei bravo", "What you are good at"], "var(--lil)"],
  ["missione", ["Ciò di cui il mondo ha bisogno", "What the world needs"], "var(--mint)"],
  ["professione", ["Ciò per cui puoi essere pagato", "What you can be paid for"], "var(--sun)"],
];

export type FieldType = "text" | "email" | "number" | "textarea" | "select" | "chips" | "likert" | "range";
export interface Field {
  id: string;
  label: Pair;
  type: FieldType;
  required?: boolean;
  hint?: Pair;
  max?: number;
  autoComplete?: string;
  def?: string;
  /** Solo per likert: [id, testo] */
  items?: ReadonlyArray<readonly [string, Pair]>;
  /** Dato di contatto: salvato a parte e mai inviato all'AI (tranne il nome). */
  contact?: boolean;
}
export interface Step { name: Pair; title: Pair; intro: Pair; fields: Field[] }

const upTo = (n: number): Pair => [`Fino a ${n}.`, `Up to ${n}.`];

export const STEPS: Step[] = [
  {
    name: ["Chi sei", "Who you are"], title: ["Iniziamo da te", "Let's start with you"],
    intro: ["Questi dati servono a intestare il report e a ricontattarti se lo desideri. All'intelligenza artificiale arriva solo il nome di battesimo.", "We use these details to put your name on the report and to contact you if you wish. Only your first name reaches the AI."],
    fields: [
      { id: "nome", label: ["Nome", "First name"], type: "text", required: true, autoComplete: "given-name", contact: true },
      { id: "cognome", label: ["Cognome", "Surname"], type: "text", required: true, autoComplete: "family-name", contact: true },
      { id: "email", label: ["Email", "Email"], type: "email", required: true, autoComplete: "email", contact: true },
      { id: "eta", label: ["Età", "Age"], type: "number", required: true, contact: true },
      { id: "citta", label: ["Città", "City"], type: "text", required: true, autoComplete: "address-level2", contact: true },
      { id: "indirizzo", label: ["Indirizzo", "Address"], type: "text", autoComplete: "street-address", hint: ["Facoltativo", "Optional"], contact: true },
    ],
  },
  {
    name: ["Da dove parti", "Where you start"], title: ["Il tuo punto di partenza", "Your starting point"],
    intro: ["Due righe su dove sei oggi e dove vorresti andare.", "A couple of lines on where you are today and where you would like to go."],
    fields: [
      { id: "situazione", label: ["Situazione attuale", "Current situation"], type: "select", required: true },
      { id: "studio", label: ["Titolo di studio", "Education"], type: "select", required: true },
      { id: "ruolo", label: ["Cosa fai o cosa studi", "What you do or study"], type: "text" },
      { id: "vorrei", label: ["Cosa vorresti fare davvero?", "What would you really like to do?"], type: "textarea", required: true, hint: ["Anche se ti sembra irrealizzabile.", "Even if it seems out of reach."] },
    ],
  },
  {
    name: ["Come sei fatto", "How you are made"], title: ["Conosci te stesso", "Know thyself"],
    intro: ["Quanto ti riconosci in ogni frase? 1 per niente, 5 del tutto. Poi scegli i tuoi punti di forza.", "How much does each sentence sound like you? 1 not at all, 5 completely. Then pick your strengths."],
    fields: [
      { id: "bq", label: ["Personalità", "Personality"], type: "likert", items: BIG5_ITEMS.map((q, i) => [`bq${i}`, q] as const) },
      { id: "forze", label: ["I tuoi punti di forza", "Your strengths"], type: "chips", required: true, hint: upTo(4), max: 4 },
    ],
  },
  {
    name: ["Cosa ti accende", "What lights you up"], title: ["Cosa ti accende", "What lights you up"],
    intro: ["Le attività in cui il tempo scorre da sé.", "The activities where time flows by itself."],
    fields: [
      { id: "att", label: ["Come ti piacerebbe passare le giornate?", "How would you like to spend your days?"], type: "chips", required: true, hint: upTo(4), max: 4 },
      { id: "flow", label: ["Quando perdi il senso del tempo, cosa stai facendo?", "When you lose track of time, what are you doing?"], type: "textarea", required: true },
    ],
  },
  {
    name: ["A chi vuoi servire", "Who you want to serve"], title: ["Il tuo contributo", "Your contribution"],
    intro: ["Lo scopo si compie nella relazione con gli altri.", "Purpose is fulfilled in relation to others."],
    fields: [
      { id: "cause", label: ["Cause che ti stanno a cuore", "Causes you care about"], type: "chips", hint: upTo(3), max: 3 },
      { id: "problema", label: ["Chi vorresti aiutare, e a fare cosa?", "Who would you like to help, and with what?"], type: "textarea", required: true },
    ],
  },
  {
    name: ["Cosa conta", "What matters"], title: ["Cosa conta per te", "What matters to you"],
    intro: ["Ciò a cui non rinunceresti, cosa ti frena e cosa ti basta.", "What you would never give up, what holds you back and what is enough."],
    fields: [
      { id: "ancore", label: ["Nel lavoro non rinunceresti mai a…", "At work you would never give up…"], type: "chips", required: true, hint: ["Scegline fino a 3.", "Pick up to 3."], max: 3 },
      { id: "forma", label: ["Come preferisci lavorare?", "How do you prefer to work?"], type: "select", required: true },
      { id: "basta", label: ["Reddito annuo che ti basterebbe per vivere bene", "Yearly income that would be enough to live well"], type: "select" },
      { id: "ostacoli", label: ["Cosa ti frena oggi?", "What holds you back today?"], type: "text" },
      { id: "controllo", label: ["Quanto di questo dipende da te?", "How much of it depends on you?"], type: "select" },
    ],
  },
  {
    name: ["Tre futuri", "Three futures"], title: ["Tre vite, cinque anni", "Three lives, five years"],
    intro: ["Immagina tre versioni dei tuoi prossimi cinque anni. Una riga ciascuna basta.", "Imagine three versions of your next five years. One line each is enough."],
    fields: [
      { id: "vita1", label: ["Se continui così", "If you carry on as you are"], type: "text", required: true },
      { id: "vita2", label: ["Se la tua strada attuale sparisse domani", "If your current path disappeared tomorrow"], type: "text", required: true },
      { id: "vita3", label: ["Se soldi e giudizio degli altri non contassero", "If money and other people's opinions didn't matter"], type: "text", required: true },
      { id: "soddisfazione", label: ["Soddisfazione per la tua vita oggi (0–10)", "Satisfaction with your life today (0–10)"], type: "range", def: "5" },
    ],
  },
];

export const CONSENTS: ReadonlyArray<readonly [id: "c_trat" | "c_psi" | "c_ai" | "c_ric" | "c_mkt", Pair, boolean]> = [
  ["c_trat", ["Acconsento al trattamento dei miei dati personali per generare il report, come descritto nell'informativa.", "I consent to the processing of my personal data to generate the report, as described in the privacy notice."], true],
  ["c_psi", ["Acconsento esplicitamente (art. 9 GDPR) al trattamento delle mie risposte su personalità e benessere psicologico.", "I explicitly consent (Art. 9 GDPR) to the processing of my answers about personality and psychological wellbeing."], true],
  ["c_ai", ["Acconsento all'elaborazione delle mie risposte tramite intelligenza artificiale per produrre il report.", "I consent to my answers being processed by artificial intelligence to produce the report."], true],
  ["c_ric", ["Facoltativo: autorizzo l'uso dei miei dati in forma anonima e aggregata per statistiche e miglioramento del servizio.", "Optional: I allow my data to be used in anonymous, aggregated form for statistics and service improvement."], false],
  ["c_mkt", ["Facoltativo: desidero ricevere comunicazioni su percorsi, corsi e opportunità legate al mio profilo.", "Optional: I would like to receive information about paths, courses and opportunities related to my profile."], false],
];

export const optionLabel = (lang: Lang, key: OptionKey, i: number | undefined | null) => {
  if (i == null) return "";
  const o = OPTIONS[key][i];
  return o ? tr(lang, o) : "";
};
