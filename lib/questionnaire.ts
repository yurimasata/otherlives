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
  { it: ["Ubuntu", "Africa australe", "Io sono perché noi siamo: lo scopo si compie nella relazione con gli altri.", "Essere utile"], en: ["Ubuntu", "Southern Africa", "I am because we are: purpose is fulfilled in relation to others.", "Who you want to serve"] },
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
  ruolo: [["Tecnologia e digitale", "Technology and digital"], ["Salute e cura", "Health and care"], ["Istruzione e formazione", "Education and training"], ["Arte, design e cultura", "Art, design and culture"], ["Comunicazione e marketing", "Communication and marketing"], ["Commercio e vendite", "Retail and sales"], ["Finanza e amministrazione", "Finance and administration"], ["Ingegneria e industria", "Engineering and industry"], ["Artigianato e manualità", "Crafts and trades"], ["Turismo e ristorazione", "Tourism and hospitality"], ["Pubblica amministrazione", "Public sector"], ["Sociale e no profit", "Social and non-profit"], ["Scienza e ricerca", "Science and research"], ["Benessere, sport e discipline olistiche", "Wellbeing, sport and holistic practices"], ["Altro", "Other"]],
  vorrei: [["Insegnare e formare", "Teaching and training"], ["Avviare un'attività mia", "Starting my own business"], ["Fare un lavoro creativo", "Doing creative work"], ["Aiutare e prendermi cura delle persone", "Helping and caring for people"], ["Lavorare nella tecnologia", "Working in technology"], ["Lavorare da remoto o viaggiando", "Working remotely or while travelling"], ["Fare ricerca", "Doing research"], ["Lavorare a contatto con la natura", "Working close to nature"], ["Guidare un team o un progetto", "Leading a team or a project"], ["Scrivere e comunicare", "Writing and communicating"], ["Costruire con le mani", "Making things with my hands"], ["Cambiare completamente settore", "Switching to a completely new field"], ["Avere più tempo per me", "Having more time for myself"]],
  flow: [["Creo qualcosa", "Creating something"], ["Imparo cose nuove", "Learning new things"], ["Risolvo un problema difficile", "Solving a hard problem"], ["Parlo e mi confronto con le persone", "Talking things through with people"], ["Spiego o insegno", "Explaining or teaching"], ["Mi muovo, faccio sport", "Moving, doing sport"], ["Organizzo e pianifico", "Organising and planning"], ["Scrivo", "Writing"], ["Progetto o disegno", "Designing or drawing"], ["Ascolto e aiuto qualcuno", "Listening to and helping someone"], ["Medito o pratico una disciplina", "Meditating or practising a discipline"], ["Lavoro con le mani", "Working with my hands"], ["Gioco o elaboro strategie", "Playing games or strategising"], ["Esploro luoghi nuovi", "Exploring new places"]],
  problema: [["Bambini e ragazzi", "Children and teenagers"], ["Studenti", "Students"], ["Giovani adulti", "Young adults"], ["Famiglie", "Families"], ["Anziani", "Older people"], ["Persone in difficoltà", "People going through hard times"], ["Imprese e professionisti", "Businesses and professionals"], ["La mia comunità", "My community"], ["Ambiente e animali", "The environment and animals"], ["Chi vuole cambiare vita", "People who want to change their life"]],
  ostacoli: [["Paura di sbagliare", "Fear of getting it wrong"], ["Soldi", "Money"], ["Tempo", "Time"], ["Non so da dove partire", "Not knowing where to start"], ["Mi mancano competenze", "Missing skills"], ["Impegni familiari", "Family commitments"], ["Il giudizio degli altri", "Other people's judgement"], ["L'età", "My age"], ["Il luogo in cui vivo", "Where I live"], ["Poca motivazione", "Low motivation"], ["Niente in particolare", "Nothing in particular"]],
  vita: [["Stesso lavoro, più responsabilità", "Same job, more responsibility"], ["Stessa strada, con meno stress", "Same path, with less stress"], ["Dipendente in un altro settore", "Employed in a different field"], ["Libera professione", "Freelancing"], ["Un'impresa mia", "My own business"], ["Insegnamento e formazione", "Teaching and training"], ["Un lavoro creativo o artistico", "Creative or artistic work"], ["Al servizio di una causa", "Serving a cause"], ["Tornare a studiare", "Going back to study"], ["Vivere all'estero o in movimento", "Living abroad or on the move"], ["Una vita più lenta, nella natura", "A slower life, close to nature"], ["Ricerca e scienza", "Research and science"], ["Un progetto condiviso con altri", "A project shared with others"], ["Non lo so ancora", "I don't know yet"]],
  cronotipo: [["Mattina presto", "Early morning"], ["Tarda mattinata", "Late morning"], ["Primo pomeriggio", "Early afternoon"], ["Sera", "Evening"], ["Notte fonda", "Late at night"]],
  spinta: [["Raggiungere qualcosa di nuovo", "Reaching for something new"], ["Proteggere ciò che ho costruito", "Protecting what I have built"], ["Entrambe, in equilibrio", "Both, in balance"]],
  esplora: [["Esplorare strade nuove, anche incerte", "Exploring new paths, even uncertain ones"], ["Un po' di novità su basi solide", "Some novelty on solid ground"], ["Approfondire ciò che conosco già", "Going deeper into what I already know"]],
  pressione: [["Mi accende: rendo al massimo", "It fires me up: I perform at my best"], ["Un po' aiuta, troppa mi blocca", "A little helps, too much freezes me"], ["Mi blocca: rendo meglio con calma", "It freezes me: I do better when calm"]],
  attenzione: [["Concentrazione lunga su una cosa sola", "Long focus on a single thing"], ["Sprint brevi e intensi", "Short, intense sprints"], ["Tante cose insieme, passando dall'una all'altra", "Many things at once, switching between them"]],
  energia: [["Decidere io come fare le cose", "Deciding how I do things"], ["Diventare sempre più bravo", "Getting better and better"], ["Sentirmi parte di un gruppo", "Feeling part of a group"], ["Vedere l'impatto concreto di ciò che faccio", "Seeing the real impact of what I do"]],
  crescita: [["Sì, con l'allenamento si cambia molto", "Yes, with practice you can change a lot"], ["In parte", "Partly"], ["Poco: siamo fatti così", "Not much: we are who we are"]],
  area_studi: [["Umanistici (lettere, filosofia, lingue, storia)", "Humanities (literature, philosophy, languages, history)"], ["Scientifici (matematica, fisica, biologia, chimica)", "Sciences (maths, physics, biology, chemistry)"], ["Tecnici (ingegneria, informatica, istituto tecnico)", "Technical (engineering, computing, technical school)"], ["Economici o giuridici", "Economics or law"], ["Artistici o di design", "Art or design"], ["Sanitari, psicologici o sociali", "Health, psychology or social"], ["Un mix di umanistici e tecnici", "A mix of humanities and technical"], ["Nessun ambito specifico", "No specific field"]],
  paese: [["Afghanistan", "Afghanistan"], ["Albania", "Albania"], ["Algeria", "Algeria"], ["Andorra", "Andorra"], ["Angola", "Angola"], ["Antigua e Barbuda", "Antigua & Barbuda"], ["Arabia Saudita", "Saudi Arabia"], ["Argentina", "Argentina"], ["Armenia", "Armenia"], ["Australia", "Australia"], ["Austria", "Austria"], ["Azerbaigian", "Azerbaijan"], ["Bahamas", "Bahamas"], ["Bahrein", "Bahrain"], ["Bangladesh", "Bangladesh"], ["Barbados", "Barbados"], ["Belgio", "Belgium"], ["Belize", "Belize"], ["Benin", "Benin"], ["Bhutan", "Bhutan"], ["Bielorussia", "Belarus"], ["Bolivia", "Bolivia"], ["Bosnia ed Erzegovina", "Bosnia & Herzegovina"], ["Botswana", "Botswana"], ["Brasile", "Brazil"], ["Brunei", "Brunei"], ["Bulgaria", "Bulgaria"], ["Burkina Faso", "Burkina Faso"], ["Burundi", "Burundi"], ["Cambogia", "Cambodia"], ["Camerun", "Cameroon"], ["Canada", "Canada"], ["Capo Verde", "Cape Verde"], ["Cechia", "Czechia"], ["Ciad", "Chad"], ["Cile", "Chile"], ["Cina", "China"], ["Cipro", "Cyprus"], ["Città del Vaticano", "Vatican City"], ["Colombia", "Colombia"], ["Comore", "Comoros"], ["Congo - Kinshasa", "Congo - Kinshasa"], ["Congo-Brazzaville", "Congo - Brazzaville"], ["Corea del Nord", "North Korea"], ["Corea del Sud", "South Korea"], ["Costa d’Avorio", "Côte d’Ivoire"], ["Costa Rica", "Costa Rica"], ["Croazia", "Croatia"], ["Cuba", "Cuba"], ["Danimarca", "Denmark"], ["Dominica", "Dominica"], ["Ecuador", "Ecuador"], ["Egitto", "Egypt"], ["El Salvador", "El Salvador"], ["Emirati Arabi Uniti", "United Arab Emirates"], ["Eritrea", "Eritrea"], ["Estonia", "Estonia"], ["Eswatini", "Eswatini"], ["Etiopia", "Ethiopia"], ["Figi", "Fiji"], ["Filippine", "Philippines"], ["Finlandia", "Finland"], ["Francia", "France"], ["Gabon", "Gabon"], ["Gambia", "Gambia"], ["Georgia", "Georgia"], ["Germania", "Germany"], ["Ghana", "Ghana"], ["Giamaica", "Jamaica"], ["Giappone", "Japan"], ["Gibuti", "Djibouti"], ["Giordania", "Jordan"], ["Grecia", "Greece"], ["Grenada", "Grenada"], ["Guatemala", "Guatemala"], ["Guinea", "Guinea"], ["Guinea Equatoriale", "Equatorial Guinea"], ["Guinea-Bissau", "Guinea-Bissau"], ["Guyana", "Guyana"], ["Haiti", "Haiti"], ["Honduras", "Honduras"], ["India", "India"], ["Indonesia", "Indonesia"], ["Iran", "Iran"], ["Iraq", "Iraq"], ["Irlanda", "Ireland"], ["Islanda", "Iceland"], ["Isole Marshall", "Marshall Islands"], ["Isole Salomone", "Solomon Islands"], ["Israele", "Israel"], ["Italia", "Italy"], ["Kazakistan", "Kazakhstan"], ["Kenya", "Kenya"], ["Kirghizistan", "Kyrgyzstan"], ["Kiribati", "Kiribati"], ["Kosovo", "Kosovo"], ["Kuwait", "Kuwait"], ["Laos", "Laos"], ["Lesotho", "Lesotho"], ["Lettonia", "Latvia"], ["Libano", "Lebanon"], ["Liberia", "Liberia"], ["Libia", "Libya"], ["Liechtenstein", "Liechtenstein"], ["Lituania", "Lithuania"], ["Lussemburgo", "Luxembourg"], ["Macedonia del Nord", "North Macedonia"], ["Madagascar", "Madagascar"], ["Malawi", "Malawi"], ["Malaysia", "Malaysia"], ["Maldive", "Maldives"], ["Mali", "Mali"], ["Malta", "Malta"], ["Marocco", "Morocco"], ["Mauritania", "Mauritania"], ["Mauritius", "Mauritius"], ["Messico", "Mexico"], ["Micronesia", "Micronesia"], ["Moldavia", "Moldova"], ["Monaco", "Monaco"], ["Mongolia", "Mongolia"], ["Montenegro", "Montenegro"], ["Mozambico", "Mozambique"], ["Myanmar (Birmania)", "Myanmar (Burma)"], ["Namibia", "Namibia"], ["Nauru", "Nauru"], ["Nepal", "Nepal"], ["Nicaragua", "Nicaragua"], ["Niger", "Niger"], ["Nigeria", "Nigeria"], ["Norvegia", "Norway"], ["Nuova Zelanda", "New Zealand"], ["Oman", "Oman"], ["Paesi Bassi", "Netherlands"], ["Pakistan", "Pakistan"], ["Palau", "Palau"], ["Panama", "Panama"], ["Papua Nuova Guinea", "Papua New Guinea"], ["Paraguay", "Paraguay"], ["Perù", "Peru"], ["Polonia", "Poland"], ["Portogallo", "Portugal"], ["Portorico", "Puerto Rico"], ["Qatar", "Qatar"], ["RAS di Hong Kong", "Hong Kong SAR China"], ["RAS di Macao", "Macao SAR China"], ["Regno Unito", "United Kingdom"], ["Repubblica Centrafricana", "Central African Republic"], ["Repubblica Dominicana", "Dominican Republic"], ["Romania", "Romania"], ["Ruanda", "Rwanda"], ["Russia", "Russia"], ["Saint Kitts e Nevis", "St Kitts & Nevis"], ["Saint Lucia", "St Lucia"], ["Saint Vincent e Grenadine", "St Vincent & the Grenadines"], ["Samoa", "Samoa"], ["San Marino", "San Marino"], ["São Tomé e Príncipe", "São Tomé & Príncipe"], ["Senegal", "Senegal"], ["Serbia", "Serbia"], ["Seychelles", "Seychelles"], ["Sierra Leone", "Sierra Leone"], ["Singapore", "Singapore"], ["Siria", "Syria"], ["Slovacchia", "Slovakia"], ["Slovenia", "Slovenia"], ["Somalia", "Somalia"], ["Spagna", "Spain"], ["Sri Lanka", "Sri Lanka"], ["Stati Uniti", "United States"], ["Sud Sudan", "South Sudan"], ["Sudafrica", "South Africa"], ["Sudan", "Sudan"], ["Suriname", "Suriname"], ["Svezia", "Sweden"], ["Svizzera", "Switzerland"], ["Tagikistan", "Tajikistan"], ["Taiwan", "Taiwan"], ["Tanzania", "Tanzania"], ["Territori Palestinesi", "Palestinian Territories"], ["Thailandia", "Thailand"], ["Timor Est", "Timor-Leste"], ["Togo", "Togo"], ["Tonga", "Tonga"], ["Trinidad e Tobago", "Trinidad & Tobago"], ["Tunisia", "Tunisia"], ["Turchia", "Türkiye"], ["Turkmenistan", "Turkmenistan"], ["Tuvalu", "Tuvalu"], ["Ucraina", "Ukraine"], ["Uganda", "Uganda"], ["Ungheria", "Hungary"], ["Uruguay", "Uruguay"], ["Uzbekistan", "Uzbekistan"], ["Vanuatu", "Vanuatu"], ["Venezuela", "Venezuela"], ["Vietnam", "Vietnam"], ["Yemen", "Yemen"], ["Zambia", "Zambia"], ["Zimbabwe", "Zimbabwe"], ["Altro", "Other"]],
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
  /** Lista di opzioni da usare, se diversa dall'id del campo. */
  opts?: OptionKey;
  /** Dato di contatto: salvato a parte e mai inviato al modello (tranne il nome). */
  contact?: boolean;
}
export interface Step { name: Pair; title: Pair; intro: Pair; fields: Field[] }

const upTo = (n: number): Pair => [`Fino a ${n}.`, `Up to ${n}.`];

export const STEPS: Step[] = [
  {
    name: ["Chi sei", "Who you are"], title: ["Iniziamo da te", "Let's start with you"],
    intro: ["Qualche informazione su di te per cominciare: nome, età, città e paese.", "A few things about you to get started: your name, age, city and country."],
    fields: [
      { id: "nome", label: ["Nome", "First name"], type: "text", required: true, autoComplete: "given-name", contact: true },
      { id: "cognome", label: ["Cognome", "Surname"], type: "text", required: true, autoComplete: "family-name", contact: true },
      { id: "email", label: ["Email", "Email"], type: "email", required: true, autoComplete: "email", contact: true },
      { id: "eta", label: ["Età", "Age"], type: "number", required: true, contact: true },
      { id: "citta", label: ["Città", "City"], type: "text", required: true, autoComplete: "address-level2", contact: true },
      { id: "paese", label: ["Paese in cui vivi", "Country you live in"], type: "select", required: true },
    ],
  },
  {
    name: ["Da dove parti", "Where you start"], title: ["Il tuo punto di partenza", "Your starting point"],
    intro: ["Due righe su dove sei oggi e dove vorresti andare.", "A couple of lines on where you are today and where you would like to go."],
    fields: [
      { id: "situazione", label: ["Situazione attuale", "Current situation"], type: "select", required: true },
      { id: "studio", label: ["Titolo di studio", "Education"], type: "select", required: true },
      { id: "area_studi", label: ["Che tipo di studi hai fatto?", "What kind of studies have you done?"], type: "select", required: true },
      { id: "ruolo", label: ["In che ambito lavori o studi?", "What field do you work or study in?"], type: "select" },
      { id: "vorrei", label: ["Cosa vorresti fare davvero?", "What would you really like to do?"], type: "chips", required: true, hint: ["Fino a 2, anche se ti sembra irrealizzabile.", "Up to 2, even if it seems out of reach."], max: 2 },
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
    name: ["La tua mente", "Your mind"], title: ["Come funziona la tua mente", "How your mind works"],
    intro: ["Domande ispirate alle ricerche delle neuroscienze su energia, motivazione e attenzione. Scegli la risposta più vicina a te.", "Questions inspired by neuroscience research on energy, motivation and attention. Pick the answer closest to you."],
    fields: [
      { id: "cronotipo", label: ["In quali ore sei più lucido?", "When is your mind at its sharpest?"], type: "select", required: true },
      { id: "spinta", label: ["Cosa ti muove di più?", "What drives you most?"], type: "select", required: true },
      { id: "esplora", label: ["Davanti a una scelta preferisci…", "When facing a choice you prefer…"], type: "select", required: true },
      { id: "pressione", label: ["Sotto pressione…", "Under pressure…"], type: "select", required: true },
      { id: "attenzione", label: ["Lavori meglio con…", "You work best with…"], type: "select", required: true },
      { id: "energia", label: ["Cosa ti dà più energia nel lavoro?", "What gives you the most energy at work?"], type: "chips", required: true, hint: upTo(2), max: 2 },
      { id: "crescita", label: ["Pensi che le tue capacità possano crescere con l'allenamento?", "Do you think your abilities can grow with practice?"], type: "select", required: true },
    ],
  },
  {
    name: ["Cosa ti accende", "What lights you up"], title: ["Cosa ti accende", "What lights you up"],
    intro: ["Le attività in cui il tempo scorre da sé.", "The activities where time flows by itself."],
    fields: [
      { id: "att", label: ["Come ti piacerebbe passare le giornate?", "How would you like to spend your days?"], type: "chips", required: true, hint: upTo(4), max: 4 },
      { id: "flow", label: ["Quando perdi il senso del tempo, cosa stai facendo?", "When you lose track of time, what are you doing?"], type: "chips", required: true, hint: upTo(3), max: 3 },
    ],
  },
  {
    name: ["Essere utile", "Being of use"], title: ["Il tuo contributo", "Your contribution"],
    intro: ["Lo scopo si compie nella relazione con gli altri.", "Purpose is fulfilled in relation to others."],
    fields: [
      { id: "cause", label: ["Cause che ti stanno a cuore", "Causes you care about"], type: "chips", hint: upTo(3), max: 3 },
      { id: "problema", label: ["Chi vorresti aiutare?", "Who would you like to help?"], type: "chips", required: true, hint: upTo(2), max: 2 },
    ],
  },
  {
    name: ["Cosa conta", "What matters"], title: ["Cosa conta per te", "What matters to you"],
    intro: ["Ciò a cui non rinunceresti, cosa ti frena e cosa ti basta.", "What you would never give up, what holds you back and what is enough."],
    fields: [
      { id: "ancore", label: ["Nel lavoro non rinunceresti mai a…", "At work you would never give up…"], type: "chips", required: true, hint: ["Scegline fino a 3.", "Pick up to 3."], max: 3 },
      { id: "forma", label: ["Come preferisci lavorare?", "How do you prefer to work?"], type: "select", required: true },
      { id: "basta", label: ["Reddito annuo che ti basterebbe per vivere bene", "Yearly income that would be enough to live well"], type: "select" },
      { id: "ostacoli", label: ["Cosa ti frena oggi?", "What holds you back today?"], type: "chips", hint: upTo(2), max: 2 },
      { id: "controllo", label: ["Quanto di questo dipende da te?", "How much of it depends on you?"], type: "select" },
    ],
  },
  {
    name: ["Tre futuri", "Three futures"], title: ["Tre vite, cinque anni", "Three lives, five years"],
    intro: ["Immagina tre versioni dei tuoi prossimi cinque anni e scegli quella che più le somiglia.", "Imagine three versions of your next five years and pick the closest match for each."],
    fields: [
      { id: "vita1", label: ["Se continui così", "If you carry on as you are"], type: "select", opts: "vita", required: true },
      { id: "vita2", label: ["Se la tua strada attuale sparisse domani", "If your current path disappeared tomorrow"], type: "select", opts: "vita", required: true },
      { id: "vita3", label: ["Se soldi e giudizio degli altri non contassero", "If money and other people's opinions didn't matter"], type: "select", opts: "vita", required: true },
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
