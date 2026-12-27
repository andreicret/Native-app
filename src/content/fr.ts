import type { Lesson } from "./types";

export const fr: Lesson[] = [
  {
    id: "fr-cafe", lang: "fr", level: "A1", topic: "Mâncare și băutură", scene: "cafe",
    title: "La cafenea", summary: "Comanzi o cafea, întrebi cât costă și plătești.",
    canDo: "să comanzi la cafenea în franceză",
    parts: [
      {
        title: "Comanda",
        lines: [
          { who: "b", text: "Bonjour ! Vous désirez ?", ro: "Bună ziua! Ce doriți?" },
          { who: "a", text: "Je voudrais un café, s'il vous plaît.", ro: "Aș dori o cafea, vă rog." },
          { who: "b", text: "Sur place ou à emporter ?", ro: "Pentru aici sau la pachet?" },
          { who: "a", text: "Sur place, merci.", ro: "Pentru aici, mulțumesc." },
        ],
        quiz: { question: "Unde va bea clientul cafeaua?", options: ["În cafenea", "Acasă", "La birou"], answer: "În cafenea" },
      },
      {
        title: "Plata",
        lines: [
          { who: "b", text: "Et avec ceci ?", ro: "Și altceva?" },
          { who: "a", text: "Un croissant, s'il vous plaît. C'est combien ?", ro: "Un croissant, vă rog. Cât costă?" },
          { who: "b", text: "Quatre euros cinquante.", ro: "Patru euro și cincizeci." },
          { who: "a", text: "Je peux payer par carte ?", ro: "Pot plăti cu cardul?" },
          { who: "b", text: "Oui, bien sûr. Voici votre ticket.", ro: "Da, desigur. Poftiți bonul." },
        ],
        quiz: { question: "Cât costă comanda?", options: ["4,50 €", "5,40 €", "14 €"], answer: "4,50 €" },
      },
    ],
    exercises: [
      { type: "choice", skill: "Vocabular", sentence: "Sur place ou à ___ ?", ro: "Pentru aici sau la pachet?", options: ["emporter", "payer", "manger", "commander", "parler"], answer: "emporter", explain: "„À emporter” înseamnă la pachet.", context: [0, 2] },
      { type: "choice", skill: "Gramatică", sentence: "Je peux payer ___ carte ?", ro: "Pot plăti cu cardul?", options: ["par", "de", "à", "sur", "pour"], answer: "par", explain: "Se spune „payer par carte”.", context: [1, 3] },
      { type: "verb", skill: "Gramatică", sentence: "Je ___ un café.", verb: "vouloir, forma politicoasă", ro: "Aș dori o cafea.", answers: ["voudrais"], explain: "„Je voudrais” este forma politicoasă. „Je veux” înseamnă „vreau”.", context: [0, 1] },
      { type: "order", skill: "Propoziții", tokens: ["Je", "voudrais", "un café", "et", "un croissant"], ro: "Aș dori o cafea și un croissant.", answers: ["Je voudrais un café et un croissant", "Je voudrais un croissant et un café"], explain: "Subiect, verb, apoi complement.", context: [0, 1] },
    ],
    speaking: {
      partner: "Barista", task: "Comandă o băutură, întreabă cât costă și spune cum plătești.",
      turns: [
        { says: "Bonjour ! Vous désirez ?", ro: "Bună ziua! Ce doriți?", needs: [{ label: "ce vrei să bei", any: ["café", "thé", "chocolat", "jus", "eau", "cappuccino", "espresso", "latte"] }, { label: "o formulă politicoasă", any: ["s'il vous plaît", "je voudrais", "j'aimerais", "je prends", "je vais prendre"] }], hint: "Începe cu „Je voudrais…”", model: "Je voudrais un café, s'il vous plaît.", modelRo: "Aș dori o cafea, vă rog." },
        { says: "Très bien. Sur place ou à emporter ?", ro: "Foarte bine. Pentru aici sau la pachet?", needs: [{ label: "aici sau la pachet", any: ["sur place", "emporter", "ici"] }], hint: "„Sur place” = aici, „à emporter” = la pachet.", model: "À emporter, s'il vous plaît.", modelRo: "La pachet, vă rog." },
        { says: "D'accord. Et avec ceci ?", ro: "În regulă. Și altceva?", needs: [{ label: "întrebarea despre preț", any: ["combien", "prix", "coûte", "addition"] }], hint: "Mai ai de aflat prețul: „C'est…?”", model: "C'est tout, merci. C'est combien ?", modelRo: "Atât, mulțumesc. Cât costă?" },
        { says: "Quatre euros cinquante. Vous payez comment ?", ro: "Patru euro și cincizeci. Cum plătiți?", needs: [{ label: "cum plătești", any: ["carte", "espèces", "liquide", "téléphone", "sans contact"] }], hint: "„Par carte” sau „en espèces”.", model: "Par carte, s'il vous plaît.", modelRo: "Cu cardul, vă rog." },
      ],
      closing: "Merci ! Voici votre ticket. Bonne journée !", closingRo: "Mulțumesc! Poftiți bonul. O zi bună!",
      slips: [{ find: /\bje veux\b/, better: "Je voudrais…", why: "„Je veux” sună direct, ca o cerere fermă." }],
    },
    words: [{ word: "à emporter", ro: "la pachet" }, { word: "sur place", ro: "pentru aici" }, { word: "c'est combien ?", ro: "cât costă?" }, { word: "le ticket", ro: "bonul" }],
  },
  {
    id: "fr-directions", lang: "fr", level: "A2", topic: "Călătorii", scene: "street",
    title: "Întrebi drumul", summary: "Afli cum ajungi la gară și ceri să ți se repete.",
    canDo: "să ceri indicații în franceză",
    parts: [
      {
        title: "Spre gară",
        lines: [
          { who: "a", text: "Excusez-moi, où est la gare, s'il vous plaît ?", ro: "Scuzați-mă, unde este gara, vă rog?" },
          { who: "b", text: "Allez tout droit, puis prenez la deuxième rue à gauche.", ro: "Mergeți drept înainte, apoi luați-o pe a doua stradă la stânga." },
          { who: "a", text: "La deuxième à gauche. C'est loin ?", ro: "A doua la stânga. E departe?" },
          { who: "b", text: "Non, c'est à dix minutes à pied.", ro: "Nu, e la zece minute pe jos." },
        ],
        quiz: { question: "Cât durează până la gară?", options: ["Zece minute pe jos", "Două minute pe jos", "Zece minute cu autobuzul"], answer: "Zece minute pe jos" },
      },
      {
        title: "Mai rar, vă rog",
        lines: [
          { who: "a", text: "Pardon, vous pouvez répéter plus lentement ?", ro: "Scuzați, puteți repeta mai rar?" },
          { who: "b", text: "Bien sûr. Tout droit, puis la deuxième à gauche. La gare est en face du musée.", ro: "Desigur. Drept înainte, apoi a doua la stânga. Gara e vizavi de muzeu." },
          { who: "a", text: "En face du musée, d'accord. Il y a un bus ?", ro: "Vizavi de muzeu, în regulă. Există un autobuz?" },
          { who: "b", text: "Oui, le bus numéro douze. L'arrêt est juste derrière vous.", ro: "Da, autobuzul doisprezece. Stația e chiar în spatele dumneavoastră." },
          { who: "a", text: "Merci beaucoup pour votre aide !", ro: "Mulțumesc mult pentru ajutor!" },
        ],
        quiz: { question: "Unde se află gara?", options: ["Vizavi de muzeu", "În spatele muzeului", "Lângă stația de autobuz"], answer: "Vizavi de muzeu" },
      },
    ],
    exercises: [
      { type: "choice", skill: "Vocabular", sentence: "La gare est en ___ du musée.", ro: "Gara e vizavi de muzeu.", options: ["face", "bas", "haut", "retard", "panne"], answer: "face", explain: "„En face de” înseamnă vizavi de.", context: [1, 1] },
      { type: "choice", skill: "Gramatică", sentence: "C'est à dix minutes ___ pied.", ro: "E la zece minute pe jos.", options: ["à", "en", "de", "par", "sur"], answer: "à", explain: "Se spune „à pied”, dar „en bus” și „en train”.", context: [0, 3] },
      { type: "verb", skill: "Gramatică", sentence: "Vous ___ la deuxième rue à gauche.", verb: "prendre", ro: "O luați pe a doua stradă la stânga.", answers: ["prenez"], explain: "„Prendre” este neregulat: vous prenez.", context: [0, 1] },
      { type: "order", skill: "Propoziții", tokens: ["Vous pouvez", "répéter", "plus", "lentement", "s'il vous plaît"], ro: "Puteți repeta mai rar, vă rog?", answers: ["Vous pouvez répéter plus lentement s'il vous plaît", "S'il vous plaît vous pouvez répéter plus lentement"], explain: "După „pouvez” verbul rămâne la infinitiv.", context: [1, 0] },
    ],
    speaking: {
      partner: "Trecător", task: "Întreabă cum ajungi undeva, confirmă indicațiile și află dacă e departe.",
      turns: [
        { says: "Bonjour ! Vous cherchez quelque chose ?", ro: "Bună ziua! Căutați ceva?", needs: [{ label: "locul pe care îl cauți", any: ["gare", "musée", "hôtel", "aéroport", "centre", "bus", "restaurant", "université", "parc", "plage", "hôpital", "métro"] }, { label: "o întrebare sau „je cherche”", any: ["où", "je cherche", "comment", "aller"] }], hint: "„Je cherche…” sau „Où est…?”", model: "Oui, je cherche la gare, s'il vous plaît.", modelRo: "Da, caut gara, vă rog." },
        { says: "D'accord. Allez tout droit, puis prenez la deuxième rue à gauche.", ro: "În regulă. Mergeți drept înainte, apoi luați-o pe a doua stradă la stânga.", needs: [{ label: "confirmarea indicațiilor sau rugămintea de a repeta", any: ["deuxième", "gauche", "tout droit", "répéter", "pardon", "lentement"] }], hint: "Repetă ce ai auzit sau cere: „Vous pouvez répéter ?”", model: "Tout droit, puis la deuxième à gauche. C'est ça ?", modelRo: "Drept înainte, apoi a doua la stânga. Așa e?" },
        { says: "Oui, tout droit, puis la deuxième à gauche. Vous avez une autre question ?", ro: "Da, drept înainte, apoi a doua la stânga. Mai aveți o întrebare?", needs: [{ label: "întrebarea despre distanță", any: ["loin", "combien", "temps", "minutes", "pied", "distance", "près"] }], hint: "Nu știi încă dacă e departe: „C'est…?”", model: "Oui, c'est loin d'ici ?", modelRo: "Da, e departe de aici?" },
        { says: "C'est à dix minutes à pied.", ro: "E la zece minute pe jos.", needs: [{ label: "o mulțumire", any: ["merci"] }], hint: "Încheie politicos.", model: "Merci beaucoup pour votre aide !", modelRo: "Mulțumesc mult pentru ajutor!" },
      ],
      closing: "Je vous en prie. Bonne journée !", closingRo: "Cu plăcere. O zi bună!",
      slips: [
        { find: /\bje cherche pour\b/, better: "Je cherche la gare", why: "„Chercher” nu are nevoie de prepoziție." },
        { find: /\bdans (la )?(gauche|droite)\b/, better: "à gauche / à droite", why: "Direcția se exprimă cu „à”." },
      ],
    },
    words: [{ word: "tout droit", ro: "drept înainte" }, { word: "en face de", ro: "vizavi de" }, { word: "à pied", ro: "pe jos" }, { word: "plus lentement", ro: "mai rar" }],
  },
  {
    id: "fr-shop", lang: "fr", level: "A2", topic: "Cumpărături", scene: "shop",
    title: "În magazinul de haine", summary: "Cauți o haină, spui mărimea și întrebi prețul.",
    canDo: "să cumperi o haină în franceză",
    parts: [
      {
        title: "Mărimea",
        lines: [
          { who: "b", text: "Bonjour, je peux vous aider ?", ro: "Bună ziua, vă pot ajuta?" },
          { who: "a", text: "Bonjour, je cherche une veste noire.", ro: "Bună ziua, caut o jachetă neagră." },
          { who: "b", text: "Quelle taille faites-vous ?", ro: "Ce mărime purtați?" },
          { who: "a", text: "Je fais du quarante.", ro: "Port patruzeci." },
          { who: "b", text: "Voici une veste en quarante.", ro: "Poftiți o jachetă mărimea patruzeci." },
        ],
        quiz: { question: "Ce caută clientul?", options: ["O jachetă neagră", "O cămașă albă", "O pereche de pantofi"], answer: "O jachetă neagră" },
      },
      {
        title: "Proba",
        lines: [
          { who: "a", text: "Je peux l'essayer ?", ro: "O pot proba?" },
          { who: "b", text: "Bien sûr, la cabine est au fond à droite.", ro: "Desigur, cabina este în capăt, pe dreapta." },
          { who: "a", text: "Elle est un peu trop petite. Vous avez la taille au-dessus ?", ro: "E puțin prea mică. Aveți mărimea următoare?" },
          { who: "b", text: "Oui, la voici.", ro: "Da, poftiți." },
          { who: "a", text: "Parfait, je la prends. Elle coûte combien ?", ro: "Perfect, o iau. Cât costă?" },
        ],
        quiz: { question: "Ce problemă are prima jachetă?", options: ["Este prea mică", "Este prea scumpă", "Este prea lungă"], answer: "Este prea mică" },
      },
    ],
    exercises: [
      { type: "choice", skill: "Vocabular", sentence: "Quelle ___ faites-vous ?", ro: "Ce mărime purtați?", options: ["taille", "couleur", "caisse", "cabine", "veste"], answer: "taille", explain: "„La taille” este mărimea la haine. La pantofi se spune „la pointure”.", context: [0, 2] },
      { type: "choice", skill: "Gramatică", sentence: "Je cherche ___ veste noire.", ro: "Caut o jachetă neagră.", options: ["une", "un", "des", "du", "le"], answer: "une", explain: "„Veste” este feminin, deci „une veste noire”.", context: [0, 1] },
      { type: "verb", skill: "Gramatică", sentence: "Elle ___ combien ?", verb: "coûter", ro: "Cât costă?", answers: ["coûte", "coute"], explain: "La „elle”, verbele în -er se termină în -e.", context: [1, 4] },
      { type: "order", skill: "Propoziții", tokens: ["Elle", "est", "un peu", "trop", "petite"], ro: "E puțin prea mică.", answers: ["Elle est un peu trop petite"], explain: "„Un peu trop” stă înaintea adjectivului.", context: [1, 2] },
    ],
    speaking: {
      partner: "Vânzător", task: "Spune ce cauți și ce mărime porți, apoi întreabă cât costă.",
      turns: [
        { says: "Bonjour, je peux vous aider ?", ro: "Bună ziua, vă pot ajuta?", needs: [{ label: "ce haină cauți", any: ["veste", "pantalon", "chemise", "robe", "pull", "manteau", "jean", "jupe", "chaussures", "t-shirt", "tee-shirt"] }], hint: "„Je cherche une…”", model: "Bonjour, je cherche une veste noire.", modelRo: "Bună ziua, caut o jachetă neagră." },
        { says: "Très bien. Quelle taille faites-vous ?", ro: "Foarte bine. Ce mărime purtați?", needs: [{ label: "mărimea", any: ["taille", "je fais", "small", "medium", "large", "s", "m", "l", "xl", "petit*", "moyen*", "trente*", "quarante*", "34", "36", "38", "40", "42", "44", "46"] }], hint: "„Je fais du…” și numărul.", model: "Je fais du quarante.", modelRo: "Port patruzeci." },
        { says: "Voici. La cabine est au fond à droite. Alors, ça vous va ?", ro: "Poftiți. Cabina este în capăt, pe dreapta. Ei, vă vine bine?", needs: [{ label: "dacă ți se potrivește", any: ["parfait", "oui", "non", "trop", "petit*", "grand*", "va", "bien"] }], hint: "„Oui, c'est parfait” sau „C'est trop petit”.", model: "Oui, c'est parfait. Je la prends.", modelRo: "Da, e perfectă. O iau." },
        { says: "D'accord. Vous désirez autre chose ?", ro: "În regulă. Mai doriți ceva?", needs: [{ label: "întrebarea despre preț", any: ["combien", "prix", "coûte", "coûtent"] }], hint: "Mai ai de aflat prețul: „…combien ?”", model: "Non, merci. Elle coûte combien ?", modelRo: "Nu, mulțumesc. Cât costă?" },
      ],
      closing: "Quarante-cinq euros. Vous pouvez payer à la caisse. Merci !", closingRo: "Patruzeci și cinci de euro. Puteți plăti la casă. Mulțumesc!",
      slips: [
        { find: /\bje veux\b/, better: "Je voudrais…", why: "„Je veux” sună direct, ca o cerere fermă." },
        { find: /\bje cherche pour\b/, better: "Je cherche une veste", why: "„Chercher” nu are nevoie de prepoziție." },
      ],
    },
    words: [{ word: "la taille", ro: "mărimea" }, { word: "la cabine", ro: "cabina de probă" }, { word: "essayer", ro: "a proba" }, { word: "trop petit", ro: "prea mic" }],
  },
];
