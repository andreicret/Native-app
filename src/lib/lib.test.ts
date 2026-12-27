import { describe, expect, it } from "vitest";
import { lessons } from "../content";
import { places } from "../components/Story";
import { handedOver, moodOf, propsFor } from "./props";
import { dayKey, empty, parse, streak, summarize } from "./store";
import { contextLine, findSlips, fold, isOrderRight, isVerbRight, missingNeeds } from "./text";

describe.each(lessons)("conținut: $id", (lesson) => {
  it("are exerciții rezolvabile, legate de dialog", () => {
    for (const exercise of lesson.exercises) {
      expect(contextLine(lesson, exercise.context)).toBeDefined();
      if (exercise.type !== "order") expect(exercise.sentence.split("___")).toHaveLength(2);
      if (exercise.type === "choice") {
        expect(new Set(exercise.options).size).toBe(5);
        expect(exercise.options).toContain(exercise.answer);
      }
      if (exercise.type === "verb") expect(isVerbRight(exercise.answers[0], exercise.answers)).toBe(true);
      if (exercise.type === "order") expect(isOrderRight(exercise.tokens, exercise.answers)).toBe(true);
    }
  });
  it("are text și imagine pentru fiecare replică", () => {
    for (const line of lesson.parts.flatMap((part) => part.lines)) {
      expect(line.text).toBeTruthy();
      if (lesson.scene === "room" || lesson.scene === "coffee") { expect(places).toContain(line.at); expect(line.word).toBeTruthy(); }
    }
    for (const need of lesson.speaking.turns.flatMap((turn) => turn.needs)) expect(need.any.length).toBeGreaterThan(0);
  });
  it("are răspunsul corect printre variantele fiecărei întrebări", () => {
    for (const { quiz } of lesson.parts) expect(quiz.options).toContain(quiz.answer);
  });
  it("își acceptă propriile exemple și respinge un răspuns fără legătură", () => {
    for (const turn of lesson.speaking.turns) {
      expect(missingNeeds(turn.model, turn)).toEqual([]);
      expect(findSlips(turn.model, lesson.speaking.slips)).toEqual([]);
      expect(missingNeeds("xyz", turn).length).toBeGreaterThan(0);
    }
  });
});

describe("text", () => {
  const cafe = lessons.find((lesson) => lesson.id === "en-cafe")!;
  it("ignoră diacriticele, apostrofurile și punctuația la conversație", () => {
    expect(fold("S’il vous plaît !")).toBe("sil vous plait");
    expect(missingNeeds("i’d like a TEA", cafe.speaking.turns[0])).toEqual([]);
  });
  it("caută cuvinte întregi", () => {
    expect(missingNeeds("Please, a steak", cafe.speaking.turns[0]).map((need) => need.label)).toEqual(["ce vrei să bei"]);
  });
  it("semnalează greșelile frecvente", () => {
    expect(findSlips("I want a coffee, please", cafe.speaking.slips)[0].better).toBe("I'd like…");
    expect(findSlips("How much does it cost?", cafe.speaking.slips)).toEqual([]);
  });
  it("deosebește hatte de hätte", () => {
    expect(isVerbRight("hatte", ["hätte", "haette"])).toBe(false);
    expect(isVerbRight(" Hätte ", ["hätte"])).toBe(true);
  });
});

describe("progres", () => {
  it("revine la starea inițială dacă datele salvate sunt corupte", () => {
    expect(parse("{oops")).toEqual(empty);
    expect(parse("null")).toEqual(empty);
  });
  it("numără zilele consecutive fără să penalizeze ziua în curs", () => {
    const today = new Date(2026, 11, 27);
    const ago = (days: number) => dayKey(new Date(2026, 11, 27 - days));
    expect(streak({ [ago(1)]: 90, [ago(2)]: 60 }, today)).toBe(2);
    expect(streak({ [ago(0)]: 90, [ago(2)]: 60 }, today)).toBe(1);
    expect(streak({ [ago(2)]: 60 }, today)).toBe(0);
  });
  it("calculează scorul pe abilități", () => {
    const base = { prompt: "", given: "", right: "", note: "" };
    expect(summarize([{ ...base, skill: "Vorbire", ok: true }, { ...base, skill: "Vorbire", ok: false }])).toEqual({ bySkill: { Vorbire: [1, 2] }, score: 1, total: 2 });
  });
});

describe("balonul din scenă", () => {
  it("arată obiectele din replică", () => {
    expect(propsFor("Aș dori un cappuccino cu lapte de ovăz, vă rog.")).toEqual(["coffee", "milk"]);
    expect(propsFor("Desigur. Poftiți bonul.")).toEqual(["receipt"]);
    expect(propsFor("Lucrez într-o cafenea.")).not.toContain("coffee");
    expect(handedOver("Camera este la etajul trei. Poftiți cheia.")).toBe("key");
    expect(handedOver("Sigur, poftiți.")).toBeUndefined();
    expect(moodOf("Îmi pare rău. Cum arată?")).toBe("worried");
  });
});
