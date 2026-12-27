import { useEffect, useRef, useState } from "react";
import { language } from "../content";
import type { Lesson } from "../content/types";
import { onVoices, say, voicesFor } from "../lib/speech";
import { Scene } from "./Scene";
import { Icon } from "./ui";

type Captions = "both" | "original" | "none";

export function Player({ lesson, part, onFinished }: { lesson: Lesson; part: number; onFinished: () => void }) {
  const { lines } = lesson.parts[part];
  const speech = language(lesson.lang).speech;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [captions, setCaptions] = useState<Captions>("both");
  const [slow, setSlow] = useState(false);
  const [hasVoice, setHasVoice] = useState(() => voicesFor(speech).length > 0);
  const [spoken, setSpoken] = useState(-1);
  const finished = useRef(onFinished);
  finished.current = onFinished;

  useEffect(() => onVoices(() => setHasVoice(voicesFor(speech).length > 0)), [speech]);

  useEffect(() => {
    if (!playing) return;
    const line = lines[index];
    setSpoken(-1);
    let pause: ReturnType<typeof setTimeout> | undefined;
    const cancel = say(line.text, speech, slow ? 0.7 : 0.95, line.who, () => {
      pause = setTimeout(() => {
        if (index < lines.length - 1) return setIndex(index + 1);
        setPlaying(false);
        setEnded(true);
        finished.current();
      }, 350);
      setSpoken(line.text.length);
    }, setSpoken);
    return () => { cancel(); clearTimeout(pause); };
  }, [playing, index, slow, lines, speech]);

  const toggle = () => {
    if (!playing && ended) { setIndex(0); setEnded(false); }
    setPlaying(!playing);
  };
  const jump = (target: number) => { setEnded(false); setIndex(target); setPlaying(true); };
  const line = lines[index];

  return (
    <div className="player">
      <div className="stage">
        <Scene kind={lesson.scene} speaking={playing ? line.who : undefined} line={playing ? line : undefined} />
        {playing && line.word && <span key={index} className="tag" lang={lesson.lang}>{line.word}</span>}
        {!playing && (
          <button type="button" className="big-play" onClick={toggle} aria-label={ended ? "Redă din nou" : "Pornește"}><Icon name="play" /></button>
        )}
      </div>
      <div className="captions" aria-live="off">
        {captions !== "none" && <Karaoke text={line.text} lang={lesson.lang} at={playing ? spoken : line.text.length} />}
        {captions === "both" && <p>{line.ro}</p>}
        {captions === "none" && <p>Subtitrările sunt oprite.</p>}
      </div>
      <div className="controls">
        <button type="button" className="icon" onClick={toggle} aria-label={playing ? "Pauză" : "Redă"}><Icon name={playing ? "pause" : "play"} /></button>
        <div className="ticks" role="group" aria-label="Replici">
          {lines.map((item, position) => (
            <button key={item.text} type="button" aria-label={`Replica ${position + 1} din ${lines.length}`} aria-current={position === index}
              className={position <= index ? "past" : ""} onClick={() => jump(position)}><span /></button>
          ))}
        </div>
        <button type="button" className="text" aria-pressed={slow} onClick={() => setSlow(!slow)}>Mai rar</button>
        <label className="sr-only" htmlFor="captions">Subtitrări</label>
        <select id="captions" value={captions} onChange={(event) => setCaptions(event.target.value as Captions)}>
          <option value="both">Ambele limbi</option>
          <option value="original">Doar {language(lesson.lang).name.toLowerCase()}</option>
          <option value="none">Fără subtitrări</option>
        </select>
      </div>
      {!hasVoice && <p className="note">Browserul tău nu are o voce pentru {language(lesson.lang).name.toLowerCase()}, așa că lecția rulează doar cu subtitrări.</p>}
    </div>
  );
}

/** Cuvintele deja rostite sunt negre, cel curent este marcat, restul așteaptă în gri. */
function Karaoke({ text, lang, at }: { text: string; lang: string; at: number }) {
  let offset = 0;
  return (
    <p lang={lang} className="karaoke">
      {text.split(/(\s+)/).map((part, index) => {
        const start = offset;
        offset += part.length;
        if (!part.trim()) return part;
        return <span key={index} className={at < start ? "ahead" : at < offset ? "now" : ""}>{part}</span>;
      })}
    </p>
  );
}
