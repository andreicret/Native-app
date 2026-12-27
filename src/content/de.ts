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
  {
    id: "de-people", lang: "de", level: "A1", topic: "Viața de zi cu zi", scene: "street",
    title: "Faci cunoștință", summary: "Te prezinți, spui de unde ești și ce îți place.",
    canDo: "să faci cunoștință cu cineva în germană",
    parts: [
      {
        title: "Prezentarea",
        lines: [
          { who: "b", text: "Hallo! Ich bin Lena. Wie heißt du?", ro: "Bună! Eu sunt Lena. Cum te cheamă?" },
          { who: "a", text: "Hallo Lena! Ich heiße Alex. Freut mich.", ro: "Bună, Lena! Mă cheamă Alex. Îmi pare bine." },
          { who: "b", text: "Freut mich auch. Woher kommst du?", ro: "Și mie îmi pare bine. De unde ești?" },
          { who: "a", text: "Ich komme aus Rumänien.", ro: "Sunt din România." },
        ],
        quiz: { question: "De unde este Alex?", options: ["Din România", "Din Germania", "Din Austria"], answer: "Din România" },
      },
      {
        title: "Timpul liber",
        lines: [
          { who: "b", text: "Was machst du hier in Berlin?", ro: "Ce faci aici, în Berlin?" },
          { who: "a", text: "Ich studiere Informatik. Und du?", ro: "Studiez informatica. Dar tu?" },
          { who: "b", text: "Ich arbeite in einem Café. Was machst du gern in deiner Freizeit?", ro: "Lucrez într-o cafenea. Ce îți place să faci în timpul liber?" },
          { who: "a", text: "Ich höre gern Musik und treffe Freunde.", ro: "Îmi place să ascult muzică și mă văd cu prietenii." },
        ],
        quiz: { question: "Unde lucrează Lena?", options: ["Într-o cafenea", "La universitate", "Într-un magazin"], answer: "Într-o cafenea" },
      },
    ],
    exercises: [
      { type: "choice", skill: "Vocabular", sentence: "Was machst du gern in deiner ___?", ro: "Ce îți place să faci în timpul liber?", options: ["Freizeit", "Arbeit", "Schule", "Stadt", "Familie"], answer: "Freizeit", explain: "„Die Freizeit” este format din „frei” (liber) și „Zeit” (timp).", context: [1, 2] },
      { type: "choice", skill: "Gramatică", sentence: "Ich komme ___ Rumänien.", ro: "Sunt din România.", options: ["aus", "nach", "auf", "zu", "bei"], answer: "aus", explain: "Pentru țara de origine folosești „aus”.", context: [0, 3] },
      { type: "verb", skill: "Gramatică", sentence: "Wie ___ du?", verb: "heißen", ro: "Cum te cheamă?", answers: ["heißt", "heisst"], explain: "La „du”, „heißen” devine „heißt”.", context: [0, 0] },
      { type: "order", skill: "Propoziții", tokens: ["Ich", "höre", "gern", "Musik", "und treffe", "Freunde"], ro: "Îmi place să ascult muzică și mă văd cu prietenii.", answers: ["Ich höre gern Musik und treffe Freunde"], explain: "„Gern” stă după verb și arată că îți place acțiunea.", context: [1, 3] },
    ],
    speaking: {
      partner: "Lena", task: "Prezintă-te, spune de unde ești, ce faci aici și ce îți place.",
      turns: [
        { says: "Hallo! Ich bin Lena. Wie heißt du?", ro: "Bună! Eu sunt Lena. Cum te cheamă?", needs: [{ label: "cum te cheamă", any: ["ich heiße", "ich bin", "mein name"] }], hint: "„Ich heiße…” și numele tău.", model: "Hallo! Ich heiße Alex. Freut mich.", modelRo: "Bună! Mă cheamă Alex. Îmi pare bine." },
        { says: "Freut mich! Woher kommst du?", ro: "Îmi pare bine! De unde ești?", needs: [{ label: "de unde ești", any: ["aus", "rumänien", "moldawien", "ich komme"] }], hint: "„Ich komme aus…”", model: "Ich komme aus Rumänien.", modelRo: "Sunt din România." },
        { says: "Interessant! Was machst du hier?", ro: "Interesant! Ce faci aici?", needs: [{ label: "ce faci aici", any: ["studiere", "arbeite", "lerne", "student", "studentin", "urlaub", "besuche", "mache"] }], hint: "„Ich studiere…” sau „Ich arbeite…”", model: "Ich studiere Informatik.", modelRo: "Studiez informatica." },
        { says: "Cool! Und was machst du gern in deiner Freizeit?", ro: "Tare! Și ce îți place să faci în timpul liber?", needs: [{ label: "ce îți place să faci", any: ["gern", "gerne", "spiele", "höre", "lese", "treffe", "koche", "sport", "musik", "mag", "reise", "tanze"] }], hint: "Verb + „gern”: „Ich höre gern…”", model: "Ich höre gern Musik.", modelRo: "Îmi place să ascult muzică." },
      ],
      closing: "Ich auch! Wollen wir einen Kaffee trinken?", closingRo: "Și mie! Bem o cafea?",
      slips: [
        { find: /\bich habe \d+ jahre\b/, better: "Ich bin … Jahre alt", why: "În germană vârsta se exprimă cu „sein”." },
        { find: /\bich komme von\b/, better: "Ich komme aus…", why: "Pentru țara de origine folosești „aus”." },
      ],
    },
    words: [{ word: "Freut mich", ro: "îmi pare bine" }, { word: "die Freizeit", ro: "timpul liber" }, { word: "Woher kommst du?", ro: "de unde ești?" }, { word: "gern", ro: "cu plăcere" }],
  },
  {
    id: "de-train", lang: "de", level: "A2", topic: "Călătorii", scene: "station",
    title: "Cumperi un bilet de tren", summary: "Ceri un bilet, întrebi de linie și de schimbări.",
    canDo: "să cumperi un bilet de tren în germană",
    parts: [
      {
        title: "Biletul",
        lines: [
          { who: "a", text: "Guten Tag! Ich möchte eine Fahrkarte nach München, bitte.", ro: "Bună ziua! Aș dori un bilet spre München, vă rog." },
          { who: "b", text: "Gerne. Einfach oder hin und zurück?", ro: "Cu plăcere. Doar dus sau dus-întors?" },
          { who: "a", text: "Hin und zurück, bitte.", ro: "Dus-întors, vă rog." },
          { who: "b", text: "Wann möchten Sie fahren?", ro: "Când doriți să plecați?" },
          { who: "a", text: "Morgen früh.", ro: "Mâine dimineață." },
        ],
        quiz: { question: "Ce fel de bilet cumpără?", options: ["Dus-întors", "Doar dus", "Un abonament"], answer: "Dus-întors" },
      },
      {
        title: "Trenul",
        lines: [
          { who: "b", text: "Der Zug fährt um acht Uhr fünfzehn ab.", ro: "Trenul pleacă la opt și cincisprezece." },
          { who: "a", text: "Muss ich umsteigen?", ro: "Trebuie să schimb trenul?" },
          { who: "b", text: "Ja, einmal in Nürnberg.", ro: "Da, o dată, la Nürnberg." },
          { who: "a", text: "Von welchem Gleis fährt der Zug?", ro: "De la ce linie pleacă trenul?" },
          { who: "b", text: "Von Gleis sieben. Gute Reise!", ro: "De la linia șapte. Călătorie plăcută!" },
        ],
        quiz: { question: "Unde schimbă trenul?", options: ["La Nürnberg", "La München", "Nu îl schimbă"], answer: "La Nürnberg" },
      },
    ],
    exercises: [
      { type: "choice", skill: "Vocabular", sentence: "Muss ich ___?", ro: "Trebuie să schimb trenul?", options: ["umsteigen", "aussteigen", "einsteigen", "bezahlen", "warten"], answer: "umsteigen", explain: "„Umsteigen” = a schimba, „einsteigen” = a urca, „aussteigen” = a coborî.", context: [1, 1] },
      { type: "choice", skill: "Gramatică", sentence: "Ich möchte eine Fahrkarte ___ München.", ro: "Aș dori un bilet spre München.", options: ["nach", "zu", "in", "an", "auf"], answer: "nach", explain: "Pentru orașe și majoritatea țărilor folosești „nach”.", context: [0, 0] },
      { type: "verb", skill: "Gramatică", sentence: "Der Zug ___ um acht Uhr fünfzehn ab.", verb: "abfahren", ro: "Trenul pleacă la opt și cincisprezece.", answers: ["fährt", "faehrt"], explain: "Verbul este separabil: „ab” trece la final, iar „a” devine „ä”.", context: [1, 0] },
      { type: "order", skill: "Propoziții", tokens: ["Von welchem", "Gleis", "fährt", "der Zug"], ro: "De la ce linie pleacă trenul?", answers: ["Von welchem Gleis fährt der Zug"], explain: "În întrebări, verbul vine imediat după grupul interogativ.", context: [1, 3] },
    ],
    speaking: {
      partner: "Casier", task: "Cere un bilet, alege tipul, întreabă de linie sau de schimbări și plătește.",
      turns: [
        { says: "Guten Tag! Wie kann ich Ihnen helfen?", ro: "Bună ziua! Cu ce vă pot ajuta?", needs: [{ label: "că vrei un bilet", any: ["fahrkarte", "fahrkarten", "ticket", "tickets", "fahrschein"] }, { label: "destinația, cu „nach”", any: ["nach"] }], hint: "„Ich möchte eine Fahrkarte nach…”", model: "Ich möchte eine Fahrkarte nach München, bitte.", modelRo: "Aș dori un bilet spre München, vă rog." },
        { says: "Gerne. Einfach oder hin und zurück?", ro: "Cu plăcere. Doar dus sau dus-întors?", needs: [{ label: "dus sau dus-întors", any: ["einfach", "einfache", "zurück", "hin"] }], hint: "„Einfach” = doar dus, „hin und zurück” = dus-întors.", model: "Hin und zurück, bitte.", modelRo: "Dus-întors, vă rog." },
        { says: "Alles klar. Der Zug fährt um acht Uhr fünfzehn ab. Haben Sie noch eine Frage?", ro: "În regulă. Trenul pleacă la opt și cincisprezece. Mai aveți o întrebare?", needs: [{ label: "întrebarea despre linie sau schimbări", any: ["gleis", "umsteigen", "direkt"] }], hint: "„Von welchem Gleis…?” sau „Muss ich…?”", model: "Ja. Von welchem Gleis fährt der Zug?", modelRo: "Da. De la ce linie pleacă trenul?" },
        { says: "Der Zug fährt direkt von Gleis sieben. Das macht vierzig Euro. Zahlen Sie bar oder mit Karte?", ro: "Trenul merge direct, de la linia șapte. Costă patruzeci de euro. Plătiți cash sau cu cardul?", needs: [{ label: "cum plătești", any: ["karte", "bar", "handy"] }], hint: "„Mit Karte” sau „bar”.", model: "Mit Karte, bitte.", modelRo: "Cu cardul, vă rog." },
      ],
      closing: "Danke! Hier ist Ihre Fahrkarte. Gute Reise!", closingRo: "Mulțumesc! Poftiți biletul. Călătorie plăcută!",
      slips: [
        { find: /\bich will\b/, better: "Ich möchte…", why: "„Ich will” sună ca o cerere fermă." },
        { find: /\bfahrkarte (zu|in|fur)\b/, better: "eine Fahrkarte nach…", why: "Destinația se exprimă cu „nach”." },
      ],
    },
    words: [{ word: "die Fahrkarte", ro: "biletul" }, { word: "hin und zurück", ro: "dus-întors" }, { word: "umsteigen", ro: "a schimba trenul" }, { word: "das Gleis", ro: "linia, peronul" }],
  },
];
