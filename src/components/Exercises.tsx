import { useMemo, useState } from "react";
import { language } from "../content";
import type { Exercise, Lesson } from "../content/types";
import { say, voicesFor } from "../lib/speech";
import type { Result } from "../lib/store";
import { contextLine, isOrderRight, isVerbRight, shuffle } from "../lib/text";
import { Buddy, buzz, Confetti } from "./Cheer";
import { Icon } from "./ui";

const special: Record<string, string[]> = { de: ["ä", "ö", "ü", "ß"], fr: ["é", "è", "ê", "à", "ç"], it: ["à", "è", "é", "ì", "ò", "ù"], es: ["á", "é", "í", "ó", "ú", "ñ"], en: [] };
const prompts = { choice: "Alege cuvântul potrivit", verb: "Pune verbul la forma corectă", order: "Construiește propoziția" };

export function ExerciseCard({ lesson, exercise, last, onDone }: { lesson: Lesson; exercise: Exercise; last: boolean; onDone: (result: Result) => void }) {
  const [answer, setAnswer] = useState("");
  const [picked, setPicked] = useState<number[]>([]);
  const [result, setResult] = useState<Result>();
  const options = useMemo(() => exercise.type === "choice" ? shuffle(exercise.options) : [], [exercise]);
  const bank = useMemo(() => {
    if (exercise.type !== "order") return [];
    let mixed = shuffle(exercise.tokens);
    while (isOrderRight(mixed, exercise.answers)) mixed = shuffle(exercise.tokens);
    return mixed;
  }, [exercise]);

  const speech = language(lesson.lang).speech;
  const line = contextLine(lesson, exercise.context);
  const given = exercise.type === "order" ? picked.map((index) => bank[index]).join(" ") : answer.trim();
  const ready = exercise.type === "order" ? picked.length === bank.length : given !== "";
  const right = exercise.type === "choice" ? exercise.answer : exercise.answers[0];

  const check = () => {
    if (!ready || result) return;
    const ok = exercise.type === "choice" ? given === exercise.answer
      : exercise.type === "verb" ? isVerbRight(given, exercise.answers)
      : isOrderRight(picked.map((index) => bank[index]), exercise.answers);
    buzz(ok ? [15, 50, 25] : 60);
    setResult({ skill: exercise.skill, ok, prompt: exercise.sentence ?? exercise.ro, given, right, note: exercise.explain });
  };

  const [before, after] = exercise.sentence?.split("___") ?? [];

  return (
    <form className="stack" onSubmit={(event) => { event.preventDefault(); result ? onDone(result) : check(); }}>
      <section className="card">
        <p className="muted">{exercise.skill}: {prompts[exercise.type].toLowerCase()}{exercise.type === "verb" && <> <strong lang={lesson.lang}>({exercise.verb})</strong></>}</p>
        {exercise.type === "order" ? <p className="sentence">„{exercise.ro}”</p> : (
          <>
            <p className="sentence" lang={lesson.lang}>
              {before}
              {exercise.type === "verb" && !result
                ? <input className="gap" aria-label="Forma verbului" autoCapitalize="none" autoComplete="off" autoCorrect="off" spellCheck={false} value={answer} onChange={(event) => setAnswer(event.target.value)} />
                : <span className="gap">{result ? right : answer || "\u00a0"}</span>}
              {after}
            </p>
            <p className="muted">{exercise.ro}</p>
          </>
        )}
        {exercise.type === "choice" && (
          <div className="chips" role="group" aria-label="Variante" lang={lesson.lang}>
            {options.map((option) => (
              <button key={option} type="button" disabled={Boolean(result)} aria-pressed={answer === option}
                className={`chip ${result && option === right ? "right" : result && option === answer ? "wrong" : ""}`} onClick={() => setAnswer(option)}>{option}</button>
            ))}
          </div>
        )}
        {exercise.type === "verb" && !result && special[lesson.lang].length > 0 && (
          <div className="chips" role="group" aria-label="Litere speciale">
            {special[lesson.lang].map((letter) => <button key={letter} type="button" className="chip" onClick={() => setAnswer(answer + letter)}>{letter}</button>)}
          </div>
        )}
        {exercise.type === "order" && (
          <div lang={lesson.lang}>
            <div className="slots" role="group" aria-label="Propoziția ta">
              {picked.length === 0 && <span className="muted" lang="ro">Atinge cuvintele în ordinea potrivită</span>}
              {picked.map((index) => <button key={index} type="button" className="chip on" disabled={Boolean(result)} onClick={() => setPicked(picked.filter((item) => item !== index))}>{bank[index]}</button>)}
            </div>
            <div className="chips" role="group" aria-label="Banca de cuvinte">
              {bank.map((token, index) => <button key={index} type="button" className="chip" disabled={picked.includes(index)} onClick={() => setPicked([...picked, index])}>{token}</button>)}
            </div>
          </div>
        )}
      </section>

      {!result && voicesFor(speech).length > 0 && (
        <button type="button" className="text" onClick={() => say(line.text, speech, 0.85, line.who, () => {})}><Icon name="sound" /> Ascultă din nou propoziția</button>
      )}

      <div role="status">
        {result && (
          <div className={`feedback ${result.ok ? "right" : "wrong"}`}>
            {result.ok && <Confetti />}
            <Buddy mood={result.ok ? "happy" : "worried"} />
            <div><p><strong>{result.ok ? "Corect." : <>Răspunsul potrivit: <span lang={lesson.lang}>{right}</span></>}</strong></p>
            <p>{exercise.explain}</p></div>
          </div>
        )}
      </div>
      <button type="submit" className="primary" disabled={!ready}>{!result ? "Verifică răspunsul" : last ? "Mergi la conversație" : "Exercițiul următor"}</button>
    </form>
  );
}
