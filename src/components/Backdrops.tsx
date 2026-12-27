import type { ReactNode } from "react";
import type { Lesson } from "../content/types";
import { INK } from "./Critter";
import { Farm, Room } from "./Story";

const line = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export function Backdrop({ kind }: { kind: Lesson["scene"] }) {
  switch (kind) {
    case "cafe": return <Cafe />;
    case "street": return <Street />;
    case "office": return <Office />;
    case "hotel": return <Hotel />;
    case "shop": return <Shop />;
    case "station": return <Station />;
    case "airport": return <Airport />;
    case "room": return <Room />;
    case "coffee": return <Farm />;
  }
}

/** Ce stă între privitor și partener: tejgheaua sau biroul. */
export function Front({ kind }: { kind: Lesson["scene"] }) {
  if (kind === "cafe") return <><Counter top="#b5714a" side="#e6b98a" /><Cup /></>;
  if (kind === "hotel") return <><Counter top="#6b4a7a" side="#c9a7d6" /><g {...line}><path d="M330 236C330 216 360 216 360 236Z" fill="#ffd166" /><path d="M345 220V214" strokeWidth="5" /></g></>;
  if (kind === "shop") return <Counter top="#3f8f8a" side="#a9dbd3" />;
  if (kind === "station") return <Counter top="#35588f" side="#a9c4ea" />;
  if (kind === "airport") return <Counter top="#2d5f8a" side="#bcdcf0" />;
  if (kind === "office") return <g {...line}><path d="M296 246H640V260H296Z" fill="#c98f5a" /><path d="M316 260V306M600 260V306" strokeWidth="7" /><path d="M320 246H372L380 212H328Z" fill="#7f8ea3" /><circle cx="350" cy="229" r="4" fill="#fff" stroke="none" /></g>;
  return null;
}

const Counter = ({ top, side }: { top: string; side: string }) => (
  <g {...line}><path d="M322 246H660V330H322Z" fill={side} /><path d="M400 262V310M480 262V310M560 262V310" opacity=".25" /><rect x="310" y="235" width="350" height="15" rx="6" fill={top} /></g>
);

const Cup = () => (
  <><g {...line}><path d="M330 212H362L358 232Q346 240 334 232Z" fill="#fff" /><path d="M362 216Q376 216 370 227Q366 230 360 228" fill="none" /></g>
    <g className="steam" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round"><path d="M340 204C330 195 349 193 340 184" /><path d="M352 204C342 195 361 193 352 184" /></g></>
);

const Wall = ({ wall, floor, children }: { wall: string; floor: string; children: ReactNode }) => (
  <><rect width="640" height="320" fill={wall} /><rect y="258" width="640" height="62" fill={floor} /><path d="M0 258H640" stroke={INK} strokeWidth="3" opacity=".3" />{children}</>
);

const Pot = ({ x }: { x: number }) => (
  <g {...line} transform={`translate(${x} 0)`}><path className="leafy" d="M0 236C-30 232 -30 204 -20 196C-4 202 2 216 0 236C4 206 18 192 30 196C34 214 20 232 0 236C-8 210 -4 188 2 178C12 190 10 214 0 236Z" fill="#6aa86f" /><path d="M-20 234H20L14 266H-14Z" fill="#e07a4f" /></g>
);

const Cafe = () => (
  <Wall wall="#ffe6c4" floor="#d9a676">
    <g {...line}>
      <rect x="22" y="44" width="116" height="128" rx="50" fill="#bfe6f2" /><path d="M80 46V170M24 116H136" />
      <path d="M12 42H148L138 74Q127 84 116 74Q104 84 92 74Q80 84 68 74Q56 84 44 74Q33 84 22 74Z" fill="#e4677a" />
      <rect x="506" y="38" width="116" height="84" rx="8" fill="#3c5a49" /><path d="M524 88H604M536 104H592" stroke="#dff0e0" />
      <path d="M498 176H640" stroke="#b5714a" strokeWidth="9" /><path d="M514 170V148H538V170ZM548 170V142H566V170ZM578 170V152H606V170Z" fill="#fff" />
      <path d="M320 0V34" /><path d="M286 70C290 28 350 28 354 70Z" fill="#ffd166" />
    </g>
    <text x="564" y="72" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="700" fontFamily="inherit">CAFÉ</text>
    <Pot x={52} />
  </Wall>
);

const Cloud = ({ x, y }: { x: number; y: number }) => <path className="cloud" d={`M${x} ${y}Q${x} ${y - 18} ${x + 20} ${y - 16}Q${x + 28} ${y - 34} ${x + 48} ${y - 20}Q${x + 72} ${y - 24} ${x + 72} ${y}Z`} fill="#fff" />;

const Street = () => (
  <>
    <rect width="640" height="320" fill="#c4e9f5" /><Cloud x={150} y={60} /><Cloud x={400} y={44} />
    <g {...line}>
      <path d="M14 96L74 54L134 96V262H14Z" fill="#f7b98b" /><path d="M6 98L74 48L142 98" fill="none" stroke="#c4553f" strokeWidth="11" />
      <path d="M34 116H60V146H34ZM88 116H114V146H88ZM34 168H60V198H34Z" fill="#fff6d6" /><path d="M82 262V196Q98 178 114 196V262Z" fill="#7d5a8c" />
      <path d="M500 118L570 76L640 118Z" fill="#f3cf7a" /><path d="M510 118H640V262H510Z" fill="#fff1cf" /><path d="M530 128V256M560 128V256M590 128V256M620 128V256" stroke="#e3bd74" strokeWidth="11" />
      <path d="M320 262V76" strokeWidth="8" /><path d="M322 84H384L398 98L384 112H322Z" fill="#4f9d69" /><path d="M318 122H262L248 136L262 150H318Z" fill="#e4677a" /><path d="M338 98H374M276 136H304" stroke="#fff" strokeWidth="5" />
    </g>
    <rect y="260" width="640" height="60" fill="#b9b3c4" /><path d="M0 262H640" stroke={INK} strokeWidth="3" opacity=".4" /><path d="M20 304H90M130 304H200M240 304H310M350 304H420M460 304H530M570 304H640" stroke="#fff" strokeWidth="5" />
  </>
);

const Office = () => (
  <Wall wall="#dfe9f7" floor="#c7b49e">
    <g {...line}>
      <rect x="18" y="40" width="112" height="112" rx="8" fill="#bfe6f2" /><path d="M74 40V152M18 96H130" />
      <rect x="264" y="82" width="112" height="78" rx="6" fill="#fff" /><path d="M284 144V126M306 144V112M328 144V120M350 144V100" stroke="#e4677a" strokeWidth="11" />
      <path d="M520 60H626V258H520Z" fill="#c98f5a" /><path d="M520 124H626M520 190H626" />
      <path d="M534 122V80M548 122V88M562 122V76M600 188V144M586 188V150M540 188V146" stroke="#4f9d69" strokeWidth="10" /><path d="M576 122V86M590 122V80M556 188V152M540 256V212M556 256V218" stroke="#f3a33c" strokeWidth="10" />
    </g>
    <Pot x={52} />
  </Wall>
);

const Hotel = () => (
  <Wall wall="#f4dfea" floor="#b98aa6">
    <g {...line}>
      <rect x="24" y="60" width="104" height="198" rx="6" fill="#cfd6e2" /><path d="M76 60V258M66 160V180M86 160V180" /><path d="M62 44H90L76 28Z" fill="#ffd166" />
      <rect x="506" y="26" width="126" height="36" rx="10" fill="#6b4a7a" />
      <rect x="506" y="82" width="126" height="104" rx="6" fill="#d9a676" /><path d="M506 134H632M548 82V186M590 82V186" /><path d="M527 98V118M611 98V118M569 150V170" stroke="#ffd166" strokeWidth="7" />
      <path d="M320 0V28" /><path d="M292 60Q292 28 320 28T348 60Z" fill="#ffd98a" />
    </g>
    <text x="569" y="52" textAnchor="middle" fill="#fff" fontSize="21" fontWeight="700" fontFamily="inherit">HOTEL</text>
  </Wall>
);

const Shop = () => (
  <Wall wall="#e1f3ec" floor="#cfae94">
    <g {...line}>
      <path d="M10 76H136M18 76V258M128 76V258" fill="none" strokeWidth="5" />
      <path d="M26 92L42 82L58 92V170H26Z" fill="#e4677a" /><path d="M58 92L74 82L90 92V184H58Z" fill="#4b4453" /><path d="M90 92L105 82L120 92V160H90Z" fill="#ffd166" />
      <path d="M506 90H640M506 160H640" stroke="#b5714a" strokeWidth="8" />
      <path d="M518 86V58H552V86ZM562 86V70H596V86ZM604 86V52H628V86Z" fill="#8d7bd0" /><path d="M516 156V132H550V156ZM558 156V120H584V156ZM594 156V136H628V156Z" fill="#f7b98b" />
      <path d="M286 26H356V60H286Z" fill="#fff" /><path d="M300 44H342" stroke="#e4677a" strokeWidth="6" />
    </g>
  </Wall>
);

const Station = () => (
  <Wall wall="#d8e6f7" floor="#a9a6b8">
    <g {...line}>
      <circle cx="72" cy="92" r="42" fill="#fff" /><path d="M72 66V92L90 102" fill="none" strokeWidth="5" />
      <path d="M12 224H132M22 224V258M122 224V258M12 196H132" stroke="#b5714a" strokeWidth="10" />
      <rect x="500" y="40" width="130" height="112" rx="8" fill="#2f3b52" /><path d="M516 64H546M516 86H546M516 108H546M516 130H546" stroke="#fff" strokeWidth="5" /><path d="M560 64H612M560 86H596M560 108H606M560 130H590" stroke="#ffd166" strokeWidth="5" />
    </g>
  </Wall>
);

const Airport = () => (
  <Wall wall="#d9eef8" floor="#b7bfd0">
    <g {...line}>
      <rect x="14" y="26" width="280" height="120" rx="10" fill="#a9dcf2" /><path d="M108 26V146M202 26V146" opacity=".5" />
      <g className="plane"><path d="M50 98C80 74 150 74 178 78C194 82 194 96 176 98Z" fill="#fff" /><path d="M56 94L40 66L60 68L84 84ZM108 92L96 122L112 120L142 94Z" fill="#e4677a" /><path d="M112 85H114M128 84H130M144 84H146" strokeWidth="5" /></g>
      <rect x="506" y="40" width="126" height="44" rx="8" fill="#ffd166" />
      <path d="M545 72V56H593V72ZM560 56V50H578V56" fill="#fff" />
      <path d="M-10 226H150V258H-10Z" fill="#59606e" />
    </g>
    <g className="belt" {...line}><path d="M6 226V194H52V226ZM20 194V184H38V194" fill="#e07a4f" /><path d="M78 226V200H122V226ZM92 200V190H108V200" fill="#8d7bd0" /></g>
  </Wall>
);
