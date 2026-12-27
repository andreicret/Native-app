import { useEffect, useRef, useState } from "react";
import { language } from "../content";
import type { Lesson } from "../content/types";
import { canDictate, dictate, say, voicesFor } from "../lib/speech";
import { update, useStore, type Result } from "../lib/store";
import { findSlips, missingNeeds } from "../lib/text";
import { Scene } from "./Scene";
import { Icon } from "./ui";

interface Message { from: "partner" | "me" | "coach"; text: string; ro?: string }
export interface SpokenReport { results: Result[]; helps: number; startDelay: number }

const MAX_TRIES = 2;

export function Conversation({ lesson, onDone }: { lesson: Lesson; onDone: (report: SpokenReport) => void }) {
  const { speaking, lang } = lesson;
  const speech = language(lang).speech;
  const { corrections } = useStore();
  const [turn, setTurn] = useState(0);
  const [messages, setMessages] = useState<Message[]>([{ from: "partner", text: speaking.turns[0].says, ro: speaking.turns[0].ro }]);
  const [text, setText] = useState("");
  const [help, setHelp] = useState(0);
  const [tries, setTries] = useState(0);
  const [first, setFirst] = useState("");
  const [translated, setTranslated] = useState(false);
  const [listening, setListening] = useState(false);
  const [talking, setTalking] = useState(false);
  const [error, setError] = useState("");
  const [report, setReport] = useState<SpokenReport>({ results: [], helps: 0, startDelay: 0 });
  const asked = useRef(performance.now());
  const delays = useRef<number[]>([]);
  const recognition = useRef<ReturnType<typeof dictate>>(undefined);
  const cancelVoice = useRef<() => void>(undefined);
  const bottom = useRef<HTMLDivElement>(null);
  const finished = turn >= speaking.turns.length;
  const current = speaking.turns[turn];

  // Timpul până la primul cuvânt arată ezitarea; se numără după ce partenerul termină.
  const speak = (line: string) => {
    cancelVoice.current?.();
    const voiced = voicesFor(speech).length > 0;
    asked.current = voiced ? Infinity : performance.now();
    setTalking(true);
    cancelVoice.current = say(line, speech, 0.95, "b", () => {
      setTalking(false);
      if (voiced) asked.current = performance.now();
    });
  };
  useEffect(() => {
    speak(speaking.turns[0].says);
    return () => { cancelVoice.current?.(); recognition.current?.abort(); };
  }, []);
  useEffect(() => { bottom.current?.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }, [messages, help]);

  const began = () => {
    if (delays.current[turn] !== undefined) return;
    delays.current[turn] = Math.max(0, performance.now() - asked.current) / 1000;
    if (!Number.isFinite(delays.current[turn])) delays.current[turn] = 0;
  };

  const toggleMic = () => {
    if (listening) return recognition.current?.stop();
    cancelVoice.current?.();
    setTalking(false);
    began();
    setError("");
    setListening(true);
    recognition.current = dictate(speech, { text: setText, error: setError, end: () => setListening(false) });
  };

  const submit = () => {
    const said = text.trim();
    if (!said || finished) return;
    recognition.current?.abort();
    setListening(false);
    setText("");
    setError("");
    const missing = missingNeeds(said, current);
    const slips = findSlips(said, speaking.slips);
    const added: Message[] = [{ from: "me", text: said }];
    if (corrections === "live") slips.forEach((slip) => added.push({ from: "coach", text: `Mai firesc: „${slip.better}” ${slip.why}` }));
    const attempt = tries + 1;
    const original = first || said;

    if (missing.length && attempt < MAX_TRIES) {
      setFirst(original);
      setTries(attempt);
      setMessages([...messages, ...added, { from: "coach", text: `Mai lipsește: ${missing.map((need) => need.label).join(" și ")}. ${current.hint}` }]);
      return;
    }

    const usedModel = help >= 2;
    const firstTry = attempt === 1 && missing.length === 0;
    const results: Result[] = [...report.results, {
      skill: "Vorbire", ok: firstTry && !usedModel && slips.length === 0, prompt: current.says, given: original, right: current.model,
      note: slips.length ? slips.map((slip) => `Mai firesc: „${slip.better}” ${slip.why}`).join(" ")
        : usedModel ? "Ai folosit exemplul. Data viitoare încearcă fără el."
        : firstTry ? "" : `Prima dată a lipsit: ${missingNeeds(original, current).map((need) => need.label).join(" și ") || "o parte din răspuns"}.`,
    }];
    if (missing.length) added.push({ from: "coach", text: `Mergem mai departe. Un răspuns posibil: „${current.model}”` });
    const next = speaking.turns[turn + 1];
    added.push(next ? { from: "partner", text: next.says, ro: next.ro } : { from: "partner", text: speaking.closing, ro: speaking.closingRo });
    setMessages([...messages, ...added]);
    const known = delays.current.filter((value) => value !== undefined);
    setReport({ results, helps: report.helps + Number(help > 0), startDelay: known.length ? known.reduce((sum, value) => sum + value, 0) / known.length : 0 });
    setTurn(turn + 1);
    setTries(0);
    setFirst("");
    setHelp(0);
    speak(next?.says ?? speaking.closing);
  };

  const answering = listening || (!talking && text !== "");
  const partnerLine = finished ? speaking.closingRo : current.ro;

  return (
    <div className="conversation">
      <div className="card task">
        <p><strong>Ce ai de făcut:</strong> {speaking.task}</p>
        <div className="row">
          <button type="button" className="text" aria-pressed={translated} onClick={() => setTranslated(!translated)}>{translated ? "Ascunde traducerea" : "Arată traducerea"}</button>
          <label>Corecturi <select value={corrections} onChange={(event) => update({ corrections: event.target.value as "end" | "live" })}>
            <option value="end">la final</option><option value="live">pe loc</option>
          </select></label>
        </div>
      </div>
      <ol className="chat" aria-live="polite">
        {messages.map((message, index) => (
          <li key={index} className={message.from}>
            <span className="who">{message.from === "me" ? "Tu" : message.from === "coach" ? "Indiciu" : speaking.partner}</span>
            <p lang={message.from === "coach" ? "ro" : lang}>{message.text}</p>
            {translated && message.ro && <p className="muted">{message.ro}</p>}
          </li>
        ))}
      </ol>
      <div className="stage companion">
        <Scene kind={lesson.scene} cast speaking={talking ? "b" : answering ? "a" : undefined}
          line={talking ? { who: "b", ro: partnerLine } : answering ? { who: "a" } : undefined} />
      </div>
      {finished ? (
        <button type="button" className="primary" onClick={() => onDone(report)}>Vezi raportul</button>
      ) : (
        <>
          {help > 0 && (
            <div className="hint" role="status">
              <p>{current.hint}</p>
              {help > 1 ? <p><strong lang={lang}>{current.model}</strong><br /><span className="muted">{current.modelRo}</span></p>
                : <button type="button" className="text" onClick={() => setHelp(2)}>Arată un exemplu</button>}
            </div>
          )}
          <form className="composer" onSubmit={(event) => { event.preventDefault(); submit(); }}>
            <label className="sr-only" htmlFor="reply">Răspunsul tău</label>
            <input id="reply" lang={lang} autoComplete="off" autoCorrect="off" spellCheck={false} value={text}
              placeholder={listening ? "Te ascult…" : `Răspunde în ${language(lang).name.toLowerCase()}`}
              onChange={(event) => { began(); setText(event.target.value); }} />
            {canDictate && <button type="button" className={`icon ${listening ? "on listening-mic" : ""}`} onClick={toggleMic} aria-label={listening ? "Oprește dictarea" : "Vorbește"}><Icon name={listening ? "stop" : "mic"} /></button>}
            <button type="submit" className="icon on" disabled={!text.trim()} aria-label="Trimite răspunsul"><Icon name="send" /></button>
          </form>
          <p className="error" role="alert">{error}</p>
          <div className="row">
            {help === 0 ? <button type="button" className="text" onClick={() => { began(); setHelp(1); }}>Am nevoie de un indiciu</button> : <span />}
            {voicesFor(speech).length > 0 && <button type="button" className="text" onClick={() => speak(current.says)}><Icon name="sound" /> Repetă întrebarea</button>}
          </div>
          <p className="note">
            Partenerul urmează un scenariu și verifică dacă ai transmis ideea, nu toată gramatica.
            {canDictate ? " La dictare, browserul poate trimite sunetul către serviciul lui de recunoaștere vocală." : " Browserul tău nu are dictare, așa că răspunzi în scris."}
          </p>
        </>
      )}
      <div ref={bottom} />
    </div>
  );
}
