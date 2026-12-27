import { buildStories } from "./build";

const furniture = ["finestra", "scrivania", "tavolo", "sedia", "lampada", "porta", "armadio", "scaffale", "libreria", "pianta", "piante", "tappeto", "muro", "parete", "comodino", "letto", "divano", "poltrona", "specchio", "poster", "quadro", "quadri", "televisore", "tv"];

export const itStories = buildStories("it", {
  coffee: {
    lines: [
      ["Il tuo caffè comincia da una pianta.", "La pianta cresce in paesi caldi, come il Brasile e l'Etiopia.", "I suoi frutti sono piccoli e rossi, come ciliegie.", "In ogni frutto ci sono di solito due chicchi."],
      ["All'inizio i chicchi sono verdi.", "Poi vengono tostati e diventano marroni.", "Alla fine i chicchi vengono macinati.", "Ora il caffè è pronto. Goditelo!"],
    ],
    tags: [["la pianta", "un paese caldo", "il frutto", "due chicchi"], ["verde", "tostare", "macinare", "il caffè"]],
    exercises: [
      { type: "choice", skill: "Vocabular", sentence: "In ogni frutto ci sono di solito due ___.", ro: "În fiecare fruct sunt, de obicei, două boabe.", options: ["chicchi", "foglie", "tazze", "alberi", "fiori"], answer: "chicchi", explain: "„Il chicco” este boaba. „Le foglie” sunt frunzele.", context: [0, 3] },
      { type: "choice", skill: "Gramatică", sentence: "I frutti sono rossi, ___ ciliegie.", ro: "Fructele sunt roșii, ca niște cireșe.", options: ["come", "con", "che", "quanto", "di"], answer: "come", explain: "„Come” înseamnă și „ca”, și „cum”.", context: [0, 2] },
      { type: "verb", skill: "Gramatică", sentence: "La pianta ___ in paesi caldi.", verb: "crescere, prezent", ro: "Planta crește în țări calde.", answers: ["cresce"], explain: "La „lui, lei”, verbele în -ere se termină în -e.", context: [0, 1] },
      { type: "order", skill: "Propoziții", tokens: ["All'inizio", "i chicchi", "sono", "verdi"], ro: "La început, boabele sunt verzi.", answers: ["All'inizio i chicchi sono verdi", "I chicchi sono verdi all'inizio", "I chicchi all'inizio sono verdi", "I chicchi sono all'inizio verdi"], explain: "Adjectivul se acordă: i chicchi sono verdi.", context: [1, 0] },
    ],
    turns: [
      ["Benvenuti al programma! Dove cresce il caffè?", "Începe cu „Cresce in…”", "Cresce in paesi caldi, come il Brasile.", ["caldo", "caldi", "tropical*", "tropici", "brasile", "etiopia", "colombia", "vietnam", "africa", "sud america", "sudamerica", "asia"]],
      ["Interessante! Di che colore sono i chicchi all'inizio?", "„All'inizio sono…”", "All'inizio sono verdi.", ["verde", "verdi"]],
      ["E poi cosa succede?", "Ce se face cu boabele? „Poi vengono…”", "Poi vengono tostati e diventano marroni.", ["tosta*", "marrone", "marroni", "macina*", "secca*", "essicca*"]],
      ["Ultima domanda: a te come piace il caffè?", "„Mi piace il caffè…” Dacă nu bei cafea, spune asta.", "Mi piace il caffè con il latte.", ["latte", "zucchero", "nero", "amaro", "forte", "dolce", "caldo", "freddo", "espresso", "cappuccino", "macchiato", "lungo", "ristretto", "non"]],
    ],
    closing: "Grazie! È stato un programma delizioso.",
    slips: [
      { find: /\bmi piace caffe\b/, better: "mi piace il caffè", why: "După „mi piace” se pune articolul." },
      { find: /\bio piace\b/, better: "mi piace", why: "La fel ca în română: îmi place, nu eu place." },
    ],
    words: [{ word: "il chicco", ro: "boaba" }, { word: "crescere", ro: "a crește" }, { word: "tostare", ro: "a prăji (cafea)" }, { word: "all'inizio", ro: "la început" }],
  },
  room: {
    lines: [
      ["La camera è piccola, ma luminosa.", "Il letto è accanto alla finestra.", "Sulla scrivania ci sono una lampada e un libro aperto.", "Il tè nella tazza è ancora caldo."],
      ["Ma nella camera non c'è nessuno.", "La finestra è aperta e fuori piove.", "All'improvviso, qualcosa si muove sotto il letto.", "È un gatto! E ha un calzino in bocca."],
    ],
    tags: [["piccola, ma luminosa", "il letto", "la scrivania", "la tazza"], ["nessuno", "la finestra", "sotto il letto", "il gatto"]],
    exercises: [
      { type: "choice", skill: "Vocabular", sentence: "Il letto è accanto alla ___.", ro: "Patul este lângă fereastră.", options: ["finestra", "festa", "porta", "sedia", "lampada"], answer: "finestra", explain: "„La finestra” este fereastra. „La festa” este petrecerea.", context: [0, 1] },
      { type: "choice", skill: "Gramatică", sentence: "Qualcosa si muove ___ il letto.", ro: "Ceva se mișcă sub pat.", options: ["sotto", "su", "accanto", "fra", "da"], answer: "sotto", explain: "„Sotto” înseamnă sub. „Accanto” ar avea nevoie de „al”.", context: [1, 2] },
      { type: "verb", skill: "Gramatică", sentence: "Fuori ___.", verb: "piovere, prezent", ro: "Afară plouă.", answers: ["piove"], explain: "Ca în română, vremea se spune fără subiect: piove.", context: [1, 1] },
      { type: "order", skill: "Propoziții", tokens: ["Sulla", "scrivania", "c'è", "una lampada"], ro: "Pe birou este o lampă.", answers: ["Sulla scrivania c'è una lampada", "C'è una lampada sulla scrivania"], explain: "„C'è” se folosește la singular, „ci sono” la plural.", context: [0, 2] },
    ],
    turns: [
      ["Ciao! Com'è la tua camera?", "„La mia camera è…” și un adjectiv: piccola, grande…", "La mia camera è piccola, ma luminosa.", ["piccola", "grande", "luminosa", "buia", "bella", "carina", "comoda", "accogliente", "pulita", "ordinata", "disordinata", "tranquilla", "moderna", "calda", "fredda", "bianca", "blu", "verde", "vecchia"]],
      ["Cosa c'è accanto al tuo letto?", "„Accanto al mio letto c'è…”", "Accanto al mio letto c'è una finestra.", furniture],
      ["E cosa hai sulla scrivania?", "„Sulla scrivania ho…”", "Sulla scrivania ho una lampada e un computer.", ["lampada", "computer", "portatile", "laptop", "libro", "libri", "quadern*", "telefono", "cellulare", "penna", "penne", "tazza", "pianta", "piante", "monitor", "schermo", "cuffie", "niente", "foto", "non ho"]],
      ["Cosa ti piace di più nella tua camera?", "„Mi piace…”", "Mi piace la finestra.", ["mi piace", "mi piacciono", "piace", "adoro", "amo", "preferisco", "preferit*"]],
    ],
    closing: "Che bello! Posso dormire lì?",
    slips: [
      { find: /\bcamera e (piccolo|luminoso|bello)\b/, better: "piccola, luminosa, bella", why: "„La camera” este feminin, deci și adjectivul." },
      { find: /\bio piace\b/, better: "mi piace", why: "La fel ca în română: îmi place." },
    ],
    words: [{ word: "accanto a", ro: "lângă" }, { word: "sotto", ro: "sub" }, { word: "c'è / ci sono", ro: "este / sunt (se află)" }, { word: "luminoso", ro: "luminos" }],
  },
  airport: {
    lines: [
      ["L'aereo è atterrato, ma la valigia di Alex non c'è.", "Buongiorno! Posso aiutarla?", "Sì, grazie. Non trovo la mia valigia.", "Mi dispiace. Com'è la valigia?", "È piccola e verde, con le ruote."],
      ["Qual è il numero del volo?", "Vengo da Bucarest, volo due zero quattro.", "L'ho trovata! La sua valigia è ancora a Bucarest.", "Quando arriva?", "Domani mattina. La portiamo in hotel.", "Che sollievo! Ma Alex ha bisogno di uno spazzolino."],
    ],
    exercises: [
      { type: "choice", skill: "Vocabular", sentence: "Qual è il numero del ___?", ro: "Care este numărul zborului?", options: ["volo", "viaggio", "voto", "vino", "treno"], answer: "volo", explain: "„Il volo” este zborul. „Il voto” este nota sau votul.", context: [1, 0] },
      { type: "choice", skill: "Gramatică", sentence: "Vengo ___ Bucarest.", ro: "Vin de la București.", options: ["da", "di", "a", "in", "per"], answer: "da", explain: "Cu „venire” se folosește „da”: vengo da Bucarest.", context: [1, 1] },
      { type: "verb", skill: "Gramatică", sentence: "Non ___ la mia valigia.", verb: "trovare, io", ro: "Nu îmi găsesc valiza.", answers: ["trovo"], explain: "La „io”, verbul se termină în -o.", context: [0, 2] },
      { type: "order", skill: "Propoziții", tokens: ["La sua valigia", "è", "ancora", "a Bucarest"], ro: "Valiza dumneavoastră este încă la București.", answers: ["La sua valigia è ancora a Bucarest"], explain: "„Ancora” stă de obicei după verb.", context: [1, 2] },
    ],
    turns: [
      ["Buongiorno! Posso aiutarla?", "„Non trovo…”", "Sì, non trovo la mia valigia.", ["valigia", "bagaglio", "bagagli", "borsa", "zaino", "trolley"]],
      ["Mi dispiace. Com'è la valigia?", "Spune cât de mare este și ce culoare are: „È… e…”", "È grande e nera.", ["grande", "piccola", "piccolo", "media", "enorme"], ["nera", "nero", "blu", "rossa", "rosso", "verde", "grigia", "grigio", "bianca", "bianco", "marrone", "gialla", "giallo", "rosa", "arancione", "viola"]],
      ["Da dove viene?", "„Vengo da…”", "Vengo da Bucarest.", ["da", "dalla", "bucarest", "romania", "bucuresti", "cluj", "iasi", "timisoara"]],
      ["L'ho trovata! Arriva domani. Dove la mandiamo?", "La hotel sau la o adresă: „Al mio…”", "Al mio hotel, per favore.", ["hotel", "albergo", "indirizzo", "casa", "appartamento", "ostello", "via", "aeroporto"]],
    ],
    closing: "Perfetto. La chiamiamo domani mattina. Buon soggiorno!",
    slips: [
      { find: /\bvengo di\b/, better: "vengo da", why: "Cu „venire” se folosește „da”." },
      { find: /\bmio valigia\b/, better: "la mia valigia", why: "„La valigia” este feminin." },
      { find: /\bnon trovo mia\b/, better: "non trovo la mia…", why: "Posesivul are articol: la mia valigia." },
    ],
    words: [{ word: "la valigia", ro: "valiza" }, { word: "il volo", ro: "zborul" }, { word: "Com'è?", ro: "Cum arată? Cum este?" }, { word: "avere bisogno di", ro: "a avea nevoie de" }],
  },
});
