import { buildStories } from "./build";

const furniture = ["fenêtre", "bureau", "table", "chaise", "lampe", "porte", "armoire", "étagère*", "plante*", "tapis", "mur", "table de nuit", "lit", "canapé", "fauteuil", "miroir", "poster*", "tableau", "télé*"];

export const frStories = buildStories("fr", {
  coffee: {
    lines: [
      ["Ton café commence par une plante.", "La plante pousse dans des pays chauds, comme le Brésil et l'Éthiopie.", "Ses fruits sont petits et rouges, comme des cerises.", "Dans chaque fruit, il y a en général deux grains."],
      ["Au début, les grains sont verts.", "Ensuite, on les torréfie et ils deviennent bruns.", "À la fin, on moud les grains.", "Maintenant, le café est prêt. Savoure-le !"],
    ],
    tags: [["la plante", "un pays chaud", "le fruit", "deux grains"], ["vert", "torréfier", "moudre", "le café"]],
    exercises: [
      { type: "choice", skill: "Vocabular", sentence: "Dans chaque fruit, il y a en général deux ___.", ro: "În fiecare fruct sunt, de obicei, două boabe.", options: ["grains", "gares", "feuilles", "tasses", "arbres"], answer: "grains", explain: "„Le grain” este boaba. „Les feuilles” sunt frunzele.", context: [0, 3] },
      { type: "choice", skill: "Gramatică", sentence: "Les fruits sont rouges, ___ des cerises.", ro: "Fructele sunt roșii, ca niște cireșe.", options: ["comme", "comment", "que", "combien", "avec"], answer: "comme", explain: "„Comme” compară. „Comment” întreabă cum.", context: [0, 2] },
      { type: "verb", skill: "Gramatică", sentence: "La plante ___ dans des pays chauds.", verb: "pousser, prezent", ro: "Planta crește în țări calde.", answers: ["pousse"], explain: "La „il, elle”, verbele în -er se termină în -e.", context: [0, 1] },
      { type: "order", skill: "Propoziții", tokens: ["Au début", "les grains", "sont", "verts"], ro: "La început, boabele sunt verzi.", answers: ["Au début les grains sont verts", "Les grains sont verts au début", "Les grains sont au début verts", "Les grains au début sont verts"], explain: "Adjectivul se acordă: les grains sont verts.", context: [1, 0] },
    ],
    turns: [
      ["Bienvenue dans l'émission ! Où pousse le café ?", "Începe cu „Il pousse dans…”", "Il pousse dans des pays chauds, comme le Brésil.", ["chaud", "chauds", "tropical", "tropicaux", "tropiques", "brésil", "éthiopie", "colombie", "vietnam", "afrique", "amérique du sud", "asie"]],
      ["Intéressant ! De quelle couleur sont les grains au début ?", "„Au début, ils sont…”", "Au début, ils sont verts.", ["vert", "verts"]],
      ["Et qu'est-ce qui se passe ensuite ?", "Ce se face cu boabele? „Ensuite, on les…”", "Ensuite, on les torréfie et ils deviennent bruns.", ["torréfi*", "brun*", "marron", "moud", "moulus", "grill*", "séch*"]],
      ["Dernière question : tu aimes le café comment ?", "„J'aime le café avec…” Dacă nu bei cafea, spune asta.", "J'aime le café avec du lait.", ["lait", "sucre", "noir", "fort", "sucré", "chaud", "froid", "glacé", "expresso", "espresso", "cappuccino", "crème", "pas"]],
    ],
    closing: "Merci ! C'était une émission délicieuse.",
    slips: [
      { find: /\bavec lait\b/, better: "avec du lait", why: "Pentru o cantitate nedefinită se spune „du lait”." },
      { find: /\bj ?aime cafe\b/, better: "J'aime le café", why: "După „aimer” se pune articolul: le, la, les." },
      { find: /\bdans (le )?bresil\b/, better: "au Brésil", why: "La țările masculine se spune „au”." },
    ],
    words: [{ word: "le grain", ro: "boaba" }, { word: "pousser", ro: "a crește (plante)" }, { word: "torréfier", ro: "a prăji (cafea)" }, { word: "au début", ro: "la început" }],
  },
  room: {
    lines: [
      ["La chambre est petite, mais lumineuse.", "Le lit est à côté de la fenêtre.", "Sur le bureau, il y a une lampe et un livre ouvert.", "Le thé dans la tasse est encore chaud."],
      ["Mais il n'y a personne dans la chambre.", "La fenêtre est ouverte et, dehors, il pleut.", "Soudain, quelque chose bouge sous le lit.", "C'est un chat ! Et il a une chaussette dans la gueule."],
    ],
    tags: [["petite, mais lumineuse", "le lit", "le bureau", "la tasse"], ["personne", "la fenêtre", "sous le lit", "le chat"]],
    exercises: [
      { type: "choice", skill: "Vocabular", sentence: "Le lit est à côté de la ___.", ro: "Patul este lângă fereastră.", options: ["fenêtre", "porte", "chaise", "fête", "lampe"], answer: "fenêtre", explain: "„La fenêtre” este fereastra. „La fête” este petrecerea.", context: [0, 1] },
      { type: "choice", skill: "Gramatică", sentence: "Quelque chose bouge ___ le lit.", ro: "Ceva se mișcă sub pat.", options: ["sous", "sur", "à côté", "entre", "chez"], answer: "sous", explain: "„Sous” înseamnă sub, iar „sur” înseamnă pe. Atenție la sunet.", context: [1, 2] },
      { type: "verb", skill: "Gramatică", sentence: "Dehors, il ___.", verb: "pleuvoir, prezent", ro: "Afară plouă.", answers: ["pleut"], explain: "„Pleuvoir” se folosește doar cu „il”: il pleut.", context: [1, 1] },
      { type: "order", skill: "Propoziții", tokens: ["Sur", "le bureau", "il y a", "une lampe"], ro: "Pe birou este o lampă.", answers: ["Sur le bureau il y a une lampe", "Il y a une lampe sur le bureau"], explain: "„Il y a” înseamnă „este, sunt” și nu își schimbă forma la plural.", context: [0, 2] },
    ],
    turns: [
      ["Salut ! Elle est comment, ta chambre ?", "„Ma chambre est…” și un adjectiv: petite, grande…", "Ma chambre est petite, mais lumineuse.", ["petite", "grande", "lumineuse", "claire", "sombre", "belle", "jolie", "confortable", "propre", "calme", "moderne", "chaude", "froide", "blanche", "bleue", "verte", "vieille", "rangée", "en désordre", "cosy"]],
      ["Qu'est-ce qu'il y a à côté de ton lit ?", "„À côté de mon lit, il y a…”", "À côté de mon lit, il y a une fenêtre.", furniture],
      ["Et sur ton bureau, qu'est-ce que tu as ?", "„Sur mon bureau, j'ai…”", "Sur mon bureau, j'ai une lampe et un ordinateur.", ["lampe", "ordinateur", "ordi", "laptop", "livre*", "cahier*", "téléphone", "portable", "stylo*", "tasse", "plante*", "écran", "papier*", "casque", "rien", "photo*", "pas de bureau"]],
      ["Qu'est-ce que tu préfères dans ta chambre ?", "„J'aime…” sau „Je préfère…”", "J'aime la fenêtre.", ["j'aime", "aime", "adore", "j'adore", "préfère", "préféré*", "plaît"]],
    ],
    closing: "Ça a l'air joli ! Je peux dormir là-bas ?",
    slips: [
      { find: /\bma chambre est (petit|grand|lumineux)\b/, better: "petite, grande, lumineuse", why: "„La chambre” este feminin, deci și adjectivul." },
      { find: /\ba cote mon\b/, better: "à côté de mon lit", why: "„À côté” are nevoie de „de”." },
      { find: /\bj ?aime (fenetre|lit|bureau)\b/, better: "J'aime la fenêtre, le lit…", why: "După „aimer” se pune articolul." },
    ],
    words: [{ word: "à côté de", ro: "lângă" }, { word: "sous", ro: "sub" }, { word: "il y a", ro: "este, sunt (se află)" }, { word: "lumineux / lumineuse", ro: "luminos / luminoasă" }],
  },
  airport: {
    lines: [
      ["L'avion a atterri, mais la valise d'Alex n'est pas là.", "Bonjour ! Je peux vous aider ?", "Oui, s'il vous plaît. Je ne trouve pas ma valise.", "Je suis désolé. Elle est comment ?", "Elle est petite et verte, avec des roulettes."],
      ["Quel est votre numéro de vol ?", "J'arrive de Bucarest, vol deux cent quatre.", "Je l'ai trouvée ! Votre valise est encore à Bucarest.", "Quand est-ce qu'elle arrive ?", "Demain matin. Nous l'apportons à votre hôtel.", "Quel soulagement ! Mais Alex a besoin d'une brosse à dents."],
    ],
    exercises: [
      { type: "choice", skill: "Vocabular", sentence: "Quel est votre numéro de ___ ?", ro: "Care este numărul zborului?", options: ["vol", "voile", "valise", "voyage", "ville"], answer: "vol", explain: "„Le vol” este zborul. „La ville” este orașul.", context: [1, 0] },
      { type: "choice", skill: "Gramatică", sentence: "Je ne trouve ___ ma valise.", ro: "Nu îmi găsesc valiza.", options: ["pas", "non", "rien", "sans", "aucun"], answer: "pas", explain: "Negația are două părți: ne … pas.", context: [0, 2] },
      { type: "verb", skill: "Gramatică", sentence: "La valise ___ demain matin.", verb: "arriver, prezent", ro: "Valiza ajunge mâine dimineață.", answers: ["arrive"], explain: "La „il, elle”, verbele în -er se termină în -e.", context: [1, 3] },
      { type: "order", skill: "Propoziții", tokens: ["Votre valise", "est", "encore", "à Bucarest"], ro: "Valiza dumneavoastră este încă la București.", answers: ["Votre valise est encore à Bucarest"], explain: "„Encore” stă după verb.", context: [1, 2] },
    ],
    turns: [
      ["Bonjour ! Je peux vous aider ?", "„Je ne trouve pas…”", "Oui, je ne trouve pas ma valise.", ["valise", "bagage*", "sac", "sac à dos"]],
      ["Je suis désolé. Elle est comment ?", "Spune cât de mare este și ce culoare are: „Elle est… et…”", "Elle est grande et noire.", ["grand", "grande", "petit", "petite", "moyenne", "énorme"], ["noir*", "bleu*", "rouge", "vert", "verte", "gris*", "blanc", "blanche", "marron", "jaune", "rose", "orange", "violet*"]],
      ["Vous arrivez d'où ?", "„J'arrive de…”", "J'arrive de Bucarest.", ["de", "bucarest", "roumanie", "bucuresti", "cluj", "iasi", "timisoara"]],
      ["Je l'ai trouvée ! Elle arrive demain. On l'envoie où ?", "La hotel sau la o adresă: „À mon…”", "À mon hôtel, s'il vous plaît.", ["hôtel", "adresse", "maison", "chez moi", "appartement", "auberge", "rue", "aéroport"]],
    ],
    closing: "Parfait. Nous vous appelons demain matin. Bon séjour !",
    slips: [
      { find: /\b(elle|valise) est (grand|petit|noir|vert)\b/, better: "grande, petite, noire, verte", why: "„La valise” este feminin." },
      { find: /\bmon valise\b/, better: "ma valise", why: "„La valise” este feminin." },
    ],
    words: [{ word: "la valise", ro: "valiza" }, { word: "le vol", ro: "zborul" }, { word: "Elle est comment ?", ro: "Cum arată?" }, { word: "avoir besoin de", ro: "a avea nevoie de" }],
  },
});
