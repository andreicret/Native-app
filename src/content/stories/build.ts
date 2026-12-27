import type { Exercise, LangCode, Lesson, Slip } from "../types";

type Key = "room" | "coffee" | "airport";

/** Ce diferă de la o limbă la alta. Imaginile, traducerile și întrebările sunt comune. */
export interface Pack {
  /** Replicile, în ordine, pe cele două părți. */
  lines: [string[], string[]];
  /** Cuvintele afișate peste imagine, câte unul pentru fiecare replică (doar la povești). */
  tags?: [string[], string[]];
  exercises: Exercise[];
  /** [replica partenerului, indiciul, un răspuns posibil, ...cuvintele acceptate pentru fiecare idee] */
  turns: [string, string, string, ...string[][]][];
  closing: string;
  slips: Slip[];
  words: { word: string; ro: string }[];
}

interface Outline extends Pick<Lesson, "level" | "topic" | "scene" | "format" | "title" | "summary" | "canDo"> {
  parts: { title: string; lines: ["a" | "b" | "n", string, string?][]; quiz: { question: string; options: string[]; answer: string } }[];
  partner: string;
  task: string;
  /** [traducerea replicii, traducerea exemplului, ...ideile cerute] */
  turns: [string, string, ...string[]][];
  closing: string;
}

const outlines: Record<Key, Outline> = {
  coffee: {
    level: "A2", topic: "Mâncare și băutură", scene: "coffee", format: "Documentar",
    title: "Drumul unei cafele", summary: "Un scurt documentar: de la plantă până la ceașca ta.", canDo: "să explici cum se face ceva",
    parts: [
      {
        title: "Planta",
        lines: [
          ["n", "Cafeaua ta începe cu o plantă.", "plant"], ["n", "Planta crește în țări calde, ca Brazilia și Etiopia.", "farm"],
          ["n", "Fructele ei sunt mici și roșii, ca niște cireșe.", "cherry"], ["n", "În fiecare fruct sunt, de obicei, două boabe.", "beans"],
        ],
        quiz: { question: "Cum arată fructele de cafea?", options: ["Mici și roșii", "Mari și galbene", "Mici și albastre"], answer: "Mici și roșii" },
      },
      {
        title: "Prăjirea",
        lines: [["n", "La început, boabele sunt verzi.", "green"], ["n", "Apoi sunt prăjite și devin maro.", "roast"], ["n", "La sfârșit, boabele sunt măcinate.", "grind"], ["n", "Acum cafeaua este gata. Savureaz-o!", "mug"]],
        quiz: { question: "Ce culoare au boabele înainte de prăjire?", options: ["Verzi", "Maro", "Negre"], answer: "Verzi" },
      },
    ],
    partner: "Reporter", task: "Ești invitat într-un documentar. Spune unde crește cafeaua, ce culoare au boabele, ce se întâmplă cu ele și cum îți place ție cafeaua.",
    turns: [
      ["Bun venit la emisiune! Unde crește cafeaua?", "Crește în țări calde, ca Brazilia.", "unde crește"],
      ["Interesant! Ce culoare au boabele la început?", "La început sunt verzi.", "culoarea"],
      ["Și ce se întâmplă apoi?", "Apoi sunt prăjite și devin maro.", "ce se întâmplă cu boabele"],
      ["Ultima întrebare: ție cum îți place cafeaua?", "Îmi place cafeaua cu lapte.", "cum îți place cafeaua"],
    ],
    closing: "Mulțumim! A fost o emisiune delicioasă.",
  },
  room: {
    level: "A1", topic: "Viața de zi cu zi", scene: "room", format: "Povestire",
    title: "Camera misterioasă", summary: "Un narator descrie o cameră goală. Sau poate nu chiar goală.", canDo: "să descrii camera ta",
    parts: [
      {
        title: "Camera",
        lines: [["n", "Camera este mică, dar luminoasă.", "room"], ["n", "Patul este lângă fereastră.", "bed"], ["n", "Pe birou sunt o lampă și o carte deschisă.", "desk"], ["n", "Ceaiul din ceașcă este încă fierbinte.", "cup"]],
        quiz: { question: "Unde este patul?", options: ["Lângă fereastră", "Lângă ușă", "Lângă birou"], answer: "Lângă fereastră" },
      },
      {
        title: "Misterul",
        lines: [["n", "Dar în cameră nu este nimeni.", "room"], ["n", "Fereastra este deschisă, iar afară plouă.", "window"], ["n", "Deodată, ceva se mișcă sub pat.", "under"], ["n", "Este o pisică! Și are o șosetă în gură.", "cat"]],
        quiz: { question: "Cine se ascunde sub pat?", options: ["O pisică", "Un câine", "Un șoarece"], answer: "O pisică" },
      },
    ],
    partner: "Pisica", task: "Pisica vrea să se mute la tine. Spune-i cum este camera ta, ce ai lângă pat, ce ai pe birou și ce îți place cel mai mult.",
    turns: [
      ["Bună! Cum este camera ta?", "Camera mea este mică, dar luminoasă.", "cum este camera"],
      ["Ce este lângă patul tău?", "Lângă pat este o fereastră.", "un obiect din cameră"],
      ["Și ce ai pe birou?", "Pe birou am o lampă și un laptop.", "un obiect de pe birou"],
      ["Ce îți place cel mai mult în camera ta?", "Îmi place fereastra.", "ce îți place"],
    ],
    closing: "Sună frumos! Pot să dorm acolo?",
  },
  airport: {
    level: "A2", topic: "Călătorii", scene: "airport", format: "Situație reală",
    title: "Valiza pierdută", summary: "Aterizezi, dar valiza ta nu apare. Ce spui la biroul de bagaje?", canDo: "să anunți că ți-ai pierdut valiza",
    parts: [
      {
        title: "Banda e goală",
        lines: [["n", "Avionul a aterizat, dar valiza lui Alex nu apare."], ["b", "Bună ziua! Vă pot ajuta?"], ["a", "Da, vă rog. Nu îmi găsesc valiza."], ["b", "Îmi pare rău. Cum arată valiza?"], ["a", "Este mică și verde, cu roți."]],
        quiz: { question: "Cum arată valiza?", options: ["Mică și verde", "Mare și neagră", "Mică și roșie"], answer: "Mică și verde" },
      },
      {
        title: "Vestea bună",
        lines: [
          ["b", "Care este numărul zborului?"], ["a", "Vin de la București, cu zborul doi zero patru."], ["b", "Am găsit-o! Valiza dumneavoastră este încă la București."],
          ["a", "Când ajunge?"], ["b", "Mâine dimineață. O aducem la hotel."], ["n", "Ce ușurare! Dar Alex are nevoie de o periuță de dinți."],
        ],
        quiz: { question: "Când ajunge valiza?", options: ["Mâine dimineață", "Astăzi", "Peste o săptămână"], answer: "Mâine dimineață" },
      },
    ],
    partner: "Biroul de bagaje", task: "Valiza ta nu a ajuns. Spune ce s-a întâmplat, descrie valiza, spune de unde vii și unde să o trimită.",
    turns: [
      ["Bună ziua! Vă pot ajuta?", "Da, nu îmi găsesc valiza.", "ce ai pierdut"],
      ["Îmi pare rău. Cum arată valiza?", "Este mare și neagră.", "mărimea", "culoarea"],
      ["De unde veniți?", "Vin de la București.", "orașul sau țara de unde vii"],
      ["Am găsit-o! Ajunge mâine. Unde o trimitem?", "La hotelul meu, vă rog.", "unde să trimită valiza"],
    ],
    closing: "Perfect. Vă sunăm mâine dimineață. Ședere plăcută!",
  },
};

export const buildStories = (lang: LangCode, packs: Record<Key, Pack>): Lesson[] =>
  (Object.keys(outlines) as Key[]).map((key) => {
    const { parts, partner, task, turns, closing, ...info } = outlines[key];
    const pack = packs[key];
    return {
      ...info, id: `${lang}-${key}`, lang, exercises: pack.exercises, words: pack.words,
      parts: parts.map((part, p) => ({ ...part, lines: part.lines.map(([who, ro, at], i) => ({ who, ro, at, text: pack.lines[p][i], word: pack.tags?.[p][i] })) })),
      speaking: {
        partner, task, closing: pack.closing, closingRo: closing, slips: pack.slips,
        turns: pack.turns.map(([says, hint, model, ...any], i) => {
          const [ro, modelRo, ...labels] = turns[i];
          return { says, ro, hint, model, modelRo, needs: labels.map((label, n) => ({ label, any: any[n] })) };
        }),
      },
    };
  });
