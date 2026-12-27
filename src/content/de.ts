import type { Lesson } from "./types";

export const de: Lesson[] = [
  {
    id: "de-cafe", lang: "de", level: "A2", topic: "Mâncare și băutură", scene: "cafe",
    title: "La cafenea", summary: "Comanzi o băutură, întrebi cât costă și plătești.",
    canDo: "să comanzi la cafenea în germană",
    parts: [
      {
        title: "Comanda",
        lines: [
          { who: "b", text: "Hallo! Willkommen im Café Central. Was darf ich Ihnen bringen?", ro: "Bună ziua! Bun venit la Café Central. Ce să vă aduc?" },
          { who: "a", text: "Hallo! Ich hätte gern einen großen Cappuccino mit Hafermilch, bitte.", ro: "Bună ziua! Aș dori un cappuccino mare cu lapte de ovăz, vă rog." },
          { who: "b", text: "Gerne. Möchten Sie etwas dazu essen?", ro: "Cu plăcere. Doriți și ceva de mâncare?" },
          { who: "a", text: "Ja, ein Croissant, bitte.", ro: "Da, un croissant, vă rog." },
        ],
        quiz: { question: "Ce comandă clientul de mâncare?", options: ["Un croissant", "O prăjitură", "Nimic"], answer: "Un croissant" },
      },
      {
        title: "Plata",
        lines: [
          { who: "a", text: "Was kostet das zusammen?", ro: "Cât costă în total?" },
          { who: "b", text: "Sieben Euro fünfzig. Zum Hieressen oder zum Mitnehmen?", ro: "Șapte euro și cincizeci. Pentru aici sau la pachet?" },
          { who: "a", text: "Zum Mitnehmen, bitte. Kann ich mit Karte zahlen?", ro: "La pachet, vă rog. Pot plăti cu cardul?" },
          { who: "b", text: "Natürlich. Hier ist Ihre Quittung.", ro: "Desigur. Poftiți bonul." },
        ],
        quiz: { question: "Cum plătește clientul?", options: ["Cu cardul", "Cu numerar", "Cu telefonul"], answer: "Cu cardul" },
      },
    ],
    exercises: [
      { type: "choice", skill: "Vocabular", sentence: "Hier ist Ihre ___.", ro: "Poftiți bonul.", options: ["Quittung", "Karte", "Hafermilch", "Bestellung", "Tasse"], answer: "Quittung", explain: "„Die Quittung” este bonul primit după plată.", context: [1, 3] },
      { type: "choice", skill: "Gramatică", sentence: "Ich hätte gern einen Cappuccino ___ Hafermilch, bitte.", ro: "Aș dori un cappuccino cu lapte de ovăz, vă rog.", options: ["mit", "von", "und", "aus", "für"], answer: "mit", explain: "„Mit” înseamnă cu și cere dativul.", context: [0, 1] },
      { type: "verb", skill: "Gramatică", sentence: "Ich ___ gern einen Kaffee.", verb: "haben, forma politicoasă", ro: "Aș dori o cafea.", answers: ["hätte", "haette"], explain: "„Ich hätte gern” este formula politicoasă. „Hatte”, fără umlaut, este trecutul.", context: [0, 1] },
      { type: "order", skill: "Propoziții", tokens: ["Ich", "hätte gern", "einen Cappuccino", "mit", "Hafermilch"], ro: "Aș dori un cappuccino cu lapte de ovăz.", answers: ["Ich hätte gern einen Cappuccino mit Hafermilch"], explain: "Verbul conjugat stă pe locul al doilea.", context: [0, 1] },
    ],
    speaking: {
      partner: "Barista", task: "Comandă o băutură, întreabă cât costă și spune cum plătești.",
      turns: [
        { says: "Hallo! Willkommen im Café Central. Was darf ich Ihnen bringen?", ro: "Bună ziua! Bun venit la Café Central. Ce să vă aduc?", needs: [{ label: "ce vrei să bei", any: ["kaffee", "cappuccino", "espresso", "tee", "latte", "milchkaffee", "wasser", "saft", "kakao", "schokolade"] }, { label: "o formulă politicoasă", any: ["bitte", "hätte gern*", "möchte", "könnte ich", "kann ich", "ich nehme"] }], hint: "Începe cu „Ich hätte gern…”", model: "Ich hätte gern einen großen Cappuccino, bitte.", modelRo: "Aș dori un cappuccino mare, vă rog." },
        { says: "Gerne! Möchten Sie etwas dazu essen?", ro: "Cu plăcere! Doriți și ceva de mâncare?", needs: [{ label: "dacă vrei ceva de mâncare", any: ["ja", "nein", "croissant", "kuchen", "brötchen", "nur", "danke"] }], hint: "„Ja, …, bitte” sau „Nein, danke”.", model: "Ja, ein Croissant, bitte.", modelRo: "Da, un croissant, vă rog." },
        { says: "Alles klar. Sonst noch etwas?", ro: "În regulă. Mai doriți ceva?", needs: [{ label: "întrebarea despre preț", any: ["was kostet", "wie viel", "wie viele kostet", "wieviel", "kosten", "preis", "was macht das"] }], hint: "Mai ai de aflat prețul: „Was kostet…?”", model: "Nein, danke. Was kostet das?", modelRo: "Nu, mulțumesc. Cât costă?" },
        { says: "Das macht sieben Euro fünfzig. Zahlen Sie bar oder mit Karte?", ro: "Șapte euro și cincizeci. Plătiți cash sau cu cardul?", needs: [{ label: "cum plătești", any: ["karte", "bar", "handy"] }], hint: "„Mit Karte” sau „bar”.", model: "Mit Karte, bitte.", modelRo: "Cu cardul, vă rog." },
      ],
      closing: "Vielen Dank! Hier ist Ihre Quittung. Schönen Tag noch!", closingRo: "Mulțumesc mult! Poftiți bonul. O zi frumoasă!",
      slips: [
        { find: /\bich will\b/, better: "Ich hätte gern…", why: "„Ich will” sună ca o cerere fermă." },
        { find: /\bwie viele kostet\b/, better: "Wie viel kostet…?", why: "„Viele” se folosește doar la plural, pentru lucruri numărabile." },
      ],
    },
    words: [{ word: "die Quittung", ro: "bonul" }, { word: "die Hafermilch", ro: "laptele de ovăz" }, { word: "zum Mitnehmen", ro: "la pachet" }, { word: "zusammen", ro: "împreună, în total" }],
  },
];
