import { useEffect, useState } from "react";
import { Buddy, buzz, Confetti } from "../components/Cheer";
import { Conversation, type SpokenReport } from "../components/Conversation";
import { ExerciseCard } from "../components/Exercises";
import { Player } from "../components/Player";
import { Report } from "../components/Report";
import { Scene } from "../components/Scene";
import { Bar, Icon, Scale, Title } from "../components/ui";
import { language } from "../content";
import type { Format, Lesson } from "../content/types";
import { dayKey, getState, summarize, update, useStore, type HistoryEntry, type Result, type Session } from "../lib/store";
import { track } from "../lib/track";

const saveSession = (id: string, session?: Session) => update(({ sessions }) => {
  const next = { ...sessions };
  if (session) next[id] = session; else delete next[id];
  return { sessions: next };
});

export function LessonPage({ lesson }: { lesson: Lesson }) {
  const session = useStore().sessions[lesson.id];
  const [spoken, setSpoken] = useState<SpokenReport>();
  const [done, setDone] = useState<{ entry: HistoryEntry; results: Result[] }>();

  useEffect(() => {
    const timer = setInterval(() => {
      if (document.hidden || !getState().sessions[lesson.id]) return;
      update(({ days }) => ({ days: { ...days, [dayKey()]: (days[dayKey()] ?? 0) + 5 } }));
    }, 5000);
    return () => clearInterval(timer);
  }, [lesson.id]);

  const finish = (after: number) => {
    if (!session || !spoken) return;
    const results = [...session.results, ...spoken.results];
    const entry: HistoryEntry = { lessonId: lesson.id, at: new Date().toISOString(), mode: session.mode, ...summarize(results), before: session.before, after, helps: spoken.helps, startDelay: spoken.startDelay };
    update(({ history, words }) => ({
      history: [entry, ...history],
      words: [...words, ...lesson.words.filter((item) => !words.some((known) => known.lang === lesson.lang && known.word === item.word)).map((item) => ({ ...item, lang: lesson.lang }))],
    }));
    saveSession(lesson.id);
    track("native_app_lesson_completed", { lesson_id: lesson.id, mode: entry.mode, score: entry.score, total: entry.total, confidence_before: entry.before, confidence_after: after, helps: entry.helps, start_delay_s: Math.round(entry.startDelay * 10) / 10 });
    setDone({ entry, results });
  };

  if (done) return <Report lesson={lesson} {...done} />;

  const header = (
    <header className="lesson-head">
      <a className="icon" href="#/lectii" aria-label="Înapoi la lecții"><Icon name="back" /></a>
      <Title>{lesson.title}</Title>
    </header>
  );

  if (!session) return <>{header}<Intro lesson={lesson} /></>;
  if (spoken) return <>{header}<After lesson={lesson} onDone={finish} /></>;

  const total = lesson.parts.length + lesson.exercises.length + 1;
  const position = session.stage === "watch" ? session.index : session.stage === "practice" ? lesson.parts.length + session.index : total - 1;
  const names = { watch: `Partea ${session.index + 1} din ${lesson.parts.length}: ${lesson.parts[session.index]?.title.toLowerCase()}`, practice: `Exercițiul ${session.index + 1} din ${lesson.exercises.length}`, speak: "Conversația" };

  return (
    <>
      {header}
      {session.mode === "full" && <div className="progress"><p>{names[session.stage]}</p><Bar value={position / total} label="Progresul lecției" /></div>}
      {session.stage === "watch" && (
        <WatchPart key={session.index} lesson={lesson} part={session.index} onDone={() => {
          const more = session.index + 1 < lesson.parts.length;
          if (!more) track("native_app_dialogue_finished", { lesson_id: lesson.id });
          saveSession(lesson.id, more ? { ...session, index: session.index + 1 } : { ...session, stage: "practice", index: 0 });
        }} />
      )}
      {session.stage === "practice" && (
        <ExerciseCard key={session.index} lesson={lesson} exercise={lesson.exercises[session.index]} last={session.index + 1 === lesson.exercises.length} onDone={(result) => {
          const results = [...session.results, result];
          const more = session.index + 1 < lesson.exercises.length;
          if (!more) track("native_app_exercises_finished", { lesson_id: lesson.id, score: results.filter((item) => item.ok).length });
          saveSession(lesson.id, { ...session, results, stage: more ? "practice" : "speak", index: more ? session.index + 1 : 0 });
        }} />
      )}
      {session.stage === "speak" && <Conversation lesson={lesson} onDone={setSpoken} />}
    </>
  );
}

const segments: Record<Format, string> = { Dialog: "dialoguri scurte", Documentar: "episoade scurte", Povestire: "fragmente spuse de un narator", "Situație reală": "scene scurte" };

function Intro({ lesson }: { lesson: Lesson }) {
  const [before, setBefore] = useState(0);
  const start = (mode: Session["mode"]) => {
    saveSession(lesson.id, { mode, stage: mode === "full" ? "watch" : "speak", index: 0, results: [], before });
    track("native_app_lesson_started", { lesson_id: lesson.id, mode });
  };
  return (
    <div className="stack">
      <div className="stage"><Scene kind={lesson.scene} /></div>
      <p className="lead">{lesson.summary}</p>
      <p className="muted">{language(lesson.lang).name}, nivel {lesson.level}. {lesson.parts.length} {segments[lesson.format ?? "Dialog"]}, {lesson.exercises.length} exerciții și o conversație.</p>
      <section className="card">
        <Scale legend={`Cât de ușor ți-ar fi acum ${lesson.canDo}?`} low="m-aș bloca" high="m-aș descurca" value={before} onChange={setBefore} />
      </section>
      <div className="actions">
        <button type="button" className="primary" disabled={!before} onClick={() => start("full")}>Începe lecția</button>
        <button type="button" className="secondary" disabled={!before} onClick={() => start("speaking")}>Doar conversația</button>
      </div>
      {!before && <p className="note">Alege mai întâi o notă. La final o compari cu ce simți după conversație.</p>}
    </div>
  );
}

function WatchPart({ lesson, part, onDone }: { lesson: Lesson; part: number; onDone: () => void }) {
  const { quiz } = lesson.parts[part];
  const [asking, setAsking] = useState(false);
  const [picked, setPicked] = useState("");
  const right = picked === quiz.answer;
  const [options] = useState(() => [...quiz.options].sort((a, b) => a.localeCompare(b, "ro")));
  return (
    <div className="stack">
      <Player lesson={lesson} part={part} onFinished={() => setAsking(true)} />
      {!asking ? <button type="button" className="secondary" onClick={() => setAsking(true)}>Treci la întrebare</button> : (
        <section className="card">
          <h2>{quiz.question}</h2>
          <div className="options">
            {options.map((option) => <button key={option} type="button" className={`option ${picked === option ? (right ? "right" : "wrong") : ""}`} aria-pressed={picked === option} disabled={right} onClick={() => { setPicked(option); buzz(option === quiz.answer ? [15, 50, 25] : 60); }}>{option}</button>)}
          </div>
          <div role="status" className="verdict">{picked && <>{right && <Confetti />}<Buddy mood={right ? "happy" : "worried"} /><p>{right ? "Corect." : "Nu chiar. Reascultă și mai încearcă."}</p></>}</div>
        </section>
      )}
      {asking && <button type="button" className="primary" disabled={!right} onClick={onDone}>{part + 1 < lesson.parts.length ? "Partea următoare" : "Mergi la exerciții"}</button>}
    </div>
  );
}

function After({ lesson, onDone }: { lesson: Lesson; onDone: (after: number) => void }) {
  const [after, setAfter] = useState(0);
  return (
    <div className="stack">
      <section className="card">
        <Scale legend={`Cât de ușor ți-ar fi acum ${lesson.canDo}?`} low="m-aș bloca" high="m-aș descurca" value={after} onChange={setAfter} />
      </section>
      <button type="button" className="primary" disabled={!after} onClick={() => onDone(after)}>Vezi raportul</button>
    </div>
  );
}
