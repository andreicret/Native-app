import { useEffect, useRef, type ReactNode } from "react";
import { Buddy } from "./Cheer";

const paths = {
  play: "M8 5v14l11-7z", pause: "M7 5h4v14H7zM13 5h4v14h-4z",
  mic: "M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm6-3a6 6 0 0 1-12 0H4a8 8 0 0 0 7 7.9V22h2v-2.1A8 8 0 0 0 20 12z",
  back: "M15.5 5 8.5 12l7 7-1.5 1.5L5.5 12 14 3.5z", next: "M8.5 5l7 7-7 7L10 20.5 18.5 12 10 3.5z",
  sound: "M4 9v6h4l5 5V4L8 9zm12 .2v5.6a4 4 0 0 0 0-5.6z",
  send: "M3 20.5 22 12 3 3.5V10l12 2-12 2z", stop: "M7 7h10v10H7z",
};
export const Icon = ({ name }: { name: keyof typeof paths }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d={paths[name]} /></svg>
);

export const Bar = ({ value, label }: { value: number; label: string }) => (
  <div className="bar" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(value * 100)}>
    <span style={{ width: `${Math.min(1, value) * 100}%` }} />
  </div>
);

/** Primește focusul la schimbarea ecranului, ca să fie anunțat de cititoarele de ecran. */
export function Title({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => { ref.current?.focus({ preventScroll: true }); scrollTo(0, 0); }, []);
  return <h1 ref={ref} tabIndex={-1}>{children}</h1>;
}

export function Scale({ legend, low, high, value, onChange }: { legend: string; low: string; high: string; value: number; onChange: (value: number) => void }) {
  return (
    <fieldset className="scale">
      <legend><span>{legend}</span><Buddy mood={!value ? "curious" : value < 3 ? "worried" : value < 4 ? "calm" : "happy"} /></legend>
      <div>
        {[1, 2, 3, 4, 5].map((step) => (
          <button key={step} type="button" className={`chip ${step < value ? "below" : ""}`} aria-pressed={value === step} onClick={() => onChange(step)}>{step}</button>
        ))}
      </div>
      <p className="ends"><span>1 = {low}</span><span>5 = {high}</span></p>
    </fieldset>
  );
}
