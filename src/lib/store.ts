import { useSyncExternalStore } from "react";
import type { LangCode, Level, Skill } from "../content/types";

export interface Result { skill: Skill; ok: boolean; prompt: string; given: string; right: string; note: string }
export interface Session {
  mode: "full" | "speaking";
  /** 0..1 dialog, apoi exercițiile, apoi conversația */
  stage: "watch" | "practice" | "speak";
  index: number;
  results: Result[];
  before: number;
}
export interface HistoryEntry {
  lessonId: string; at: string; mode: Session["mode"]; score: number; total: number;
  bySkill: Partial<Record<Skill, [number, number]>>;
  before: number; after: number; helps: number; startDelay: number;
}
export interface Feedback { at: string; lessonId: string; useful: number; pay: string; comment: string; sent: boolean }
export interface State {
  name: string;
  lang?: LangCode;
  level?: Level;
  corrections: "end" | "live";
  consent?: "accepted" | "rejected";
  sessions: Record<string, Session>;
  history: HistoryEntry[];
  words: { lang: LangCode; word: string; ro: string }[];
  /** secunde active pe zi */
  days: Record<string, number>;
  feedback: Feedback[];
}

const KEY = "native-app:v1";
export const DAILY_GOAL_MIN = 15;
export const empty: State = { name: "", corrections: "end", sessions: {}, history: [], words: [], days: {}, feedback: [] };

export function parse(raw: string | null): State {
  try {
    const value = raw && JSON.parse(raw);
    return value && typeof value === "object" ? { ...empty, ...value } : empty;
  } catch { return empty; }
}

let state: State = empty;
try { state = parse(localStorage.getItem(KEY)); } catch { /* fără stocare: aplicația merge în memorie */ }
const listeners = new Set<() => void>();

export const getState = () => state;
export function update(change: Partial<State> | ((current: State) => Partial<State>)) {
  state = { ...state, ...(typeof change === "function" ? change(state) : change) };
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* idem */ }
  listeners.forEach((listener) => listener());
}
export const reset = () => update({ ...empty, lang: undefined, level: undefined, consent: undefined });
export const useStore = () => useSyncExternalStore((listener) => { listeners.add(listener); return () => listeners.delete(listener); }, getState);

export const dayKey = (date = new Date()) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

/** Zile consecutive cu cel puțin un minut; ziua curentă nu rupe seria până nu se termină. */
export function streak(days: Record<string, number>, today = new Date()) {
  const cursor = new Date(today);
  const active = () => (days[dayKey(cursor)] ?? 0) >= 60;
  if (!active()) cursor.setDate(cursor.getDate() - 1);
  let count = 0;
  while (active()) { count++; cursor.setDate(cursor.getDate() - 1); }
  return count;
}

export function summarize(results: Result[]) {
  const bySkill: HistoryEntry["bySkill"] = {};
  for (const { skill, ok } of results) {
    const [right, total] = bySkill[skill] ?? [0, 0];
    bySkill[skill] = [right + Number(ok), total + 1];
  }
  return { bySkill, score: results.filter((result) => result.ok).length, total: results.length };
}
