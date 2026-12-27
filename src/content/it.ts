import type { Lesson } from "./types";

export const it: Lesson[] = [
  {
    id: "it-cafe", lang: "it", level: "A1", topic: "Mâncare și băutură", scene: "cafe",
    title: "La cafenea", summary: "Comanzi o cafea, întrebi cât costă și plătești.",
    canDo: "să comanzi la cafenea în italiană",
    parts: [
      {
        title: "Comanda",
        lines: [
          { who: "b", text: "Buongiorno! Cosa desidera?", ro: "Bună ziua! Ce doriți?" },
          { who: "a", text: "Buongiorno! Vorrei un cappuccino, per favore.", ro: "Bună ziua! Aș dori un cappuccino, vă rog." },
          { who: "b", text: "Certo. Qualcosa da mangiare?", ro: "Desigur. Ceva de mâncare?" },
          { who: "a", text: "Sì, un cornetto, per favore.", ro: "Da, un corn, vă rog." },
        ],
        quiz: { question: "Ce comandă clientul de mâncare?", options: ["Un corn", "Un sandviș", "Nimic"], answer: "Un corn" },
      },
      {
        title: "Plata",
        lines: [
          { who: "b", text: "Al banco o al tavolo?", ro: "La bar sau la masă?" },
          { who: "a", text: "Al banco, grazie. Quant'è?", ro: "La bar, mulțumesc. Cât costă?" },
          { who: "b", text: "Tre euro e cinquanta.", ro: "Trei euro și cincizeci." },
          { who: "a", text: "Posso pagare con la carta?", ro: "Pot plăti cu cardul?" },
          { who: "b", text: "Certo. Ecco lo scontrino.", ro: "Desigur. Poftiți bonul." },
        ],
        quiz: { question: "Cât costă comanda?", options: ["3,50 €", "2,50 €", "13 €"], answer: "3,50 €" },
      },
    ],
    exercises: [
      { type: "choice", skill: "Vocabular", sentence: "Ecco lo ___.", ro: "Poftiți bonul.", options: ["scontrino", "zucchero", "studente", "sconto", "specchio"], answer: "scontrino", explain: "„Lo scontrino” este bonul. „Lo sconto” seamănă, dar înseamnă reducere.", context: [1, 4] },
      { type: "choice", skill: "Gramatică", sentence: "Posso pagare ___ la carta?", ro: "Pot plăti cu cardul?", options: ["con", "di", "a", "per", "da"], answer: "con", explain: "„Con” înseamnă cu.", context: [1, 3] },
      { type: "verb", skill: "Gramatică", sentence: "Io ___ un cappuccino, per favore.", verb: "volere, forma politicoasă", ro: "Aș dori un cappuccino, vă rog.", answers: ["vorrei"], explain: "„Vorrei” este forma politicoasă. „Voglio” înseamnă „vreau”.", context: [0, 1] },
      { type: "order", skill: "Propoziții", tokens: ["Vorrei", "un cappuccino", "e", "un cornetto", "per favore"], ro: "Aș dori un cappuccino și un corn, vă rog.", answers: ["Vorrei un cappuccino e un cornetto per favore", "Vorrei un cornetto e un cappuccino per favore"], explain: "Subiectul „io” lipsește de obicei, pentru că verbul îl arată deja.", context: [0, 1] },
    ],
    speaking: {
      partner: "Barista", task: "Comandă o băutură, întreabă cât costă și spune cum plătești.",
      turns: [
        { says: "Buongiorno! Cosa desidera?", ro: "Bună ziua! Ce doriți?", needs: [{ label: "ce vrei să bei", any: ["caffè", "cappuccino", "espresso", "tè", "latte", "acqua", "succo", "cioccolata", "macchiato"] }, { label: "o formulă politicoasă", any: ["per favore", "vorrei", "prendo", "posso avere", "per piacere"] }], hint: "Începe cu „Vorrei…”", model: "Vorrei un cappuccino, per favore.", modelRo: "Aș dori un cappuccino, vă rog." },
        { says: "Certo. Qualcosa da mangiare?", ro: "Desigur. Ceva de mâncare?", needs: [{ label: "dacă vrei ceva de mâncare", any: ["sì", "no", "cornetto", "brioche", "panino", "torta", "niente", "solo"] }], hint: "„Sì, un…” sau „No, grazie”.", model: "Sì, un cornetto, per favore.", modelRo: "Da, un corn, vă rog." },
        { says: "Va bene. Altro?", ro: "În regulă. Altceva?", needs: [{ label: "întrebarea despre preț", any: ["quant'è", "quanto", "costa", "prezzo", "conto"] }], hint: "Mai ai de aflat prețul: „Quanto…?”", model: "No, grazie. Quant'è?", modelRo: "Nu, mulțumesc. Cât costă?" },
        { says: "Tre euro e cinquanta. Come paga?", ro: "Trei euro și cincizeci. Cum plătiți?", needs: [{ label: "cum plătești", any: ["carta", "contanti", "telefono", "bancomat"] }], hint: "„Con la carta” sau „in contanti”.", model: "Con la carta, per favore.", modelRo: "Cu cardul, vă rog." },
      ],
      closing: "Grazie! Ecco lo scontrino. Buona giornata!", closingRo: "Mulțumesc! Poftiți bonul. O zi bună!",
      slips: [
        { find: /\bvoglio\b/, better: "Vorrei…", why: "„Voglio” sună direct, ca o cerere fermă." },
        { find: /\bcon carta\b/, better: "con la carta", why: "În vorbirea obișnuită se folosește articolul." },
      ],
    },
    words: [{ word: "lo scontrino", ro: "bonul" }, { word: "al banco", ro: "la bar, în picioare" }, { word: "il cornetto", ro: "cornul" }, { word: "quant'è?", ro: "cât costă?" }],
  },
  {
    id: "it-people", lang: "it", level: "A1", topic: "Viața de zi cu zi", scene: "street",
    title: "Faci cunoștință", summary: "Te prezinți, spui de unde ești și ce îți place.",
    canDo: "să faci cunoștință cu cineva în italiană",
    parts: [
      {
        title: "Prezentarea",
        lines: [
          { who: "b", text: "Ciao! Io sono Giulia. Come ti chiami?", ro: "Bună! Eu sunt Giulia. Cum te cheamă?" },
          { who: "a", text: "Ciao Giulia! Mi chiamo Alex. Piacere.", ro: "Bună, Giulia! Mă cheamă Alex. Îmi pare bine." },
          { who: "b", text: "Piacere mio. Di dove sei?", ro: "Plăcerea e a mea. De unde ești?" },
          { who: "a", text: "Vengo dalla Romania.", ro: "Vin din România." },
        ],
        quiz: { question: "De unde vine Alex?", options: ["Din România", "Din Italia", "Din Spania"], answer: "Din România" },
      },
      {
        title: "Timpul liber",
        lines: [
          { who: "b", text: "Cosa fai qui a Bologna?", ro: "Ce faci aici, la Bologna?" },
          { who: "a", text: "Studio informatica all'università. E tu?", ro: "Studiez informatica la universitate. Dar tu?" },
          { who: "b", text: "Io lavoro in una libreria. Cosa ti piace fare nel tempo libero?", ro: "Eu lucrez într-o librărie. Ce îți place să faci în timpul liber?" },
          { who: "a", text: "Mi piace ascoltare la musica e viaggiare.", ro: "Îmi place să ascult muzică și să călătoresc." },
        ],
        quiz: { question: "Unde lucrează Giulia?", options: ["Într-o librărie", "Într-o bibliotecă", "La universitate"], answer: "Într-o librărie" },
      },
    ],
    exercises: [
      { type: "choice", skill: "Vocabular", sentence: "Io lavoro in una ___.", ro: "Eu lucrez într-o librărie.", options: ["libreria", "biblioteca", "farmacia", "banca", "scuola"], answer: "libreria", explain: "„Libreria” este librăria. Biblioteca se numește „biblioteca”.", context: [1, 2] },
      { type: "choice", skill: "Gramatică", sentence: "Vengo ___ Romania.", ro: "Vin din România.", options: ["dalla", "di", "nella", "alla", "per"], answer: "dalla", explain: "„Venire da” + articolul „la” devine „dalla”.", context: [0, 3] },
      { type: "verb", skill: "Gramatică", sentence: "Come ti ___?", verb: "chiamarsi", ro: "Cum te cheamă?", answers: ["chiami"], explain: "La „tu”, verbele în -are se termină în -i.", context: [0, 0] },
      { type: "order", skill: "Propoziții", tokens: ["Mi piace", "ascoltare", "la musica", "e", "viaggiare"], ro: "Îmi place să ascult muzică și să călătoresc.", answers: ["Mi piace ascoltare la musica e viaggiare", "Mi piace viaggiare e ascoltare la musica"], explain: "După „mi piace” verbul rămâne la infinitiv.", context: [1, 3] },
    ],
    speaking: {
      partner: "Giulia", task: "Prezintă-te, spune de unde ești, ce faci aici și ce îți place.",
      turns: [
        { says: "Ciao! Io sono Giulia. Come ti chiami?", ro: "Bună! Eu sunt Giulia. Cum te cheamă?", needs: [{ label: "cum te cheamă", any: ["mi chiamo", "sono", "il mio nome"] }], hint: "„Mi chiamo…” și numele tău.", model: "Ciao! Mi chiamo Alex. Piacere.", modelRo: "Bună! Mă cheamă Alex. Îmi pare bine." },
        { says: "Piacere! Di dove sei?", ro: "Îmi pare bine! De unde ești?", needs: [{ label: "de unde ești", any: ["romania", "moldavia", "dalla", "vengo", "sono di", "rumeno", "rumena", "romeno", "romena"] }], hint: "„Vengo dalla…”", model: "Vengo dalla Romania.", modelRo: "Vin din România." },
        { says: "Che bello! Cosa fai qui?", ro: "Ce frumos! Ce faci aici?", needs: [{ label: "ce faci aici", any: ["studio", "lavoro", "vacanza", "imparo", "visito", "viaggio", "studente", "studentessa"] }], hint: "„Studio…” sau „Lavoro…”", model: "Studio informatica all'università.", modelRo: "Studiez informatica la universitate." },
        { says: "Interessante! E cosa ti piace fare nel tempo libero?", ro: "Interesant! Și ce îți place să faci în timpul liber?", needs: [{ label: "ce îți place să faci", any: ["mi piace", "mi piacciono", "gioco", "leggo", "ascolto", "sport", "musica", "viaggiare", "cucinare", "leggere"] }], hint: "„Mi piace” + verb la infinitiv.", model: "Mi piace ascoltare la musica.", modelRo: "Îmi place să ascult muzică." },
      ],
      closing: "Anche a me! Prendiamo un caffè?", closingRo: "Și mie! Bem o cafea?",
      slips: [
        { find: /\bmio nome e\b/, better: "Mi chiamo…", why: "Pentru prezentare, „mi chiamo” este mai firesc." },
        { find: /\bsono da(lla)? romania\b/, better: "Vengo dalla Romania", why: "Cu „dalla” folosești verbul „venire”." },
        { find: /\bio piace\b/, better: "Mi piace…", why: "„Piacere” se construiește ca „îmi place”." },
      ],
    },
    words: [{ word: "piacere", ro: "îmi pare bine" }, { word: "la libreria", ro: "librăria" }, { word: "il tempo libero", ro: "timpul liber" }, { word: "vengo dalla…", ro: "vin din…" }],
  },
  {
    id: "it-hotel", lang: "it", level: "A2", topic: "Călătorii", scene: "hotel",
    title: "La hotel", summary: "Te cazezi și întrebi de micul dejun și de internet.",
    canDo: "să te cazezi la hotel în italiană",
    parts: [
      {
        title: "Rezervarea",
        lines: [
          { who: "b", text: "Buonasera! Ha una prenotazione?", ro: "Bună seara! Aveți o rezervare?" },
          { who: "a", text: "Sì, ho prenotato una camera doppia per due notti.", ro: "Da, am rezervat o cameră dublă pentru două nopți." },
          { who: "b", text: "Perfetto. Mi dà un documento, per favore?", ro: "Perfect. Îmi dați un act de identitate, vă rog?" },
          { who: "a", text: "Certo, ecco il passaporto.", ro: "Desigur, poftiți pașaportul." },
        ],
        quiz: { question: "Ce cameră este rezervată?", options: ["O cameră dublă", "O cameră single", "Un apartament"], answer: "O cameră dublă" },
      },
      {
        title: "Camera",
        lines: [
          { who: "b", text: "La camera è al terzo piano. Ecco la chiave.", ro: "Camera este la etajul trei. Poftiți cheia." },
          { who: "a", text: "Grazie. A che ora è la colazione?", ro: "Mulțumesc. La ce oră este micul dejun?" },
          { who: "b", text: "Dalle sette alle dieci.", ro: "De la șapte la zece." },
          { who: "a", text: "E la password del Wi-Fi?", ro: "Și parola de Wi-Fi?" },
          { who: "b", text: "La trova in camera. Buon soggiorno!", ro: "O găsiți în cameră. Ședere plăcută!" },
        ],
        quiz: { question: "Unde găsești parola de Wi-Fi?", options: ["În cameră", "La recepție", "Pe cheie"], answer: "În cameră" },
      },
    ],
    exercises: [
      { type: "choice", skill: "Vocabular", sentence: "Ecco la ___.", ro: "Poftiți cheia.", options: ["chiave", "camera", "colazione", "notte", "finestra"], answer: "chiave", explain: "„La chiave” este cheia.", context: [1, 0] },
      { type: "choice", skill: "Gramatică", sentence: "Ho prenotato una camera ___ due notti.", ro: "Am rezervat o cameră pentru două nopți.", options: ["per", "da", "di", "a", "con"], answer: "per", explain: "Durata rezervării se exprimă cu „per”.", context: [0, 1] },
      { type: "verb", skill: "Gramatică", sentence: "Ho ___ una camera doppia.", verb: "prenotare", ro: "Am rezervat o cameră dublă.", answers: ["prenotato"], explain: "După „ho” folosești participiul: -are → -ato.", context: [0, 1] },
      { type: "order", skill: "Propoziții", tokens: ["A che ora", "è", "la", "colazione"], ro: "La ce oră este micul dejun?", answers: ["A che ora è la colazione"], explain: "Întrebarea despre oră începe cu „a che ora”.", context: [1, 1] },
    ],
    speaking: {
      partner: "Recepționer", task: "Spune că ai o rezervare, pentru câte nopți, și întreabă de micul dejun sau de internet.",
      turns: [
        { says: "Buonasera! Come posso aiutarLa?", ro: "Bună seara! Cu ce vă pot ajuta?", needs: [{ label: "că ai o rezervare", any: ["prenotazione", "prenotato", "riservazione"] }], hint: "„Ho una…” sau „Ho prenotato…”", model: "Buonasera, ho prenotato una camera doppia.", modelRo: "Bună seara, am rezervat o cameră dublă." },
        { says: "Certo. Per quante notti?", ro: "Desigur. Pentru câte nopți?", needs: [{ label: "numărul de nopți", any: ["notte", "notti", "una", "due", "tre", "quattro", "cinque", "sei", "settimana", "1", "2", "3", "4", "5", "6", "7"] }], hint: "„Per” și numărul de nopți.", model: "Per due notti.", modelRo: "Pentru două nopți." },
        { says: "Perfetto. Ecco la chiave, la camera è al terzo piano. Ha qualche domanda?", ro: "Perfect. Poftiți cheia, camera este la etajul trei. Aveți întrebări?", needs: [{ label: "întrebarea despre micul dejun sau internet", any: ["colazione", "wi-fi", "wifi", "internet", "password"] }], hint: "„A che ora è…?” sau „Qual è la password…?”", model: "Sì. A che ora è la colazione?", modelRo: "Da. La ce oră este micul dejun?" },
        { says: "La colazione è dalle sette alle dieci, e la password del Wi-Fi è in camera. Serve altro?", ro: "Micul dejun este de la șapte la zece, iar parola de Wi-Fi este în cameră. Mai aveți nevoie de ceva?", needs: [{ label: "un răspuns politicos de încheiere", any: ["no", "grazie", "perfetto", "va bene", "basta"] }], hint: "Spune că este tot și mulțumește.", model: "No, va bene così. Grazie mille!", modelRo: "Nu, e bine așa. Mulțumesc mult!" },
      ],
      closing: "Prego. Buon soggiorno!", closingRo: "Cu plăcere. Ședere plăcută!",
      slips: [
        { find: /\briservazione\b/, better: "una prenotazione", why: "Rezervarea la hotel se numește „prenotazione”." },
        { find: /\ba quale ora\b/, better: "A che ora…?", why: "Pentru oră se întreabă „a che ora”." },
      ],
    },
    words: [{ word: "la prenotazione", ro: "rezervarea" }, { word: "la chiave", ro: "cheia" }, { word: "la colazione", ro: "micul dejun" }, { word: "il piano", ro: "etajul" }],
  },
];
