import { buildStories } from "./build";

const furniture = ["fenster", "schreibtisch", "tisch", "stuhl", "lampe", "tür", "schrank", "regal", "pflanze*", "teppich", "wand", "nachttisch", "bett", "sofa", "sessel", "spiegel", "bild", "bilder", "poster", "fernseher"];

export const deStories = buildStories("de", {
  coffee: {
    lines: [
      ["Dein Kaffee beginnt mit einer Pflanze.", "Die Pflanze wächst in warmen Ländern wie Brasilien und Äthiopien.", "Ihre Früchte sind klein und rot wie Kirschen.", "In jeder Frucht sind meistens zwei Bohnen."],
      ["Am Anfang sind die Bohnen grün.", "Dann röstet man sie, und sie werden braun.", "Am Ende werden die Bohnen gemahlen.", "Jetzt ist der Kaffee fertig. Genieß ihn!"],
    ],
    tags: [["die Pflanze", "ein warmes Land", "die Frucht", "zwei Bohnen"], ["grün", "rösten", "mahlen", "der Kaffee"]],
    exercises: [
      { type: "choice", skill: "Vocabular", sentence: "In jeder Frucht sind meistens zwei ___.", ro: "În fiecare fruct sunt, de obicei, două boabe.", options: ["Bohnen", "Blätter", "Tassen", "Bäume", "Blumen"], answer: "Bohnen", explain: "„Die Bohne” este boaba. „Blätter” sunt frunzele, iar „Blumen” florile.", context: [0, 3] },
      { type: "choice", skill: "Gramatică", sentence: "Die Früchte sind rot ___ Kirschen.", ro: "Fructele sunt roșii ca niște cireșe.", options: ["wie", "als", "wo", "von", "so"], answer: "wie", explain: "„Wie” compară lucruri care seamănă. „Als” apare după comparativ: größer als.", context: [0, 2] },
      { type: "verb", skill: "Gramatică", sentence: "Die Pflanze ___ in warmen Ländern.", verb: "wachsen, prezent", ro: "Planta crește în țări calde.", answers: ["wächst", "waechst"], explain: "La „er, sie, es”, a devine ä: ich wachse, sie wächst.", context: [0, 1] },
      { type: "order", skill: "Propoziții", tokens: ["Am Anfang", "sind", "die Bohnen", "grün"], ro: "La început, boabele sunt verzi.", answers: ["Am Anfang sind die Bohnen grün", "Die Bohnen sind am Anfang grün"], explain: "Verbul stă pe locul doi, chiar dacă propoziția începe cu timpul.", context: [1, 0] },
    ],
    turns: [
      ["Willkommen in der Sendung! Wo wächst Kaffee?", "Începe cu „Er wächst in…”", "Er wächst in warmen Ländern wie Brasilien.", ["warm*", "heiß*", "tropisch*", "tropen", "brasilien", "äthiopien", "kolumbien", "vietnam", "afrika", "südamerika", "asien"]],
      ["Interessant! Welche Farbe haben die Bohnen am Anfang?", "„Am Anfang sind sie…”", "Am Anfang sind sie grün.", ["grün"]],
      ["Und was passiert dann?", "Ce se face cu boabele? „Dann röstet man…”", "Dann röstet man sie, und sie werden braun.", ["röst*", "geröstet", "braun", "gemahlen", "mahlt", "getrocknet"]],
      ["Letzte Frage: Wie trinkst du deinen Kaffee?", "„Ich trinke ihn mit…” Dacă nu bei cafea, spune asta.", "Ich trinke ihn mit Milch.", ["milch", "zucker", "schwarz", "stark", "süß", "heiß", "kalt", "espresso", "cappuccino", "keinen kaffee", "nicht"]],
    ],
    closing: "Danke! Das war eine köstliche Sendung.",
    slips: [
      { find: /\bam anfang sie sind\b/, better: "Am Anfang sind sie…", why: "Verbul rămâne pe locul doi." },
      { find: /\bohne die milch\b/, better: "ohne Milch", why: "Aici nu se folosește articolul." },
    ],
    words: [{ word: "die Bohne", ro: "boaba" }, { word: "wachsen", ro: "a crește" }, { word: "rösten", ro: "a prăji (cafea)" }, { word: "am Anfang", ro: "la început" }],
  },
  room: {
    lines: [
      ["Das Zimmer ist klein, aber hell.", "Das Bett steht neben dem Fenster.", "Auf dem Schreibtisch sind eine Lampe und ein offenes Buch.", "Der Tee in der Tasse ist noch heiß."],
      ["Aber im Zimmer ist niemand.", "Das Fenster ist offen, und draußen regnet es.", "Plötzlich bewegt sich etwas unter dem Bett.", "Es ist eine Katze! Und sie hat eine Socke im Maul."],
    ],
    tags: [["klein, aber hell", "das Bett", "der Schreibtisch", "die Tasse"], ["niemand", "das Fenster", "unter dem Bett", "die Katze"]],
    exercises: [
      { type: "choice", skill: "Vocabular", sentence: "Das Bett steht neben dem ___.", ro: "Patul este lângă fereastră.", options: ["Fenster", "Fernseher", "Teppich", "Stuhl", "Schrank"], answer: "Fenster", explain: "„Das Fenster” este fereastra. „Der Fernseher” este televizorul.", context: [0, 1] },
      { type: "choice", skill: "Gramatică", sentence: "Etwas bewegt sich ___ dem Bett.", ro: "Ceva se mișcă sub pat.", options: ["unter", "auf", "neben", "zwischen", "in"], answer: "unter", explain: "„Unter” înseamnă sub. „Auf” înseamnă pe, iar „neben” lângă.", context: [1, 2] },
      { type: "verb", skill: "Gramatică", sentence: "Draußen ___ es.", verb: "regnen, prezent", ro: "Afară plouă.", answers: ["regnet"], explain: "Vremea se spune cu „es”: es regnet.", context: [1, 1] },
      { type: "order", skill: "Propoziții", tokens: ["Auf", "dem Schreibtisch", "steht", "eine Lampe"], ro: "Pe birou este o lampă.", answers: ["Auf dem Schreibtisch steht eine Lampe", "Eine Lampe steht auf dem Schreibtisch"], explain: "Locul poate sta primul, iar verbul rămâne pe locul doi.", context: [0, 2] },
    ],
    turns: [
      ["Hallo! Wie ist dein Zimmer?", "„Mein Zimmer ist…” și un adjectiv: klein, groß, hell…", "Mein Zimmer ist klein, aber hell.", ["klein", "groß", "hell", "dunkel", "gemütlich", "schön", "sauber", "ordentlich", "unordentlich", "chaotisch", "ruhig", "warm", "kalt", "modern", "alt", "weiß", "blau", "grün"]],
      ["Was ist neben deinem Bett?", "„Neben meinem Bett ist…”", "Neben meinem Bett ist ein Fenster.", furniture],
      ["Und was hast du auf dem Schreibtisch?", "„Auf dem Schreibtisch habe ich…”", "Auf dem Schreibtisch habe ich eine Lampe und einen Laptop.", ["lampe", "laptop", "computer", "buch", "bücher", "heft*", "handy", "stift*", "tasse", "pflanze*", "monitor", "papier*", "kopfhörer", "nichts", "foto*", "keinen schreibtisch"]],
      ["Was magst du am liebsten in deinem Zimmer?", "„Ich mag…”", "Ich mag das Fenster.", ["mag", "liebe", "gefällt", "liebsten", "gern", "lieblings*"]],
    ],
    closing: "Das klingt schön! Kann ich dort schlafen?",
    slips: [
      { find: /\bneben mein bett\b/, better: "neben meinem Bett", why: "Când arăți locul, „neben” cere dativul." },
      { find: /\bauf der schreibtisch\b/, better: "auf dem Schreibtisch", why: "Când arăți locul, „auf” cere dativul." },
      { find: /\bhabe ich ein (laptop|computer|stift)\b/, better: "habe ich einen…", why: "Substantivele masculine primesc „einen” după „haben”." },
    ],
    words: [{ word: "neben", ro: "lângă" }, { word: "unter", ro: "sub" }, { word: "der Schreibtisch", ro: "biroul (masa)" }, { word: "hell", ro: "luminos" }],
  },
  airport: {
    lines: [
      ["Das Flugzeug ist gelandet, aber der Koffer von Alex ist nicht da.", "Guten Tag! Kann ich Ihnen helfen?", "Ja, bitte. Ich finde meinen Koffer nicht.", "Das tut mir leid. Wie sieht er aus?", "Er ist klein und grün, mit Rollen."],
      ["Wie ist Ihre Flugnummer?", "Ich komme aus Bukarest, Flug zwei null vier.", "Ich habe ihn gefunden! Ihr Koffer ist noch in Bukarest.", "Wann kommt er an?", "Morgen früh. Wir bringen ihn ins Hotel.", "Was für eine Erleichterung! Aber Alex braucht eine Zahnbürste."],
    ],
    exercises: [
      { type: "choice", skill: "Vocabular", sentence: "Ihr ___ ist noch in Bukarest.", ro: "Valiza dumneavoastră este încă la București.", options: ["Koffer", "Kaffee", "Flughafen", "Kopf", "Flug"], answer: "Koffer", explain: "„Der Koffer” este valiza. „Der Kaffee” seamănă, dar este cafeaua.", context: [1, 2] },
      { type: "choice", skill: "Gramatică", sentence: "Ich finde ___ Koffer nicht.", ro: "Nu îmi găsesc valiza.", options: ["meinen", "mein", "meinem", "meine", "meiner"], answer: "meinen", explain: "„Der Koffer” este masculin, iar după „finden” urmează acuzativul: meinen.", context: [0, 2] },
      { type: "verb", skill: "Gramatică", sentence: "Das Flugzeug ist ___.", verb: "landen, participiu", ro: "Avionul a aterizat.", answers: ["gelandet"], explain: "Participiul se formează cu ge-…-(e)t. „Landen” folosește „ist”.", context: [0, 0] },
      { type: "order", skill: "Propoziții", tokens: ["Wann", "kommt", "der Koffer", "an"], ro: "Când ajunge valiza?", answers: ["Wann kommt der Koffer an"], explain: "La „ankommen”, particula „an” merge la sfârșit.", context: [1, 3] },
    ],
    turns: [
      ["Guten Tag! Kann ich Ihnen helfen?", "„Ich finde meinen … nicht.”", "Ja, ich finde meinen Koffer nicht.", ["koffer", "gepäck", "tasche", "rucksack", "reisetasche"]],
      ["Das tut mir leid. Wie sieht er aus?", "Spune cât de mare este și ce culoare are: „Er ist… und…”", "Er ist groß und schwarz.", ["groß", "klein", "mittelgroß", "riesig"], ["schwarz", "blau", "rot", "grün", "grau", "weiß", "braun", "gelb", "rosa", "orange", "lila"]],
      ["Woher kommen Sie?", "„Ich komme aus…”", "Ich komme aus Bukarest.", ["aus", "bukarest", "rumänien", "bucuresti", "cluj", "iasi", "timisoara"]],
      ["Ich habe ihn gefunden! Er kommt morgen an. Wohin sollen wir ihn schicken?", "La hotel sau la o adresă: „In mein…”", "In mein Hotel, bitte.", ["hotel", "adresse", "hause", "haus", "wohnung", "hostel", "straße", "flughafen"]],
    ],
    closing: "Perfekt. Wir rufen Sie morgen früh an. Schönen Aufenthalt!",
    slips: [
      { find: /\bmein koffer nicht\b/, better: "meinen Koffer nicht", why: "După „finden” urmează acuzativul." },
      { find: /\bich komme von (bukarest|rumanien)\b/, better: "Ich komme aus…", why: "Pentru orașe și țări de origine se folosește „aus”." },
    ],
    words: [{ word: "der Koffer", ro: "valiza" }, { word: "der Flug", ro: "zborul" }, { word: "Wie sieht er aus?", ro: "Cum arată?" }, { word: "ankommen", ro: "a ajunge" }],
  },
});
