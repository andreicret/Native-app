import { useState } from "react";
import { Scene } from "../components/Scene";
import { Bar, Title } from "../components/ui";
import { findLesson, language, languages, lessons, levels } from "../content";
import type { Format, LangCode, Lesson, Level, Topic } from "../content/types";
import { DAILY_GOAL_MIN, dayKey, getState, reset, streak, update, useStore } from "../lib/store";
import { isConfigured, track } from "../lib/track";

const days = (count: number) => (count === 1 ? "o zi la rând" : `${count} zile la rând`);
const order: Level[] = ["A1", "A2", "B1"];

export function Onboarding() {
  const [lang, setLang] = useState<LangCode>("en");
  const [level, setLevel] = useState<Level>();
  const [name, setName] = useState("");
  return (
    <main className="onboarding stack">
      <img src="./native-logo.png" alt="Native" width="150" />
      <Title>Ce limbă vrei să vorbești?</Title>
      <p className="lead">Privești o scenă scurtă, exersezi, apoi o porți conversația chiar tu.</p>
      <div className="chips" role="group" aria-label="Limba">
        {languages.map((item) => <button key={item.code} type="button" className="chip" aria-pressed={lang === item.code} onClick={() => setLang(item.code)}>{item.name}</button>)}
      </div>
      <h2>Ce te descrie cel mai bine?</h2>
      <div className="options" role="group" aria-label="Nivelul">
        {levels.map((item) => <button key={item.code} type="button" className="option" aria-pressed={level === item.code} onClick={() => setLevel(item.code)}><strong>{item.code}</strong> {item.canDo}</button>)}
      </div>
      <label>Cum te cheamă? (opțional)
        <input value={name} maxLength={30} autoComplete="given-name" onChange={(event) => setName(event.target.value)} />
      </label>
      <button type="button" className="primary" disabled={!level} onClick={() => {
        update({ lang, level, name: name.trim() });
        track("native_app_onboarded", { language: lang, level });
        location.hash = "#/";
      }}>Vezi lecțiile</button>
      <p className="note">Nu ai nevoie de cont. Numele și progresul rămân în acest browser.</p>
    </main>
  );
}

function LessonRow({ lesson, action }: { lesson: Lesson; action?: string }) {
  const best = useStore().history.filter((entry) => entry.lessonId === lesson.id);
  return (
    <a className="lesson-row" href={`#/lectie/${lesson.id}`}>
      <div className="thumb"><Scene kind={lesson.scene} /></div>
      <div>
        <h3>{lesson.title}</h3>
        <p>{lesson.summary}</p>
        <p className="muted">{lesson.format ?? "Dialog"}, {lesson.level}, {lesson.topic.toLowerCase()}, {lesson.exercises.length} exerciții și o conversație{best.length > 0 && `, ultima dată ${best[0].score}/${best[0].total}`}</p>
        {action && <span className="cta">{action}</span>}
      </div>
    </a>
  );
}

export function Home() {
  const state = useStore();
  const lang = state.lang!;
  const minutes = Math.floor((state.days[dayKey()] ?? 0) / 60);
  const run = streak(state.days);
  const own = lessons.filter((lesson) => lesson.lang === lang);
  const open = own.find((lesson) => state.sessions[lesson.id]);
  const finished = (lesson: Lesson) => state.history.some((entry) => entry.lessonId === lesson.id);
  const distance = (lesson: Lesson) => Math.abs(order.indexOf(lesson.level) - order.indexOf(state.level!));
  const suggested = own.filter((lesson) => lesson !== open).sort((a, b) => Number(finished(a)) - Number(finished(b)) || distance(a) - distance(b));
  // Primele recomandări au formate diferite, ca să se vadă că lecțiile nu sunt doar dialoguri.
  const varied = suggested.filter((lesson, index) => suggested.findIndex((other) => other.format === lesson.format) === index);
  const recent = state.history.filter((entry) => findLesson(entry.lessonId)?.lang === lang).slice(0, 3);
  const doneCount = own.filter(finished).length;
  return (
    <div className="home">
      <div className="stack">
        <Title>{state.name ? `Bună, ${state.name}!` : "Bună!"}</Title>
        {open && <section><h2>Continuă lecția</h2><LessonRow lesson={open} action="Continuă" /></section>}
        <section><h2>{open || doneCount ? "Lecții pentru tine" : "Începe cu una dintre ele"}</h2>
          {varied.slice(0, 3).map((lesson) => <LessonRow key={lesson.id} lesson={lesson} />)}
          <a className="text" href="#/lectii">Vezi toate lecțiile</a>
        </section>
      </div>
      <aside className="stack">
        <section className="card">
          <h2>Astăzi</h2>
          <p>{minutes} din {DAILY_GOAL_MIN} minute{run > 0 && `, ${days(run)}`}</p>
          <Bar value={minutes / DAILY_GOAL_MIN} label="Obiectivul zilnic" />
          <p>{doneCount} din {own.length} lecții de {language(lang).name.toLowerCase()} terminate</p>
          <Bar value={doneCount / own.length} label="Lecții terminate" />
        </section>
        {recent.length > 0 && <section className="card"><h2>Lecții recente</h2><History entries={recent} /></section>}
      </aside>
    </div>
  );
}

const History = ({ entries }: { entries: ReturnType<typeof getState>["history"] }) => (
  <ul className="history">
    {entries.map((entry) => (
      <li key={entry.at}><span>{findLesson(entry.lessonId)?.title}{entry.mode === "speaking" && " (conversație)"}</span>
        <span className="muted">{entry.score}/{entry.total}, {new Date(entry.at).toLocaleDateString("ro", { day: "numeric", month: "short" })}</span></li>
    ))}
  </ul>
);

export function Lessons() {
  const { lang } = useStore();
  const [level, setLevel] = useState<Level | "">("");
  const [topic, setTopic] = useState<Topic | "">("");
  const [format, setFormat] = useState<Format | "">("");
  const own = lessons.filter((lesson) => lesson.lang === lang);
  const shown = own.filter((lesson) => (!level || lesson.level === level) && (!topic || lesson.topic === topic) && (!format || (lesson.format ?? "Dialog") === format));
  return (
    <div className="stack">
      <Title>Lecții</Title>
      <div className="filters">
        <LanguageSelect />
        <label>Format<select value={format} onChange={(event) => setFormat(event.target.value as Format)}><option value="">Toate</option>{(["Dialog", "Documentar", "Povestire", "Situație reală"] as const).map((item) => <option key={item}>{item}</option>)}</select></label>
        <label>Nivel<select value={level} onChange={(event) => setLevel(event.target.value as Level)}><option value="">Toate</option>{levels.map((item) => <option key={item.code}>{item.code}</option>)}</select></label>
        <label>Temă<select value={topic} onChange={(event) => setTopic(event.target.value as Topic)}><option value="">Toate</option>{[...new Set(lessons.map((lesson) => lesson.topic))].map((item) => <option key={item}>{item}</option>)}</select></label>
      </div>
      <div className="grid">{shown.map((lesson) => <LessonRow key={lesson.id} lesson={lesson} />)}</div>
      {shown.length === 0 && <div className="card"><p>Nu avem încă o lecție pentru această combinație.</p><button type="button" className="text" onClick={() => { setLevel(""); setTopic(""); setFormat(""); }}>Arată toate lecțiile</button></div>}
    </div>
  );
}

const LanguageSelect = () => (
  <label>Limbă<select value={useStore().lang} onChange={(event) => update({ lang: event.target.value as LangCode })}>{languages.map((item) => <option key={item.code} value={item.code}>{item.name}</option>)}</select></label>
);

export function Profile() {
  const state = useStore();
  const minutes = Math.floor(Object.values(state.days).reduce((sum, value) => sum + value, 0) / 60);
  const totals: Record<string, [number, number]> = {};
  state.history.filter((entry) => findLesson(entry.lessonId)?.lang === state.lang).forEach((entry) => Object.entries(entry.bySkill).forEach(([skill, [ok, total]]) => {
    const [a, b] = totals[skill] ?? [0, 0];
    totals[skill] = [a + ok, b + total];
  }));
  const words = state.words.filter((item) => item.lang === state.lang);

  const download = () => {
    const { history, feedback, days: activity, level, lang } = state;
    const url = URL.createObjectURL(new Blob([JSON.stringify({ lang, level, history, feedback, days: activity }, null, 2)], { type: "application/json" }));
    Object.assign(document.createElement("a"), { href: url, download: "native-test.json" }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="stack">
      <Title>{state.name || "Profil"}</Title>
      <div className="filters">
        <LanguageSelect />
        <label>Nivel<select value={state.level} onChange={(event) => update({ level: event.target.value as Level })}>{levels.map((item) => <option key={item.code}>{item.code}</option>)}</select></label>
      </div>
      <dl className="stats">
        <div><dd>{minutes}</dd><dt>minute</dt></div>
        <div><dd>{state.history.length}</dd><dt>lecții terminate</dt></div>
        <div><dd>{state.words.length}</dd><dt>expresii</dt></div>
      </dl>
      <div className="grid">
        <section className="card"><h2>Răspunsuri potrivite din prima</h2>
          {Object.keys(totals).length ? <ul className="skills">{Object.entries(totals).map(([skill, [ok, total]]) => <li key={skill}><span>{skill}</span><Bar value={ok / total} label={skill} /><span className="muted">{ok}/{total}</span></li>)}</ul>
            : <p className="muted">Apar după prima lecție de {language(state.lang!).name.toLowerCase()}.</p>}
        </section>
        <section className="card"><h2>Istoric</h2>{state.history.length ? <History entries={state.history} /> : <p className="muted">Nu ai terminat încă nicio lecție.</p>}</section>
        {words.length > 0 && <section className="card"><h2>Expresii</h2><dl className="words">{words.map((item) => <div key={item.word}><dt lang={item.lang}>{item.word}</dt><dd>{item.ro}</dd></div>)}</dl></section>}
        <section className="card stack"><h2>Datele tale</h2>
          <p className="muted">Progresul este salvat doar în acest browser.</p>
          {isConfigured && <label className="check"><input type="checkbox" checked={state.consent === "accepted"} onChange={(event) => update({ consent: event.target.checked ? "accepted" : "rejected" })} /> Trimite statistici anonime de utilizare</label>}
          <button type="button" className="secondary" onClick={download}>Descarcă rezultatele și părerile</button>
          <button type="button" className="text" onClick={() => { if (confirm("Ștergi tot progresul de pe acest dispozitiv? Nu poate fi recuperat.")) reset(); }}>Șterge progresul</button>
        </section>
      </div>
    </div>
  );
}
