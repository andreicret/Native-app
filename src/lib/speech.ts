const synth = typeof speechSynthesis === "undefined" ? undefined : speechSynthesis;

export const voicesFor = (lang: string) =>
  synth?.getVoices().filter((voice) => voice.lang.replace("_", "-").toLowerCase().startsWith(lang.slice(0, 2))) ?? [];

export function onVoices(listener: () => void) {
  synth?.addEventListener?.("voiceschanged", listener);
  return () => synth?.removeEventListener?.("voiceschanged", listener);
}

export const readingTime = (text: string, rate: number) => (1100 + text.length * 65) / rate;

/**
 * Rostește o replică și anunță finalul. Fără voce instalată, ține replica pe ecran cât se citește.
 * `at` primește poziția literei la care a ajuns vocea.
 */
export function say(text: string, lang: string, rate: number, who: "a" | "b" | "n", done: () => void, at?: (char: number) => void) {
  let finished = false;
  let ticker: ReturnType<typeof setInterval> | undefined;
  const stop = () => { finished = true; clearTimeout(timer); clearInterval(ticker); };
  const finish = () => { if (!finished) { stop(); done(); } };
  const voices = voicesFor(lang);
  const estimate = readingTime(text, rate);
  // Unele browsere nu emit mereu „end”, așa că dialogul are o limită de siguranță.
  const timer = setTimeout(finish, voices.length ? estimate * 2.5 + 2000 : estimate);

  // Pe multe telefoane vocea nu raportează cuvintele, așa că poziția se estimează până la primul semnal real.
  const follow = () => {
    if (!at || ticker || finished) return;
    const start = performance.now();
    at(0);
    ticker = setInterval(() => at(Math.min(text.length - 1, ((performance.now() - start) * rate) / 68)), 80);
  };

  if (synth && voices.length) {
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = voices[{ a: 0, b: 1, n: 2 }[who] % voices.length];
    utterance.lang = utterance.voice.lang;
    utterance.rate = rate;
    utterance.pitch = { a: 1.2, b: 0.85, n: 1 }[who];
    utterance.onstart = follow;
    utterance.onboundary = (event) => {
      if (finished || event.name === "sentence") return;
      // Un interval deja oprit rămâne în `ticker` și împiedică repornirea estimării.
      clearInterval(ticker);
      ticker ??= 0 as unknown as typeof ticker;
      at?.(event.charIndex);
    };
    utterance.onend = finish;
    utterance.onerror = () => { if (!finished) { clearTimeout(timer); setTimeout(finish, estimate); } };
    synth.speak(utterance);
  } else follow();
  return () => { stop(); synth?.cancel(); };
}

interface Recognition extends EventTarget {
  lang: string; interimResults: boolean;
  start(): void; stop(): void; abort(): void;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
}
const RecognitionClass = (globalThis as unknown as Record<string, (new () => Recognition) | undefined>);
export const canDictate = Boolean(RecognitionClass.SpeechRecognition ?? RecognitionClass.webkitSpeechRecognition);

export function dictate(lang: string, on: { text: (text: string) => void; error: (message: string) => void; end: () => void }) {
  const Class = (RecognitionClass.SpeechRecognition ?? RecognitionClass.webkitSpeechRecognition)!;
  const recognition = new Class();
  recognition.lang = lang;
  recognition.interimResults = true;
  recognition.onresult = (event) => on.text(Array.from(event.results, (result) => result[0].transcript).join(" "));
  recognition.onerror = ({ error }) => {
    if (error === "aborted") return;
    on.error(error === "not-allowed" || error === "service-not-allowed"
      ? "Microfonul este blocat. Permite accesul din setările browserului sau scrie răspunsul."
      : error === "no-speech" ? "Nu am auzit nimic. Mai încearcă o dată sau scrie răspunsul."
      : "Dictarea nu este disponibilă acum. Poți scrie răspunsul.");
  };
  recognition.onend = on.end;
  recognition.start();
  return recognition;
}
