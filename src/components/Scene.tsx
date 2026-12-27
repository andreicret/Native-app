import type { Lesson } from "../content/types";
import { handedOver, propsFor, type Prop } from "../lib/props";

/** Scenele preiau personajele din landing page; doar decorul diferă. */
type Who = "a" | "b";
interface Props {
  kind: Lesson["scene"];
  speaking?: Who;
  /** Replica arătată în balon; fără text, balonul arată că personajul formulează un răspuns. */
  line?: { who: Who; ro?: string };
}

export function Scene({ kind, speaking, line }: Props) {
  const items = line?.ro ? propsFor(line.ro) : [];
  const object = line?.ro ? handedOver(line.ro) : undefined;
  return (
    <svg viewBox="0 0 640 320" className="scene" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      {kind === "cafe" && <Cafe />}
      {kind === "street" && <Street />}
      {kind === "office" && <Office />}
      {kind === "hotel" && <Hotel />}
      {kind === "shop" && <Shop />}
      {kind === "station" && <Station />}
      <g className={`figure customer ${pose("a", speaking)}`}>
        <path d="M205 225L202 286H218M231 225L238 286H253" fill="none" stroke="#393939" strokeWidth="13" strokeLinecap="round" />
        <path d="M218 167C192 171 190 190 194 228H244L244 184Z" fill="#fff" stroke="#333" strokeWidth="3" />
        <path d="M223 165V179" stroke="#d3d3d3" strokeWidth="15" />
        <ellipse cx="224" cy="141" rx="26" ry="31" fill="#dedede" stroke="#333" strokeWidth="2.5" />
        <path d="M198 144C185 103 220 96 242 112L247 137L236 121C221 135 210 119 198 144Z" fill="#333" />
        <circle cx="231" cy="141" r="2.5" fill="#333" className="eye" />
        <path className="mouth" d="M233 156Q240 158 243 151" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" />
        <path className="customer-arm" d="M224 188Q240 213 275 208" fill="none" stroke="#dedede" strokeWidth="13" strokeLinecap="round" />
      </g>
      <g className={`figure barista ${pose("b", speaking)}`}>
        <path d="M413 228L408 276H383" fill="none" stroke="#555" strokeWidth="17" strokeLinecap="round" />
        <path d="M404 173Q435 173 437 204V229H389L389 188Z" fill="#777" stroke="#333" strokeWidth="3" />
        <path d="M403 170V184" stroke="#ddd" strokeWidth="14" />
        {kind === "cafe" && <path d="M396 178L387 224H427L418 178" fill="#e0e0e0" stroke="#333" strokeWidth="2" />}
        <ellipse cx="403" cy="145" rx="25" ry="30" fill="#eee" stroke="#333" strokeWidth="2.5" />
        <path d="M379 143C363 105 400 98 420 116L432 151L419 146L413 121C407 132 394 120 379 143Z" fill="#444" />
        <circle cx="394" cy="145" r="2.5" fill="#333" className="eye" />
        <path className="mouth" d="M384 157Q390 164 398 157" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" />
        <path className="barista-arm" d="M414 188Q387 209 355 207" fill="none" stroke="#eee" strokeWidth="13" strokeLinecap="round" />
      </g>
      {kind === "cafe" && <CafeFront />}
      {(kind === "hotel" || kind === "shop" || kind === "station") && <Counter />}
      {kind === "office" && <><rect x="262" y="222" width="110" height="10" rx="3" fill="#333" /><path d="M278 232V286M356 232V286" stroke="#333" strokeWidth="5" /><path d="M296 221H340L346 196H302Z" fill="#777" stroke="#333" strokeWidth="2" /></>}
      {line && <Bubble key={`${line.who}${line.ro}`} who={line.who} items={items} />}
      {line && object && <g key={`object${line.ro}`} className={`handover from-${line.who}`}><circle r="21" fill="#fff" stroke="#333" strokeWidth="2.5" /><Glyph name={object} x={-15} y={-15} size={30} /></g>}
    </svg>
  );
}

const pose = (who: Who, speaking?: Who) => (!speaking ? "" : speaking === who ? "talking" : "listening");

function Bubble({ who, items }: { who: Who; items: Prop[] }) {
  const center = who === "a" ? 224 : 403;
  const width = Math.max(1, items.length) * 48 + 16;
  return (
    <g className="bubble">
      <path d={`M${center - 9} 74L${center} 90L${center + 9} 74Z`} fill="#fff" stroke="#333" strokeWidth="2.5" strokeLinejoin="round" />
      <rect x={center - width / 2} y="18" width={width} height="57" rx="12" fill="#fff" stroke="#333" strokeWidth="2.5" />
      <path d={`M${center - 7} 74H${center + 7}`} stroke="#fff" strokeWidth="4" />
      {items.map((item, index) => <g key={item} className="glyph" style={{ animationDelay: `${0.15 + index * 0.35}s` }}><Glyph name={item} x={center - width / 2 + 12 + index * 48} y={27} size={40} /></g>)}
      {items.length === 0 && [-14, 0, 14].map((offset, index) => <circle key={offset} className="dot" style={{ animationDelay: `${index * 0.2}s` }} cx={center + offset} cy="47" r="4" fill="#333" />)}
    </g>
  );
}

const Glyph = ({ name, x, y, size }: { name: Prop; x: number; y: number; size: number }) => (
  <svg x={x} y={y} width={size} height={size} viewBox="0 0 32 32" fill="none" stroke="#222" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d={glyphs[name]} /></svg>
);

const glyphs: Record<Prop, string> = {
  coffee: "M6 13H22V20A6 6 0 0 1 16 26H12A6 6 0 0 1 6 20ZM22 15H24A3 3 0 0 1 24 21H22M11 9V5M17 9V5",
  milk: "M11 4H21V9L24 14V28H8V14L11 9ZM11 9H21M8 18H24M8 23H24",
  croissant: "M4 21C5 11 11 7 16 7S27 11 28 21C24 23 22 20 21 17C18 15 14 15 11 17C10 20 8 23 4 21ZM12 8L11 17M20 8L21 17",
  bread: "M7 15A5 5 0 0 1 9 6H23A5 5 0 0 1 25 15V26H7ZM12 12V20M17 12V20",
  money: "M16 4A12 12 0 1 0 16 28A12 12 0 1 0 16 4M21 11A6 6 0 1 0 21 21M9 14.5H17M9 18H17",
  card: "M3 8H29V24H3ZM3 13H29M7 19H13",
  receipt: "M8 4H24V28L20 25L16 28L12 25L8 28ZM12 10H20M12 15H20M12 20H16",
  bag: "M7 10H25L27 28H5ZM11 13V8A5 5 0 0 1 21 8V13",
  cup: "M8 9H24L22 28H10ZM6 9H26M9 16H23M18 9L20 3",
  train: "M8 4H24V22H8ZM8 14H24M12 18H12.1M20 18H20.1M10 22L6 28M22 22L26 28M8 26H24",
  left: "M26 27V16H7M13 9L6 16L13 23",
  straight: "M16 28V5M8 13L16 5L24 13",
  walk: "M17 4.5A1.5 1.5 0 1 0 17 7.5A1.5 1.5 0 1 0 17 4.5M16 11L14 19L19 23L20 29M14 19L10 28M16 11L10 14L9 18M16 11L20 15L24 16",
  bus: "M5 6H27V24H5ZM5 15H27M16 6V15M10 24V27M22 24V27M9 19.5H10M22 19.5H23",
  museum: "M4 12L16 4L28 12ZM7 12V24M13 12V24M19 12V24M25 12V24M4 27H28",
  clock: "M16 4A12 12 0 1 0 16 28A12 12 0 1 0 16 4M16 9V16L21 19",
  passport: "M7 4H25V28H7ZM16 9A4 4 0 1 0 16 17A4 4 0 1 0 16 9M12 22H20",
  key: "M10 10A6 6 0 1 0 10 22A6 6 0 1 0 10 10M16 16H29V21M24 16V20",
  bed: "M4 7V26M4 21H28V26M28 21V17A4 4 0 0 0 24 13H13V21M8 14.5A2 2 0 1 0 8 18.5A2 2 0 1 0 8 14.5",
  wifi: "M4 12A18 18 0 0 1 28 12M8 17A12 12 0 0 1 24 17M12 21.5A6 6 0 0 1 20 21.5M16 26H16.1",
  jacket: "M12 4L4 9V20H8V28H24V20H28V9L20 4L16 9ZM16 9V28M8 13V20M24 13V20",
  size: "M3 11H29V21H3ZM8 11V15M13 11V17M18 11V15M23 11V17",
  pin: "M16 29C10 21 7 17 7 12A9 9 0 0 1 25 12C25 17 22 21 16 29ZM16 9A3 3 0 1 0 16 15A3 3 0 1 0 16 9",
  laptop: "M7 7H25V21H7ZM3 25H29M13 11L10 14L13 17M19 11L22 14L19 17",
  calendar: "M5 7H27V27H5ZM5 13H27M11 4V9M21 4V9M11 20L15 23L21 17",
  alert: "M16 4L29 27H3ZM16 12V19M16 23H16.1",
  music: "M12 24V7L25 4V21M8.5 20.5A3.5 3.5 0 1 0 8.5 27.5A3.5 3.5 0 1 0 8.5 20.5M21.5 17.5A3.5 3.5 0 1 0 21.5 24.5A3.5 3.5 0 1 0 21.5 17.5",
  book: "M16 8C12 5 8 5 4 6V25C8 24 12 24 16 27C20 24 24 24 28 25V6C24 5 20 5 16 8ZM16 8V27",
  wave: "M11 17V8A2 2 0 0 1 15 8V15M15 14V6A2 2 0 0 1 19 6V15M19 14V8A2 2 0 0 1 23 8V20A8 8 0 0 1 9 23L6 17A2 2 0 0 1 9.500 15L11 17M26 5L28 8M5 8L7 5",
  question: "M11 11A5 5 0 1 1 18 15.500C16.500 16.500 16 17.500 16 20M16 25.500H16.1",
  heart: "M16 27C7 20 4 16 4 11.500A6 6 0 0 1 16 9A6 6 0 0 1 28 11.500C28 16 25 20 16 27Z",
  team: "M11 7A4 4 0 1 0 11 15A4 4 0 1 0 11 7M3 26C3 21 6 18 11 18S19 21 19 26M21 8A3.500 3.500 0 1 1 21 15M23 18C27 19 29 22 29 26",
  check: "M5 17L12 24L27 8",
  repeat: "M25 12A10 10 0 1 0 26 18M26 5V12H19",
  ticket: "M3 9H29V14A2.500 2.500 0 0 0 29 19V24H3V19A2.500 2.500 0 0 0 3 14ZM20 9V12M20 15V18M20 21V24",
};

const Cafe = () => (
  <><rect width="640" height="320" fill="#f5f5f5" />
      <path d="M0 266H640V320H0Z" fill="#e6e6e6" />
      <path d="M0 266H640M60 320L104 266M570 320L535 266" fill="none" stroke="#d0d0d0" strokeWidth="2" />
      <rect x="30" y="51" width="155" height="153" rx="48" fill="#dedede" stroke="#252525" strokeWidth="3" />
      <rect x="40" y="61" width="135" height="133" rx="38" fill="#fff" />
      <path d="M108 61V194M40 143H175" fill="none" stroke="#252525" strokeWidth="3" />
      <path d="M49 176H96M121 176H167" stroke="#ddd" strokeWidth="10" />
      <rect x="447" y="52" width="125" height="87" rx="4" fill="#282828" />
      <text x="510" y="84" textAnchor="middle" fill="#fff" fontSize="20" fontFamily="inherit">CAFÉ</text>
      <path d="M467 102H551M483 115H535" stroke="#aaa" strokeWidth="3" strokeLinecap="round" />
      <path d="M321 0V39" stroke="#333" strokeWidth="3" />
      <path d="M286 71C290 30 351 30 356 71Z" fill="#333" />
      <ellipse cx="321" cy="72" rx="35" ry="6" fill="#ddd" />
      <rect x="522" y="164" width="69" height="42" rx="6" fill="#777" />
      <rect x="530" y="173" width="38" height="20" rx="3" fill="#ddd" />
      <circle cx="579" cy="176" r="3" fill="#fff" />
      <path d="M586 196H605V204H586" fill="none" stroke="#333" strokeWidth="4" />
      <path d="M45 266L51 231H83L89 266Z" fill="#999" />
      <path d="M67 232V185M65 214C38 211 36 192 44 185C59 185 68 198 65 214M68 208C88 206 99 191 91 179C75 184 67 193 68 208" fill="#777" stroke="#555" strokeWidth="2" /></>
);

const Counter = () => (
  <g className="service-counter">
        <rect x="300" y="220" width="340" height="75" rx="2" fill="#c5c5c5" stroke="#333" strokeWidth="3" />
        <path d="M390 230V285M480 230V285M570 230V285" stroke="#aaa" strokeWidth="2" />
        <rect x="288" y="209" width="352" height="14" rx="4" fill="#333" />
      </g>
);

const CafeFront = () => (
  <><Counter />
      <g className="counter-coffee">
        <ellipse cx="333" cy="207" rx="25" ry="4" fill="#eee" />
        <path d="M318 185H346L342 203Q332 211 322 203Z" fill="#fff" stroke="#444" strokeWidth="2" />
        <path d="M346 188C362 185 360 201 345 198" fill="none" stroke="#444" strokeWidth="2" />
      </g>
  <g className="steam" fill="none" stroke="#aaa" strokeWidth="2.5" strokeLinecap="round">
        <path d="M328 178C318 169 337 167 328 158" />
        <path d="M338 178C328 169 347 167 338 158" />
      </g></>
);

const Street = () => (
  <>
    <rect width="640" height="320" fill="#f5f5f5" />
    <rect x="20" y="70" width="120" height="196" fill="#dedede" stroke="#333" strokeWidth="3" />
    <path d="M40 95H62V122H40ZM98 95H120V122H98ZM40 145H62V172H40ZM98 145H120V172H98ZM66 210H96V266H66Z" fill="#fff" stroke="#333" strokeWidth="2" />
    <path d="M455 118L540 72L625 118Z" fill="#c5c5c5" stroke="#333" strokeWidth="3" />
    <rect x="465" y="118" width="150" height="148" fill="#e6e6e6" stroke="#333" strokeWidth="3" />
    <path d="M490 140V266M523 140V266M557 140V266M590 140V266" stroke="#fff" strokeWidth="12" />
    <path d="M0 266H640V320H0Z" fill="#d6d6d6" />
    <path d="M20 296H90M130 296H200M240 296H310M350 296H420M460 296H530M570 296H640" stroke="#fff" strokeWidth="5" />
    <path d="M314 268V62" stroke="#333" strokeWidth="6" />
    <path d="M314 72H372L386 86L372 100H314ZM314 110H262L248 124L262 138H314Z" fill="#282828" />
    <path d="M328 86H364M272 124H302" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
  </>
);

const Office = () => (
  <>
    <rect width="640" height="320" fill="#f5f5f5" />
    <rect x="34" y="48" width="120" height="120" rx="4" fill="#fff" stroke="#252525" strokeWidth="3" />
    <path d="M94 48V168M34 108H154" stroke="#252525" strokeWidth="3" />
    <rect x="266" y="50" width="106" height="74" rx="4" fill="#fff" stroke="#333" strokeWidth="3" />
    <path d="M282 106V92M302 106V80M322 106V86M342 106V68" stroke="#777" strokeWidth="9" />
    <rect x="490" y="70" width="110" height="196" fill="#dedede" stroke="#333" strokeWidth="3" />
    <path d="M490 134H600M490 200H600" stroke="#333" strokeWidth="3" />
    <path d="M504 130V88M516 130V94M528 130V84M560 196V150M572 196V158M584 196V146M506 196V160M520 262V218M534 262V224" stroke="#777" strokeWidth="8" />
    <path d="M0 266H640V320H0Z" fill="#e6e6e6" />
  </>
);

const Room = () => <><rect width="640" height="320" fill="#f5f5f5" /><path d="M0 266H640V320H0Z" fill="#e6e6e6" /></>;

const Hotel = () => (
  <>
    <Room />
    <rect x="42" y="62" width="104" height="204" fill="#dedede" stroke="#333" strokeWidth="3" />
    <path d="M94 62V266" stroke="#333" strokeWidth="3" />
    <path d="M84 158V176M104 158V176" stroke="#333" strokeWidth="4" strokeLinecap="round" />
    <path d="M80 38H108L94 24Z" fill="#333" />
    <rect x="456" y="40" width="152" height="34" rx="4" fill="#282828" />
    <text x="532" y="64" textAnchor="middle" fill="#fff" fontSize="20" fontFamily="inherit">HOTEL</text>
    <rect x="456" y="88" width="152" height="104" fill="#dedede" stroke="#333" strokeWidth="3" />
    <path d="M456 140H608M494 88V192M532 88V192M570 88V192" stroke="#333" strokeWidth="2" />
    <path d="M475 100V122M551 100V122M589 152V174M513 152V174" stroke="#555" strokeWidth="6" strokeLinecap="round" />
    <path d="M322 209C322 190 350 190 350 209Z" fill="#777" stroke="#333" strokeWidth="2" /><path d="M336 194V189" stroke="#333" strokeWidth="4" />
  </>
);

const Shop = () => (
  <>
    <Room />
    <path d="M36 82H166M46 82V266M156 82V266" fill="none" stroke="#333" strokeWidth="4" />
    <path d="M60 98L74 90L88 98V168H60ZM94 98L108 90L122 98V180H94ZM128 98L140 90L152 98V160H128Z" fill="#fff" stroke="#333" strokeWidth="2.5" />
    <path d="M94 98L108 90L122 98V180H94Z" fill="#777" stroke="#333" strokeWidth="2.5" />
    <path d="M456 96H612M456 156H612" stroke="#333" strokeWidth="5" />
    <path d="M470 94V74H510V94ZM526 94V82H566V94ZM582 94V68H604V94ZM474 154V136H514V154ZM534 154V126H556V154ZM570 154V140H604V154Z" fill="#c5c5c5" stroke="#333" strokeWidth="2" />
  </>
);

const Station = () => (
  <>
    <Room />
    <circle cx="94" cy="102" r="42" fill="#fff" stroke="#252525" strokeWidth="4" />
    <path d="M94 76V102L114 112" fill="none" stroke="#252525" strokeWidth="4" strokeLinecap="round" />
    <path d="M40 232H150M50 232V266M140 232V266M40 204H150" stroke="#555" strokeWidth="7" />
    <rect x="452" y="46" width="160" height="112" rx="4" fill="#282828" />
    <path d="M468 70H500M468 92H500M468 114H500M468 136H500M514 70H570M514 92H556M514 114H574M514 136H550" stroke="#fff" strokeWidth="5" />
    <path d="M588 70H598M588 92H598M588 114H598M588 136H598" stroke="#999" strokeWidth="5" />
  </>
);
