/** Ce apare în balonul personajului. Se deduce din traducerea română, deci merge la fel în orice limbă. */
export type Prop =
  | "coffee" | "milk" | "croissant" | "bread" | "money" | "card" | "receipt" | "bag" | "cup" | "train" | "left" | "straight" | "walk" | "bus"
  | "museum" | "clock" | "passport" | "key" | "bed" | "wifi" | "jacket" | "size" | "pin" | "laptop" | "calendar" | "alert" | "music" | "book"
  | "wave" | "question" | "heart" | "team" | "check" | "repeat" | "ticket" | "suitcase" | "plane" | "phone" | "window";

const rules: [RegExp, Prop][] = [
  [/lapte de ovăz|cu lapte/, "milk"],
  [/cappuccino|cafea(?!nea)|cafeaua/, "coffee"],
  [/croissant|\bcorn\b/, "croissant"],
  [/pâine|mic(ul)? dejun|de mâncare/, "bread"],
  [/cardul de acces|cheia|pe card[ .]|poftiți cardul/, "key"],
  [/pașaport|act de identitate/, "passport"],
  [/plăti cu cardul/, "card"],
  [/\bbon(ul)?\b/, "receipt"],
  [/cât costă|\blire\b|\beuro\b/, "money"],
  [/la pachet/, "bag"],
  [/pentru aici|la masă|ce mărime doriți|unul mare/, "cup"],
  [/valiz/, "suitcase"],
  [/zbor/, "plane"],
  [/telefon|vă sunăm/, "phone"],
  [/fereastr/, "window"],
  [/bilet|dus-întors|doar dus/, "ticket"],
  [/trenul|linia|linie|\bgar[aă](?!\p{L})/u, "train"],
  [/drept înainte/, "straight"],
  [/la stânga/, "left"],
  [/muzeu/, "museum"],
  [/autobuz|stația|numărul doisprezece/, "bus"],
  [/pe jos|departe/, "walk"],
  [/repet|mai rar/, "repeat"],
  [/wi-fi|parola/, "wifi"],
  [/camer[aă]|\bpat(ul)?\b|nopți|rezerv/, "bed"],
  [/jachet|proba|cabina/, "jacket"],
  [/mărime|prea mic/, "size"],
  [/ce oră|de la șapte|la opt|când doriți/, "clock"],
  [/până joi|mâine|gata|termen|o zi obișnuită/, "calendar"],
  [/bloca|blochează|provocare|aștept/, "alert"],
  [/echip|prieten|întrebări pentru noi/, "team"],
  [/aplicați|informatica|pagina|formular|sarcina|internship/, "laptop"],
  [/muzică/, "music"],
  [/librărie/, "book"],
  [/românia|de unde ești|ce faci aici/, "pin"],
  [/mulțumesc mult|îmi pare bine|plăcerea|îmi place|îți place/, "heart"],
  [/^bună|cum te cheamă|scuzați|bun venit/, "wave"],
  [/perfect|sigur|desigur|foarte bine|sună bine|grozav|impresionant|^da\b/, "check"],
];

export function propsFor(ro: string): Prop[] {
  const text = ro.toLowerCase();
  const found = rules.map(([pattern, prop]) => ({ prop, at: text.search(pattern) })).filter(({ at }) => at >= 0)
    .sort((a, b) => a.at - b.at).map(({ prop }) => prop);
  if (!found.length) return [text.includes("?") ? "question" : "check"];
  // „Desigur” sau „bună ziua” rămân doar dacă replica nu are altceva de arătat.
  const concrete = found.filter((prop) => prop !== "check" && prop !== "wave" && prop !== "heart");
  return (concrete.length ? concrete : found).slice(0, 2);
}

/** „Poftiți cheia” înseamnă că obiectul trece dintr-o mână în alta. */
export function handedOver(ro: string): Prop | undefined {
  const object = ro.match(/poftiți ([^.,]+)/i)?.[0];
  return object ? propsFor(object)[0] : undefined;
}

export type Mood = "happy" | "worried" | "curious" | "calm";
export function moodOf(ro: string): Mood {
  if (/pare rău|nu îmi găsesc|scuz|bloc|prea mic|provocare/i.test(ro)) return "worried";
  if (/mulțum|îmi pare bine|îmi place|perfect|grozav|poftiți|plăcere|frumos|bun venit|am găsit/i.test(ro)) return "happy";
  return ro.includes("?") ? "curious" : "calm";
}
