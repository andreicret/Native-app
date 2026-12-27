import type { CSSProperties } from "react";
import type { Mood } from "../lib/props";
import { Critter } from "./Critter";

/** Vulpea Alex, care reacționează la ce face cursantul. */
export const Buddy = ({ mood }: { mood: Mood }) => (
  <svg key={mood} className={`buddy ${mood}`} viewBox="-98 -212 170 218" aria-hidden="true"><Critter species="fox" x={0} y={0} mood={mood} /></svg>
);

const colors = ["#f08a3c", "#2f9c95", "#ffd166", "#e4677a", "#7cc6e8"];
/** O singură rafală, pornită din mijlocul elementului părinte. */
export const Confetti = ({ count = 18 }: { count?: number }) => (
  <span className="confetti" aria-hidden="true">
    {Array.from({ length: count }, (_, index) => {
      const angle = Math.PI * (0.1 + (0.8 * index) / (count - 1));
      const reach = 90 + ((index * 47) % 70);
      return <i key={index} style={{ background: colors[index % colors.length], "--x": `${Math.cos(angle) * reach * 1.5}px`, "--y": `${-Math.sin(angle) * reach}px`, "--r": `${(index * 97) % 540}deg` } as CSSProperties} />;
    })}
  </span>
);

const still = matchMedia("(prefers-reduced-motion: reduce)");
/** O vibrație scurtă, doar pe telefoanele care o permit. */
export const buzz = (pattern: number | number[]) => { if (!still.matches) navigator.vibrate?.(pattern); };
