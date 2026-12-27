const synth = typeof speechSynthesis === "undefined" ? undefined : speechSynthesis;

export const voicesFor = (lang: string) =>
  synth?.getVoices().filter((voice) => voice.lang.replace("_", "-").toLowerCase().startsWith(lang.slice(0, 2))) ?? [];

export function onVoices(listener: () => void) {
  synth?.addEventListener?.("voiceschanged", listener);
  return () => synth?.removeEventListener?.("voiceschanged", listener);
}

export const readingTime = (text: string, rate: number) => (1100 + text.length * 65) / rate;

/** Rostește o replică și anunță finalul. Fără voce instalată, ține replica pe ecran cât se citește. */
export function say(text: string, lang: string, rate: number, second: boolean, done: () => void) {
  let finished = false;
  const finish = () => { if (!finished) { finished = true; clearTimeout(timer); done(); } };
  const voices = voicesFor(lang);
  const estimate = readingTime(text, rate);
  // Unele browsere nu emit mereu „end”, așa că dialogul are o limită de siguranță.
  const timer = setTimeout(finish, voices.length ? estimate * 2.5 + 2000 : estimate);
  if (synth && voices.length) {
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = voices[second && voices.length > 1 ? 1 : 0];
    utterance.lang = utterance.voice.lang;
    utterance.rate = rate;
    utterance.pitch = second ? 0.85 : 1.1;
    utterance.onend = finish;
    utterance.onerror = () => { if (!finished) { clearTimeout(timer); setTimeout(finish, estimate); } };
    synth.speak(utterance);
  }
  return () => { finished = true; clearTimeout(timer); synth?.cancel(); };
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
