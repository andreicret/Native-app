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
];
