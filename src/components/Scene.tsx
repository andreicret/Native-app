import type { Lesson } from "../content/types";

/** Scenele preiau personajele din landing page; doar decorul diferă. */
export function Scene({ kind, speaking }: { kind: Lesson["scene"]; speaking?: "a" | "b" }) {
  return (
    <svg viewBox="0 0 640 320" className="scene" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      {kind === "cafe" && <Cafe />}
      {kind === "street" && <Street />}
      {kind === "office" && <Office />}
      <g className={`figure customer ${speaking === "a" ? "talking" : ""}`}>
        <path d="M205 225L202 286H218M231 225L238 286H253" fill="none" stroke="#393939" strokeWidth="13" strokeLinecap="round" />
        <path d="M218 167C192 171 190 190 194 228H244L244 184Z" fill="#fff" stroke="#333" strokeWidth="3" />
        <path d="M223 165V179" stroke="#d3d3d3" strokeWidth="15" />
        <ellipse cx="224" cy="141" rx="26" ry="31" fill="#dedede" stroke="#333" strokeWidth="2.5" />
        <path d="M198 144C185 103 220 96 242 112L247 137L236 121C221 135 210 119 198 144Z" fill="#333" />
        <circle cx="231" cy="141" r="2.5" fill="#333" />
        <path className="mouth" d="M233 156Q240 158 243 151" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" />
        <path className="customer-arm" d="M224 188Q240 213 275 208" fill="none" stroke="#dedede" strokeWidth="13" strokeLinecap="round" />
      </g>
      <g className={`figure barista ${speaking === "b" ? "talking" : ""}`}>
        <path d="M413 228L408 276H383" fill="none" stroke="#555" strokeWidth="17" strokeLinecap="round" />
        <path d="M404 173Q435 173 437 204V229H389L389 188Z" fill="#777" stroke="#333" strokeWidth="3" />
        <path d="M403 170V184" stroke="#ddd" strokeWidth="14" />
        {kind === "cafe" && <path d="M396 178L387 224H427L418 178" fill="#e0e0e0" stroke="#333" strokeWidth="2" />}
        <ellipse cx="403" cy="145" rx="25" ry="30" fill="#eee" stroke="#333" strokeWidth="2.5" />
        <path d="M379 143C363 105 400 98 420 116L432 151L419 146L413 121C407 132 394 120 379 143Z" fill="#444" />
        <circle cx="394" cy="145" r="2.5" fill="#333" />
        <path className="mouth" d="M384 157Q390 164 398 157" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" />
        <path className="barista-arm" d="M414 188Q387 209 355 207" fill="none" stroke="#eee" strokeWidth="13" strokeLinecap="round" />
      </g>
      {kind === "cafe" && <CafeFront />}
      {kind === "office" && <><rect x="262" y="222" width="110" height="10" rx="3" fill="#333" /><path d="M278 232V286M356 232V286" stroke="#333" strokeWidth="5" /><path d="M296 221H340L346 196H302Z" fill="#777" stroke="#333" strokeWidth="2" /></>}
    </svg>
  );
}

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

const CafeFront = () => (
  <><g className="service-counter">
        <rect x="300" y="220" width="340" height="75" rx="2" fill="#c5c5c5" stroke="#333" strokeWidth="3" />
        <path d="M390 230V285M480 230V285M570 230V285" stroke="#aaa" strokeWidth="2" />
        <rect x="288" y="209" width="352" height="14" rx="4" fill="#333" />
      </g>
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
