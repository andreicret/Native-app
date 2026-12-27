import type { ReactNode } from "react";
import { Critter, INK } from "./Critter";

const line = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** Poveștile nu au dialog: camera de filmat se mută pe obiectul din propoziția rostită. */
export function Story({ kind, at }: { kind: "room" | "coffee"; at?: string }) {
  if (kind === "coffee") {
    const Shot = shots[at ?? "cherry"];
    return <g key={at} className={at ? "shot" : ""}><Shot /></g>;
  }
  const [x, y, zoom] = views[at ?? "room"];
  const clamp = (value: number, size: number) => Math.min(0, Math.max(size - size * zoom, value));
  return <g className="camera" style={{ transform: `translate(${clamp(320 - x * zoom, 640)}px, ${clamp(160 - y * zoom, 320)}px) scale(${zoom})` }}><Room at={at} /></g>;
}

/** Centrul cadrului și apropierea, pentru fiecare obiect. */
const views: Record<string, [number, number, number]> = {
  room: [320, 160, 1], bed: [430, 165, 1.35], desk: [130, 140, 1.8], cup: [190, 160, 2.5], window: [312, 88, 1.9], under: [490, 245, 1.8], cat: [370, 230, 1.6],
};

export function Room({ at }: { at?: string }) {
  const later = at === "window" || at === "under" || at === "cat";
  const lit = (name: string) => (at === name ? "lit" : "");
  return (
    <>
      <rect width="640" height="320" fill="#ffe9cf" /><path d="M40 0V240M120 0V240M200 0V240M280 0V240M360 0V240M440 0V240M520 0V240M600 0V240" stroke="#fbdcb6" strokeWidth="14" />
      <rect y="240" width="640" height="80" fill="#cf9b6d" /><path d="M0 240H640" {...line} opacity=".4" />
      <ellipse cx="320" cy="290" rx="150" ry="22" fill="#e4677a" /><ellipse cx="320" cy="290" rx="112" ry="15" fill="#f7a9a8" />
      <g className={lit("window")} {...line}>
        <rect x="260" y="36" width="104" height="112" rx="8" fill={later ? "#8fa6bd" : "#aee3f5"} />
        {later ? <path className="rain" d="M280 52L274 68M304 46L298 62M330 54L324 70M350 48L344 64M284 88L278 104M312 84L306 100M340 92L334 108M296 116L290 132M326 120L320 136" stroke="#e8f4ff" /> : <circle cx="334" cy="66" r="15" fill="#ffd166" stroke="none" />}
        <path d="M262 146V124Q286 104 312 122Q338 106 362 126V146Z" fill="#7fb98a" stroke="none" />
        <rect x="260" y="36" width="104" height="112" rx="8" fill="none" strokeWidth="5" />
        {later ? <path d="M260 38L236 30V160L260 146ZM364 38L388 30V160L364 146Z" fill="#fff" fillOpacity=".75" /> : <path d="M312 38V146M262 92H362" />}
        <path d="M250 152H374" strokeWidth="8" stroke="#b5714a" />
      </g>
      <g {...line}><rect x="450" y="34" width="66" height="52" rx="5" fill="#fff" /><path d="M456 80L474 56L488 70L498 60L510 80Z" fill="#6aa86f" stroke="none" />
        <path d="M546 92H626" stroke="#b5714a" strokeWidth="8" /><path d="M556 86V56M568 86V62M580 86V52" stroke="#4f9d69" strokeWidth="9" /><path d="M594 86V66H616V86Z" fill="#e07a4f" /></g>
      <g className={lit("bed")} {...line}>
        <path d="M394 246H604V268H394Z" fill="#5a3f3c" />
        {at === "under" && <g className="eyes" stroke="none"><ellipse cx="474" cy="258" rx="6" ry="6" fill="#d9f56b" /><ellipse cx="494" cy="258" rx="6" ry="6" fill="#d9f56b" /><path d="M474 254V262M494 254V262" stroke={INK} strokeWidth="3" /></g>}
        <path d="M592 148Q592 134 606 134T620 148V276H592Z" fill="#b5714a" /><path d="M384 196H400V276H384Z" fill="#b5714a" />
        <path d="M398 204Q398 196 410 196H592V248H398Z" fill="#fff" /><path d="M398 208Q400 188 424 190H532V250H398Z" fill="#5fa8a0" /><path d="M420 206H424M452 224H456M484 206H488M512 230H516M440 238H444" stroke="#fff" strokeWidth="6" />
        <rect x="540" y="172" width="54" height="30" rx="13" fill="#fff" />
      </g>
      <g className={lit("desk")} {...line}>
        <path d="M44 188V274M216 188V274" stroke="#8a5638" strokeWidth="11" /><rect x="30" y="176" width="200" height="15" rx="5" fill="#b5714a" /><path d="M150 192H210V216H150Z" fill="#c98f5a" /><path d="M176 204H184" strokeWidth="5" />
        <path d="M52 96L104 128L84 146L38 124Z" fill="#fff3b0" stroke="none" opacity=".8" /><path d="M58 174V140L78 112" fill="none" strokeWidth="6" /><path d="M66 92Q94 88 104 112L76 128Q62 112 66 92Z" fill="#ffd166" /><path d="M42 175H76" strokeWidth="7" />
        <path d="M132 172Q116 158 96 166V150Q118 144 132 156Q146 144 168 150V166Q148 158 132 172Z" fill="#fff" /><path d="M132 156V172M106 157H120M144 157H158" strokeWidth="2" />
      </g>
      <g className={lit("cup")} {...line}><path d="M178 150H206V168Q204 175 192 175T178 168Z" fill="#e4677a" /><path d="M206 154Q218 154 214 164Q211 168 206 166" fill="none" /><Face x={191} y={161} size={0.55} /></g>
      <g className="steam" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round"><path d="M186 144C178 136 193 134 186 126" /><path d="M198 144C190 136 205 134 198 126" /></g>
      {at === "cat" && <g className="peek"><Critter species="cat" x={372} y={300} scale={0.62} holding="sock" mood="happy" /></g>}
    </>
  );
}

/** Fețe mici pentru obiecte și fructe. */
const Face = ({ x, y, size = 1 }: { x: number; y: number; size?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`} strokeLinecap="round"><g className="eye"><circle cx="-10" cy="0" r="4.500" fill="#2b1d20" stroke="none" /><circle cx="10" cy="0" r="4.500" fill="#2b1d20" stroke="none" /><circle cx="-8.500" cy="-1.500" r="1.600" fill="#fff" stroke="none" /><circle cx="11.500" cy="-1.500" r="1.600" fill="#fff" stroke="none" /></g>
    <path d="M-5 5Q0 11 5 5" fill="none" stroke="#2b1d20" strokeWidth="3" /><circle cx="-18" cy="6" r="4" fill="#ff8f8f" stroke="none" opacity=".7" /><circle cx="18" cy="6" r="4" fill="#ff8f8f" stroke="none" opacity=".7" /></g>
);
const Leaf = ({ x, y, turn, size = 1 }: { x: number; y: number; turn: number; size?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}><g className="leaf" {...line}><path d="M0 0C20 -34 70 -34 96 0C70 26 22 26 0 0Z" fill="#5aa469" /><path d="M8 0H82M30 0L42 -13M52 0L64 -11M34 0L46 11" fill="none" strokeWidth="2" opacity=".5" /></g></g>
);
const Bean = ({ x, y, turn = 0, size = 1, color, face }: { x: number; y: number; turn?: number; size?: number; color: string; face?: boolean }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`} {...line}><ellipse rx="40" ry="29" fill={color} /><path d="M-36 -8Q-12 -22 0 -15T36 -11" fill="none" opacity=".65" />{face && <Face x={0} y={4} />}</g>
);

const Sky = ({ color = "#c4e9f5" }: { color?: string }) => <rect width="640" height="320" fill={color} />;

const Plant = () => (
  <><Sky /><circle cx="530" cy="70" r="36" fill="#ffd166" /><path d="M0 250Q160 214 320 244T640 236V320H0Z" fill="#a8d08d" />
    <path d="M200 320Q214 262 320 262T440 320Z" fill="#8a5a3c" {...line} />
    <path d="M320 268C314 220 326 160 320 84" fill="none" stroke="#4a7c4e" strokeWidth="10" strokeLinecap="round" />
    <Leaf x={320} y={214} turn={-28} /><Leaf x={320} y={222} turn={-152} /><Leaf x={320} y={154} turn={-34} size={0.9} /><Leaf x={320} y={162} turn={-146} size={0.9} /><Leaf x={320} y={92} turn={-58} size={0.7} /><Leaf x={320} y={94} turn={-122} size={0.7} />
    <g {...line} fill="#e0483e"><circle cx="336" cy="196" r="12" /><circle cx="304" cy="190" r="12" /><circle cx="332" cy="138" r="11" /></g></>
);
export const Farm = () => (
  <><Sky color="#ffe1b5" /><circle className="sun" cx="320" cy="92" r="44" fill="#ffb347" />
    <path d="M0 176Q100 84 210 156Q320 90 430 150Q540 84 640 160V320H0Z" fill="#8fbf8a" /><path d="M0 212Q170 160 340 204T640 190V320H0Z" fill="#74ab72" /><path d="M0 256Q200 214 400 246T640 236V320H0Z" fill="#5c965f" />
    {[[80, 214], [170, 200], [490, 204], [580, 200], [30, 268], [120, 258], [300, 252], [540, 256], [620, 252]].map(([x, y]) => <g key={`${x}${y}`} {...line}><path className="leafy" d={`M${x - 26} ${y}Q${x - 34} ${y - 26} ${x - 10} ${y - 30}Q${x} ${y - 46} ${x + 12} ${y - 30}Q${x + 34} ${y - 24} ${x + 26} ${y}Z`} fill="#3f7d4b" /><path d={`M${x - 10} ${y - 12}h.1M${x + 6} ${y - 22}h.1M${x + 14} ${y - 8}h.1`} stroke="#ff6b5e" strokeWidth="8" /></g>)}</>
);
const Cherry = () => (
  <><Sky color="#dff3d8" /><path d="M-10 60C160 96 420 40 660 84" fill="none" stroke="#7a5238" strokeWidth="14" strokeLinecap="round" />
    <Leaf x={150} y={72} turn={150} size={1.2} /><Leaf x={450} y={66} turn={-30} size={1.2} /><Leaf x={500} y={76} turn={36} size={1.3} /><Leaf x={110} y={78} turn={52} size={1.1} />
    <g {...line}><path d="M250 78V120M325 74V146M400 70V112" fill="none" stroke="#4a7c4e" strokeWidth="6" />
      <g className="bounce"><circle cx="250" cy="156" r="42" fill="#e8574a" /><Face x={250} y={158} /></g><g className="bounce late"><circle cx="325" cy="188" r="48" fill="#d63c35" /><Face x={325} y={190} size={1.15} /></g><g className="bounce"><circle cx="402" cy="148" r="40" fill="#ee6a55" /><Face x={402} y={150} /></g></g></>
);
const Beans = () => (
  <><Sky color="#ffe3dc" /><g {...line}><circle cx="320" cy="164" r="116" fill="#d63c35" /><circle cx="320" cy="164" r="94" fill="#ffd9b8" /><path d="M320 48V22" stroke="#4a7c4e" strokeWidth="8" /></g><Leaf x={322} y={30} turn={-18} size={0.9} />
    <g className="bounce"><Bean x={276} y={164} turn={-90} size={1.15} color="#c9d99a" /></g><g className="bounce late"><Bean x={364} y={164} turn={90} size={1.15} color="#c9d99a" /></g><Face x={280} y={166} /><Face x={360} y={166} /></>
);
const heap = [[190, 250, -8], [270, 262, 12], [350, 256, -14], [430, 262, 8], [230, 206, 16], [312, 204, -6], [394, 208, 14], [270, 156, -12], [354, 156, 10], [312, 108, 0]] as const;
const Green = () => <><Sky color="#f4ecd2" /><ellipse cx="312" cy="286" rx="230" ry="20" fill="#d8c79a" />{heap.map(([x, y, turn], index) => <Bean key={index} x={x} y={y} turn={turn} size={1.05} color={index % 2 ? "#a9c77c" : "#bcd492"} face={index === 9 || index === 4 || index === 6} />)}</>;
const Roast = () => (
  <><Sky color="#ffd9a8" /><rect y="272" width="640" height="48" fill="#a8734a" />
    <g {...line}><path d="M206 272L236 200M434 272L404 200" strokeWidth="12" /><path className="flame" d="M280 272Q270 240 292 222Q296 242 310 230Q318 206 334 222Q352 238 360 272Z" fill="#ff8a3c" /><path className="flame" d="M302 272Q300 252 318 242Q336 256 336 272Z" fill="#ffd166" />
      <circle cx="320" cy="134" r="92" fill="#c0504d" /><circle cx="320" cy="134" r="70" fill="#4b3230" /></g>
    <g className="drum"><Bean x={292} y={104} turn={20} size={0.55} color="#c98f5a" face /><Bean x={350} y={112} turn={-30} size={0.55} color="#a86c3f" /><Bean x={346} y={164} turn={12} size={0.55} color="#8a5230" face /><Bean x={290} y={160} turn={-16} size={0.55} color="#b67a48" /><Bean x={320} y={136} turn={60} size={0.5} color="#975c36" /></g>
    <g className="steam" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round"><path d="M450 90C430 72 468 66 450 44" /><path d="M190 90C170 72 208 66 190 44" /></g></>
);
const Grind = () => (
  <><Sky color="#e3eef0" /><rect y="272" width="640" height="48" fill="#c98f5a" />
    <g {...line}><path d="M236 176H404L418 274H222Z" fill="#b5714a" /><path d="M284 222H356V256H284Z" fill="#e6b98a" /><circle cx="320" cy="239" r="5" fill="#ffd166" /><path d="M246 176Q250 104 320 104T394 176Z" fill="#e4677a" /></g>
    <Face x={320} y={150} size={1.2} />
    <g className="crank" {...line}><path d="M320 104V84H410" fill="none" strokeWidth="9" /><circle cx="412" cy="74" r="13" fill="#ffd166" /></g>
    <Bean x={196} y={262} size={0.45} color="#8a5230" /><Bean x={462} y={262} turn={-20} size={0.45} color="#8a5230" /><Bean x={500} y={264} turn={14} size={0.45} color="#975c36" face /></>
);
const Mug = () => (
  <><Sky color="#ffe6c4" /><rect y="250" width="640" height="70" fill="#c98f5a" /><ellipse cx="320" cy="270" rx="150" ry="18" fill="#fff" {...line} />
    <g {...line}><path d="M426 150Q486 148 474 196Q464 226 410 218" fill="none" strokeWidth="22" /><path d="M426 150Q486 148 474 196Q464 226 410 218" fill="none" stroke="#fff" strokeWidth="15" /><path d="M212 126H430Q430 262 370 266H272Q212 262 212 126Z" fill="#fff" /><ellipse cx="321" cy="128" rx="109" ry="20" fill="#7a4a30" /><path d="M321 138Q296 128 306 120Q316 116 321 124Q326 116 336 120Q346 128 321 138Z" fill="#f3d9b8" stroke="none" /></g>
    <Face x={320} y={196} size={2} />
    <g className="steam" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round"><path d="M280 96C258 74 302 66 280 38" /><path d="M322 96C300 74 344 66 322 38" /><path d="M364 96C342 74 386 66 364 38" /></g></>
);

const shots: Record<string, () => ReactNode> = { plant: Plant, farm: Farm, cherry: Cherry, beans: Beans, green: Green, roast: Roast, grind: Grind, mug: Mug };
export const places = [...Object.keys(views), ...Object.keys(shots)];
