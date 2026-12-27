import { useState } from "react";
import type { Lesson, Skill } from "../content/types";
import { getState, update, type HistoryEntry, type Result } from "../lib/store";
import { isConfigured, sendFeedback } from "../lib/track";
import { Scale, Title } from "./ui";

const payOptions = ["Da", "Poate, dacă ar avea mai multe lecții", "Nu"];

export function Report({ lesson, entry, results }: { lesson: Lesson; entry: HistoryEntry; results: Result[] }) {
  const review = results.filter((result) => !result.ok);
  const spoken = results.filter((result) => result.skill === "Vorbire");
  const change = entry.after - entry.before;
  return (
    <div className="stack">
      <Title>Ai terminat: {lesson.title.toLowerCase()}</Title>
      <p className="score"><strong>{entry.score} din {entry.total}</strong> răspunsuri potrivite din prima</p>
      <ul className="chips">
        {(Object.entries(entry.bySkill) as [Skill, [number, number]][]).map(([skill, [ok, total]]) => <li key={skill} className="chip static">{skill} {ok}/{total}</li>)}
      </ul>
      <FeedbackForm lesson={lesson} entry={entry} />
      <section className="card">
        <h2>Cum ai vorbit</h2>
        <p>Ai început să răspunzi după {entry.startDelay.toLocaleString("ro", { maximumFractionDigits: 1 })} s, în medie, și ai cerut indicii la {entry.helps} din {spoken.length} replici.</p>
        <p>Încrederea ta: {entry.before} → {entry.after} din 5{change > 0 ? ". Ți se pare mai ușor decât la început." : change < 0 ? ". Reia conversația când ai chef, fără indicii." : "."}</p>
      </section>
      {review.length > 0 && (
        <section className="card">
          <h2>De revăzut</h2>
          <ul className="review">
            {review.map((item, index) => (
              <li key={index}>
                <p className="muted" lang={lesson.lang}>{item.prompt}</p>
                {item.given !== item.right && <p>Tu: <span lang={lesson.lang}>{item.given}</span></p>}
                <p>{item.skill === "Vorbire" ? "Un exemplu" : "Potrivit"}: <strong lang={lesson.lang}>{item.right}</strong></p>
                {item.note && <p className="muted">{item.note}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}
      <section className="card">
        <h2>Expresii din lecție</h2>
        <dl className="words">{lesson.words.map((item) => <div key={item.word}><dt lang={lesson.lang}>{item.word}</dt><dd>{item.ro}</dd></div>)}</dl>
      </section>
      <div className="actions">
        <a className="primary" href="#/lectii">Alege altă lecție</a>
        <a className="secondary" href="#/">Înapoi acasă</a>
      </div>
    </div>
  );
}

function FeedbackForm({ lesson, entry }: { lesson: Lesson; entry: HistoryEntry }) {
  const [useful, setUseful] = useState(0);
  const [pay, setPay] = useState("");
  const [comment, setComment] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "local">("idle");
  // Întrebarea despre preț se pune o singură dată, nu după fiecare lecție.
  const [askPay] = useState(() => !getState().feedback.some((item) => item.pay));
  const message = comment.trim();

  const submit = async () => {
    setStatus("sending");
    const sent = await sendFeedback({
      useful: useful || undefined, pay: pay || undefined, comment: message || undefined,
      lesson_id: lesson.id, confidence_before: entry.before, confidence_after: entry.after,
    });
    update({ feedback: [...getState().feedback, { at: new Date().toISOString(), lessonId: lesson.id, useful, pay, comment: message, sent }] });
    setStatus(sent ? "sent" : "local");
  };

  if (status === "sent") return <p className="card opinion" role="status">Mulțumim! Am primit părerea ta.</p>;
  if (status === "local") return <p className="card opinion" role="status">Mulțumim! Părerea ta este salvată doar pe acest dispozitiv{isConfigured ? ", pentru că nu am putut-o trimite" : ""}. O poți descărca din Profil.</p>;
  return (
    <form className="card stack opinion" onSubmit={(event) => { event.preventDefault(); void submit(); }}>
      <h2>Cum ți s-a părut lecția?</h2>
      <Scale legend="Cât de mult te-ar ajuta într-o situație reală?" low="deloc" high="foarte mult" value={useful} onChange={setUseful} />
      <label>Ce ai vrea să ne transmiți?
        <textarea rows={3} maxLength={600} placeholder="Ce ți-a plăcut, ce te-a încurcat, ce lipsește…" value={comment} onChange={(event) => setComment(event.target.value)} />
      </label>
      {askPay && (
        <fieldset>
          <legend>Ai plăti 4,99 € pe lună pentru mai multe lecții ca aceasta?</legend>
          <div className="chips">{payOptions.map((option) => <button key={option} type="button" className="chip" aria-pressed={pay === option} onClick={() => setPay(pay === option ? "" : option)}>{option}</button>)}</div>
        </fieldset>
      )}
      <button type="submit" className="primary" disabled={!(useful || pay || message) || status === "sending"}>{status === "sending" ? "Se trimite…" : "Trimite părerea"}</button>
      <p className="note">Răspunzi doar la ce vrei.{isConfigured && " Primim părerea, lecția și notele de încredere, fără numele tău."}</p>
    </form>
  );
}
