import type { CaptureResult, PostHogConfig } from "posthog-js";

/** Programs that say who they are and that PostHog's own list lets through. */
const BOTS = ["360spider", "claude-agent", "claude-user", "chatgpt-user", "perplexity-user", "headlesschrome"];

/** Of the visits on phones, the share that is recorded. Recording is heavy on a phone, so it is a sample. */
const PHONE_REPLAY_SHARE = 1 / 3;

const PERSON_KEY = "jinia:person";
const REPLAY_KEY = "jinia:replay";

const remembered = (key: string) => {
  try { return sessionStorage.getItem(key); } catch { return null; }
};
const remember = (key: string, value: string) => {
  try { sessionStorage.setItem(key, value); } catch {}
};

/** The text of a WhatsApp message (name, address, phone) out of anything that carries the link. */
export const withoutMessage = (s: string) => s.replace(/((?:wa\.me|whatsapp\.com)\/[^\s?"'\\]*)\?[^\s"'\\]*/gi, "$1");

function clean(value: unknown): unknown {
  if (typeof value === "string") return withoutMessage(value);
  if (Array.isArray(value)) return value.map(clean);
  if (value && Object.getPrototypeOf(value) === Object.prototype) return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, clean(v)]));
  return value;
}

/** Last check on every event before it leaves the browser. Replays are masked by the recorder instead (see `session_recording`). */
export function beforeSend(event: CaptureResult | null): CaptureResult | null {
  if (!event || event.event === "$snapshot") return event;
  return { ...event, properties: clean(event.properties) as CaptureResult["properties"] };
}

/** One draw per visit, so a recorded visit is recorded on every page. */
function recordThisVisit() {
  if (!window.matchMedia("(pointer: coarse)").matches) return true;
  const drawn = remembered(REPLAY_KEY) ?? (Math.random() < PHONE_REPLAY_SHARE ? "yes" : "no");
  remember(REPLAY_KEY, drawn);
  return drawn === "yes";
}

export function posthogConfig(host: string): Partial<PostHogConfig> {
  return {
    api_host: host,
    defaults: "2026-08-30",
    capture_exceptions: true,
    debug: process.env.NODE_ENV === "development",
    custom_blocked_useragents: BOTS,
    before_send: beforeSend,
    disable_session_recording: !recordThisVisit(),
    // Everything typed is masked, and so is text marked `ph-mask`: the places where the site repeats what was typed.
    session_recording: { maskAllInputs: true, maskTextSelector: ".ph-mask" },
  };
}

/**
 * Runs `start` once a person shows up: the first mouse move, touch, wheel or key. Most of the "visits" from data centres open one page,
 * do nothing and leave, so they are never counted. A visit already known to be a person starts at once on its next pages.
 */
export function whenPerson(start: () => void) {
  if (remembered(PERSON_KEY)) return start();
  const signs = ["pointermove", "pointerdown", "touchstart", "wheel", "keydown"] as const;
  const seen = (e: Event) => {
    if (!e.isTrusted) return;
    signs.forEach((s) => window.removeEventListener(s, seen, true));
    remember(PERSON_KEY, "1");
    start();
  };
  signs.forEach((s) => window.addEventListener(s, seen, { capture: true, passive: true }));
}
