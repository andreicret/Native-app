export type LangCode = "en" | "de" | "fr" | "it" | "es";
export type Level = "A1" | "A2" | "B1";
export type Topic = "Mâncare și băutură" | "Călătorii" | "Muncă" | "Cumpărături" | "Viața de zi cu zi";
export type Skill = "Vocabular" | "Gramatică" | "Propoziții" | "Vorbire";

export type Format = "Dialog" | "Documentar" | "Povestire" | "Situație reală";

/** a = cursantul (rolul pe care îl vei juca), b = interlocutorul, n = naratorul */
export interface Line {
  who: "a" | "b" | "n";
  text: string;
  ro: string;
  /** În povești: obiectul sau cadrul pe care se oprește imaginea și cuvântul scris peste el. */
  at?: string;
  word?: string;
}

export interface Quiz { question: string; options: string[]; answer: string }

export interface Part { title: string; lines: Line[]; quiz: Quiz }

interface ExerciseBase {
  skill: Skill;
  /** Propoziția cu ___ în locul răspunsului (absentă la ordonare). */
  sentence?: string;
  ro: string;
  explain: string;
  /** [parte, replică] din dialog, pentru reascultare. */
  context: [number, number];
}
export interface ChoiceExercise extends ExerciseBase { type: "choice"; sentence: string; options: string[]; answer: string }
export interface VerbExercise extends ExerciseBase { type: "verb"; sentence: string; verb: string; answers: string[] }
export interface OrderExercise extends ExerciseBase { type: "order"; tokens: string[]; answers: string[] }
export type Exercise = ChoiceExercise | VerbExercise | OrderExercise;

/** O idee pe care răspunsul trebuie să o transmită. Un cuvânt terminat în * se potrivește ca prefix. */
export interface Need { label: string; any: string[] }

export interface Turn { says: string; ro: string; needs: Need[]; hint: string; model: string; modelRo: string }

/** Greșeli frecvente ale vorbitorilor de română; `find` se aplică pe text normalizat. */
export interface Slip { find: RegExp; better: string; why: string }

export interface Speaking { partner: string; task: string; turns: Turn[]; closing: string; closingRo: string; slips: Slip[] }

export interface Lesson {
  id: string;
  lang: LangCode;
  level: Level;
  topic: Topic;
  title: string;
  summary: string;
  scene: "cafe" | "street" | "office" | "hotel" | "shop" | "station" | "airport" | "room" | "coffee";
  /** Lipsește la dialoguri. */
  format?: Format;
  canDo: string;
  parts: Part[];
  exercises: Exercise[];
  speaking: Speaking;
  words: { word: string; ro: string }[];
}
