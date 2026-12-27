import type { Mood } from "../lib/props";

export const INK = "#3d2c2e";
export type Species = "fox" | "bear" | "cat" | "owl" | "panda" | "rabbit" | "dog";

interface Look { fur: string; light: string; ear: string; outfit: string; trim: string }
const looks: Record<Species, Look> = {
  fox: { fur: "#f08a3c", light: "#fff3e2", ear: "#5a3a33", outfit: "#2f9c95", trim: "#ffd166" },
  bear: { fur: "#a8734a", light: "#ecd0ae", ear: "#ecd0ae", outfit: "#f7f1e6", trim: "#4f7d57" },
  cat: { fur: "#8f98a8", light: "#f3f4f7", ear: "#f3b3b5", outfit: "#e4677a", trim: "#ffd166" },
  owl: { fur: "#8b6a58", light: "#f8e8cf", ear: "#6d5144", outfit: "#c79f78", trim: "#d64f4f" },
  panda: { fur: "#fffdf8", light: "#fffdf8", ear: "#453a43", outfit: "#7a3f58", trim: "#ffd166" },
  rabbit: { fur: "#f3dccb", light: "#fffaf4", ear: "#f3a9ac", outfit: "#8d7bd0", trim: "#ffe08a" },
  dog: { fur: "#e9bd7d", light: "#fff6e6", ear: "#a4683c", outfit: "#3f6fb5", trim: "#ffd166" },
};

interface Props { species: Species; x: number; y: number; scale?: number; flip?: boolean; state?: "talking" | "listening" | ""; mood?: Mood; holding?: "mic" | "sock" }

/** Personaj desenat din originea (0,0) aflată între tălpi, privind spre dreapta. */
export function Critter({ species, x, y, scale = 1, flip, state = "", mood = "calm", holding }: Props) {
  const look = looks[species];
  const shape = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      <ellipse cx="0" cy="0" rx="42" ry="6" fill="#3d2c2e" opacity=".14" />
      <g className={`critter ${species} ${state}`}>
        <Tail species={species} look={look} />
        <g {...shape} fill={species === "panda" ? look.ear : look.fur}>
          <path d="M-25 -34H-6V-6Q-6 -1 -14 -1H-25Q-31 -1 -30 -8ZM6 -34H25V-8Q32 -7 31 -1H12Q6 -1 6 -6Z" />
        </g>
        <Arm look={look} species={species} d="M-24 -74Q-42 -60 -36 -44" paw={[-36, -42]} />
        <path d="M-35 -26C-41 -70 -27 -94 0 -94S41 -70 35 -26Q0 -13 -35 -26Z" fill={look.outfit} {...shape} />
        <Clothes species={species} look={look} />
        <g className="arm">
          <Arm look={look} species={species} d="M24 -74Q46 -66 52 -50" paw={[53, -49]} />
          {holding === "mic" && <g {...shape}><path d="M55 -52L62 -74" stroke={INK} strokeWidth="7" /><circle cx="64" cy="-80" r="9" fill="#8a8f99" /></g>}
        </g>
        <g className="head">
          <Ears species={species} look={look} />
          <path d="M-55 -128C-57 -160 -32 -178 0 -178S57 -160 55 -128C53 -98 30 -82 0 -82S-53 -98 -55 -128Z" fill={look.fur} {...shape} />
          <Markings species={species} look={look} />
          <Face species={species} look={look} mood={mood} />
          {holding === "sock" && <g {...shape} strokeWidth="2.500"><path d="M12 -104L52 -96L50 -78L36 -80L26 -62Q14 -58 14 -70L24 -84L10 -90Z" fill="#7cc6e8" /><path d="M40 -98L38 -80M31 -100L28 -83" stroke="#fff" strokeWidth="5" /></g>}
        </g>
      </g>
    </g>
  );
}

const Arm = ({ look, species, d, paw }: { look: Look; species: Species; d: string; paw: [number, number] }) => (
  <g fill="none" strokeLinecap="round">
    <circle cx={paw[0]} cy={paw[1]} r="9.500" fill={species === "panda" ? look.ear : look.fur} stroke={INK} strokeWidth="3" />
    <path d={d} stroke={INK} strokeWidth="20" /><path d={d} stroke={look.outfit} strokeWidth="14" />
  </g>
);

function Tail({ species, look }: { species: Species; look: Look }) {
  const line = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round" as const };
  if (species === "fox") return <g className="tail"><path d="M-22 -28C-62 -10 -104 -44 -86 -98C-76 -78 -58 -84 -48 -64C-42 -54 -34 -50 -22 -50Z" fill={look.fur} {...line} /><path d="M-86 -98C-76 -78 -66 -82 -57 -74C-66 -64 -82 -62 -91 -72C-92 -80 -90 -89 -86 -98Z" fill={look.light} {...line} /></g>;
  if (species === "cat") return <g className="tail" fill="none" strokeLinecap="round"><path d="M-26 -30C-66 -22 -70 -58 -52 -74" stroke={INK} strokeWidth="17" /><path d="M-26 -30C-66 -22 -70 -58 -52 -74" stroke={look.fur} strokeWidth="11" /></g>;
  if (species === "dog") return <g className="tail" fill="none" strokeLinecap="round"><path d="M-28 -36Q-52 -42 -56 -64" stroke={INK} strokeWidth="17" /><path d="M-28 -36Q-52 -42 -56 -64" stroke={look.fur} strokeWidth="11" /></g>;
  if (species === "owl") return null;
  return <circle className="tail" cx="-38" cy="-34" r={species === "rabbit" ? 13 : 9} fill={species === "panda" ? look.fur : look.fur} {...line} />;
}

function Ears({ species, look }: { species: Species; look: Look }) {
  const line = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round" as const };
  switch (species) {
    case "fox": return <g {...line}><path d="M-50 -142Q-54 -184 -44 -203Q-18 -192 -8 -168ZM10 -168Q22 -192 46 -203Q56 -182 50 -140Z" fill={look.fur} /><path d="M-48 -178Q-48 -194 -44 -203Q-30 -197 -21 -186ZM23 -186Q32 -197 46 -203Q51 -193 51 -177Z" fill={look.ear} /></g>;
    case "cat": return <g {...line}><path d="M-51 -140Q-54 -176 -46 -196Q-24 -188 -8 -170ZM10 -170Q26 -188 48 -196Q56 -176 51 -140Z" fill={look.fur} /><path d="M-42 -158L-41 -182L-22 -170ZM24 -170L43 -182L43 -158Z" fill={look.ear} stroke="none" /></g>;
    case "rabbit": return <g {...line}><g className="ear"><path d="M-36 -160C-48 -190 -42 -212 -28 -212S-10 -190 -10 -166Z" fill={look.fur} /><path d="M-30 -168C-36 -188 -34 -202 -28 -202S-18 -188 -18 -170Z" fill={look.ear} stroke="none" /></g><path d="M12 -168C16 -196 28 -210 42 -204C60 -196 62 -176 58 -166C48 -178 42 -178 36 -160Z" fill={look.fur} /></g>;
    case "owl": return <path d="M-50 -146L-54 -192L-18 -172ZM18 -172L54 -192L50 -146Z" fill={look.fur} {...line} />;
    case "dog": return null;
    default: return <g {...line}><circle cx="-38" cy="-168" r="18" fill={species === "panda" ? look.ear : look.fur} /><circle cx="40" cy="-168" r="18" fill={species === "panda" ? look.ear : look.fur} />{species === "bear" && <g fill={look.ear} stroke="none"><circle cx="-38" cy="-168" r="9" /><circle cx="40" cy="-168" r="9" /></g>}</g>;
  }
}

function Markings({ species, look }: { species: Species; look: Look }) {
  switch (species) {
    case "fox": return <path d="M-53 -120C-34 -128 -14 -122 11 -134C28 -122 42 -128 53 -120C48 -97 28 -84 0 -84S-48 -97 -53 -120Z" fill={look.light} />;
    case "cat": return <path d="M2 -175V-160M-11 -173L-9 -162M15 -173L13 -162" stroke="#666f80" strokeWidth="5" strokeLinecap="round" />;
    case "panda": return <g fill={look.ear}><ellipse cx="-12" cy="-129" rx="15" ry="18" transform="rotate(24 -12 -129)" /><ellipse cx="35" cy="-129" rx="15" ry="18" transform="rotate(-24 35 -129)" /></g>;
    case "dog": return <g stroke={INK} strokeWidth="3" strokeLinejoin="round" fill={look.ear}><path d="M-34 -172C-66 -178 -76 -140 -66 -110C-50 -106 -44 -124 -44 -146ZM36 -172C68 -178 76 -140 68 -110C52 -106 46 -124 46 -146Z" /><ellipse cx="33" cy="-133" rx="17" ry="19" stroke="none" opacity=".55" /></g>;
    case "owl": return <g fill={look.light}><circle cx="-12" cy="-129" r="25" /><circle cx="35" cy="-129" r="25" /></g>;
    default: return null;
  }
}

function Face({ species, look, mood }: { species: Species; look: Look; mood: Mood }) {
  const y = -129;
  const pale = species === "panda" && mood === "happy" ? "#fff" : "#2b1d20";
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {species !== "fox" && species !== "owl" && <ellipse cx="11" cy="-107" rx="21" ry="15" fill={look.light} />}
      <g fill="#ff8f8f" opacity=".55"><ellipse cx="-31" cy="-109" rx="9" ry="6" /><ellipse cx="45" cy="-109" rx="7" ry="6" /></g>
      {[-12, 35].map((cx) => mood === "happy"
        ? <path key={cx} d={`M${cx - 9} ${y + 3}Q${cx} ${y - 11} ${cx + 9} ${y + 3}`} fill="none" stroke={pale} strokeWidth="4.500" />
        : <g key={cx} className="eye"><ellipse cx={cx} cy={y} rx="9" ry="11.500" fill="#2b1d20" /><circle cx={cx + 3} cy={y - 4.5} r="3.800" fill="#fff" /><circle cx={cx - 3} cy={y + 5} r="1.800" fill="#fff" /></g>)}
      <g stroke={INK} strokeWidth="3.500" fill="none">
        {mood === "worried" && <path d="M-21 -147L-6 -153M29 -153L44 -147" />}
        {mood === "curious" && <path d="M-20 -147Q-12 -151 -5 -147M27 -152Q35 -159 43 -153" />}
      </g>
      {species === "owl" ? (
        <g stroke={INK} strokeWidth="2.500"><path className="mouth" d="M5 -108Q11 -92 18 -108Z" fill="#d97a26" /><path d="M2 -110Q11 -126 21 -110Q11 -103 2 -110Z" fill="#f5a742" />
          <g fill="none" strokeWidth="3.500"><circle cx="-12" cy="-129" r="19" /><circle cx="35" cy="-129" r="19" /><path d="M7 -131Q11 -135 16 -131" /></g></g>
      ) : (
        <>
          <path className="smile" d={mood === "worried" ? "M4 -101Q11 -107 19 -101" : "M2 -107Q6 -100 11 -107Q17 -100 21 -107"} fill="none" stroke={INK} strokeWidth="3" />
          <g className="mouth"><path d="M1 -107Q11 -103 22 -107Q21 -90 11 -90Q2 -90 1 -107Z" fill="#8c2f3b" stroke={INK} strokeWidth="2.500" /><ellipse cx="11.500" cy="-94.500" rx="5.500" ry="3" fill="#ff8f8f" /></g>
          <path d="M4 -117Q11 -122 19 -117Q17 -109 11 -109T4 -117Z" fill={species === "cat" || species === "rabbit" ? "#e98088" : "#2b1d20"} />
          {species === "cat" && <path d="M-22 -105L-46 -109M-22 -99L-44 -96M44 -105L62 -109M44 -99L60 -96" stroke={INK} strokeWidth="2" />}
        </>
      )}
    </g>
  );
}

function Clothes({ species, look }: { species: Species; look: Look }) {
  const line = { stroke: INK, strokeWidth: 2.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  switch (species) {
    case "fox": return <g {...line}><path d="M-16 -44H20L17 -28H-13Z" fill="none" /><path d="M-6 -80V-66M12 -80V-68" stroke={look.trim} strokeWidth="4" /></g>;
    case "bear": return <g {...line}><path d="M-20 -72H22L30 -26Q0 -15 -28 -26Z" fill={look.trim} /><path d="M-20 -72L-24 -86M22 -72L26 -86" /><path d="M-8 -52H14V-38H-8Z" fill="#6b9a72" /></g>;
    case "cat": return <g {...line} fill={look.trim}><path d="M-30 -86Q0 -70 32 -86L30 -72Q0 -58 -28 -72Z" /><path d="M14 -68L26 -40L12 -38L4 -64Z" /></g>;
    case "owl": return <g {...line}><path d="M-20 -40Q-14 -32 -8 -40Q-2 -32 4 -40Q10 -32 16 -40M-14 -54Q-8 -46 -2 -54Q4 -46 10 -54" fill="none" stroke="#8b6a58" /><path d="M8 -76L-6 -84V-68ZM8 -76L22 -84V-68Z" fill={look.trim} /></g>;
    case "panda": return <g {...line}><path d="M-10 -86L8 -62L24 -86Z" fill="#fff" /><path d="M8 -78L-6 -86V-70ZM8 -78L22 -86V-70Z" fill={look.trim} /><circle cx="8" cy="-48" r="2" fill={look.trim} /><circle cx="8" cy="-34" r="2" fill={look.trim} /></g>;
    case "rabbit": return <g {...line}><path d="M-24 -84Q6 -20 30 -84" fill="none" stroke={INK} strokeWidth="7" /><path d="M-24 -84Q6 -20 30 -84" fill="none" stroke={look.trim} strokeWidth="4" /></g>;
    case "dog": return <g {...line}><path d="M-12 -86L8 -66L26 -86" fill="#fff" /><path d="M8 -68L1 -44L8 -34L15 -44Z" fill={look.trim} /></g>;
  }
}
