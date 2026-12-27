import type { Lesson, Need, Slip, Turn } from "../content/types";

/** Litere mici, fără diacritice, apostrofuri sau punctuație: dictarea și tastatura le omit des. */
export function fold(text: string) {
  return text.toLowerCase().replace(/ß/g, "ss").normalize("NFD").replace(/\p{M}/gu, "")
    .replace(/['’‘`]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

function contains(folded: string, phrase: string) {
  const prefix = phrase.endsWith("*");
  const needle = fold(phrase);
  return ` ${folded} `.includes(prefix ? ` ${needle}` : ` ${needle} `);
}

export const missingNeeds = (answer: string, turn: Turn): Need[] => {
  const folded = fold(answer);
  return turn.needs.filter((need) => !need.any.some((phrase) => contains(folded, phrase)));
};

export const findSlips = (answer: string, slips: Slip[]) => {
  const folded = fold(answer);
  return slips.filter((slip) => slip.find.test(folded));
};

/** La verbe diacriticele contează: „hatte” și „hätte” sunt forme diferite. */
export const isVerbRight = (answer: string, accepted: string[]) =>
  accepted.includes(answer.trim().toLowerCase().normalize("NFC").replace(/[.!?]+$/, ""));

export const isOrderRight = (tokens: string[], accepted: string[]) =>
  accepted.some((sentence) => fold(sentence) === fold(tokens.join(" ")));

export function shuffle<T>(items: T[], random = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const contextLine = (lesson: Lesson, [part, line]: [number, number]) => lesson.parts[part].lines[line];
