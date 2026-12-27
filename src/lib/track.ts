import { getState } from "./store";

const token = import.meta.env.VITE_POSTHOG_PROJECT_TOKEN?.trim();
const host = import.meta.env.VITE_POSTHOG_HOST?.trim();
export const isConfigured = Boolean(token && host?.startsWith("https://"));

const ID_KEY = "native-app:visitor";
let sessionId: string | undefined;
function visitorId() {
  sessionId ??= crypto.randomUUID();
  if (getState().consent !== "accepted") return sessionId;
  try {
    const saved = localStorage.getItem(ID_KEY);
    if (saved) return saved;
    localStorage.setItem(ID_KEY, sessionId);
  } catch { /* fără stocare */ }
  return sessionId;
}

async function post(event: string, properties: Record<string, unknown>) {
  if (!isConfigured) return false;
  try {
    const response = await fetch(`${new URL(host!).origin}/i/v0/e/`, {
      method: "POST", credentials: "omit", keepalive: true,
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(10000),
      body: JSON.stringify({
        api_key: token, event, distinct_id: visitorId(), timestamp: new Date().toISOString(),
        properties: { app: "native-app", $process_person_profile: false, $geoip_disable: true, ...properties },
      }),
    });
    return response.ok;
  } catch { return false; }
}

export type AppEvent =
  | "native_app_onboarded" | "native_app_lesson_started" | "native_app_dialogue_finished"
  | "native_app_exercises_finished" | "native_app_lesson_completed";

/** Doar cu acord. Numele și răspunsurile scrise sau dictate nu se trimit niciodată. */
export function track(event: AppEvent, properties: Record<string, string | number | undefined> = {}) {
  if (getState().consent === "accepted") void post(event, properties);
}

/** Trimis doar când persoana apasă explicit „Trimite”. */
export const sendFeedback = (properties: Record<string, unknown>) => post("native_app_feedback_sent", properties);
