import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { it } from "./it";
import { deStories } from "./stories/de";
import { enStories } from "./stories/en";
import { esStories } from "./stories/es";
import { frStories } from "./stories/fr";
import { itStories } from "./stories/it";
import type { LangCode, Lesson, Level } from "./types";

export const languages: { code: LangCode; name: string; speech: string }[] = [
  { code: "en", name: "Engleză", speech: "en-GB" },
  { code: "de", name: "Germană", speech: "de-DE" },
  { code: "fr", name: "Franceză", speech: "fr-FR" },
  { code: "it", name: "Italiană", speech: "it-IT" },
  { code: "es", name: "Spaniolă", speech: "es-ES" },
];
export const language = (code: LangCode) => languages.find((item) => item.code === code)!;

export const levels: { code: Level; canDo: string }[] = [
  { code: "A1", canDo: "Știu câteva expresii și cuvinte de bază." },
  { code: "A2", canDo: "Mă descurc cu propoziții scurte, în situații simple." },
  { code: "B1", canDo: "Înțeleg cam tot, dar mă blochez când trebuie să vorbesc." },
];

export const lessons: Lesson[] = [...en, ...enStories, ...de, ...deStories, ...fr, ...frStories, ...it, ...itStories, ...es, ...esStories];
export const findLesson = (id: string) => lessons.find((lesson) => lesson.id === id);
