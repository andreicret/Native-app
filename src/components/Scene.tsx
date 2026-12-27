import type { Lesson, Line } from "../content/types";
import { handedOver, moodOf, propsFor, type Prop } from "../lib/props";
import { Backdrop, Front } from "./Backdrops";
import { Critter, INK, type Species } from "./Critter";
import { Glyph } from "./Glyph";
import { Story } from "./Story";

type Kind = Lesson["scene"];
type Who = "a" | "b";
interface Props {
  kind: Kind;
  speaking?: Line["who"];
  /** Replica arătată în balon; fără text, balonul arată că personajul formulează un răspuns. */
  line?: { who: Line["who"]; ro?: string; at?: string };
  /** Poveștile nu au personaje decât în conversația de la final. */
  cast?: boolean;
}

/** Cursantul este mereu vulpea Alex; partenerul depinde de loc. */
const partner: Record<Kind, Species> = { cafe: "bear", street: "cat", office: "owl", hotel: "panda", shop: "rabbit", station: "dog", airport: "panda", room: "cat", coffee: "owl" };
export const isStory = (kind: Kind) => kind === "room" || kind === "coffee";

export function Scene({ kind, speaking, line, cast }: Props) {
  const story = isStory(kind) && !cast;
  const items = line?.ro ? propsFor(line.ro) : [];
  const object = line?.ro ? handedOver(line.ro) : undefined;
  const state = (who: Who) => (!speaking ? "" : speaking === who ? "talking" : "listening");
  const mood = (who: Who) => (line?.ro && line.who === who ? moodOf(line.ro) : "calm");
  const spot = line && line.who !== "n" ? { who: line.who, center: line.who === "a" ? 205 : 435 } : undefined;
  return (
    <svg viewBox="0 0 640 320" className="scene" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      {story ? <Story kind={kind as "room" | "coffee"} at={line?.at} /> : (
        <>
          <Backdrop kind={kind} />
          <Critter species={partner[kind]} x={435} y={284} flip state={state("b")} mood={mood("b")} holding={kind === "coffee" ? "mic" : undefined} />
          <Front kind={kind} />
          <Critter species="fox" x={205} y={298} state={state("a")} mood={mood("a")} />
        </>
      )}
      {line?.who === "n" && <Narrator />}
      {spot && line && <Bubble key={`${line.who}${line.ro}`} center={spot.center} items={items} />}
      {spot && line && object && <g key={`object${line.ro}`} className={`handover from-${spot.who}`}><circle r="22" fill="#fff" stroke={INK} strokeWidth="3" /><Glyph name={object} x={-15} y={-15} size={30} /></g>}
    </svg>
  );
}

const Narrator = () => (
  <g>
    <clipPath id="narrator"><circle cx="58" cy="262" r="46" /></clipPath>
    <circle cx="58" cy="262" r="46" fill="#ffd98a" />
    <g clipPath="url(#narrator)"><Critter species="owl" x={54} y={352} scale={0.68} state="talking" /></g>
    <circle cx="58" cy="262" r="46" fill="none" stroke="#fff" strokeWidth="5" />
  </g>
);

function Bubble({ center, items }: { center: number; items: Prop[] }) {
  const width = Math.max(1, items.length) * 46 + 16;
  return (
    <g className="bubble">
      <path d={`M${center - 9} 58L${center} 74L${center + 9} 58Z`} fill="#fff" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <rect x={center - width / 2} y="8" width={width} height="52" rx="18" fill="#fff" stroke={INK} strokeWidth="3" />
      <path d={`M${center - 7} 59H${center + 7}`} stroke="#fff" strokeWidth="5" />
      {items.map((item, index) => <g key={item} className="glyph" style={{ animationDelay: `${0.15 + index * 0.35}s` }}><Glyph name={item} x={center - width / 2 + 12 + index * 46} y={15} size={38} /></g>)}
      {items.length === 0 && [-14, 0, 14].map((offset, index) => <circle key={offset} className="dot" style={{ animationDelay: `${index * 0.2}s` }} cx={center + offset} cy="34" r="4.500" fill={INK} />)}
    </g>
  );
}
