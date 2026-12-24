/* Zero-dependency PostHog Analytics client for Namma Veetu Dog Kitchen.
 * - Captures full UTM attribution (variant_a / variant_b / variant_c from IG Reels)
 * - Logs every event into window.__DOG_KITCHEN_EVENTS__ for local QA even without a key
 * - Sends events to PostHog /capture/ with keepalive when VITE_POSTHOG_KEY is configured
 */
import type { SaveData } from "./types";

const UID_KEY = "namma_veetu_ph_uid_v1";
const SESSION_KEY = "namma_veetu_ph_sid_v1";
const UTM_KEY = "namma_veetu_ph_utm_v1";
const MAX_DEBUG_EVENTS = 100;

const POSTHOG_KEY = (import.meta.env.VITE_POSTHOG_KEY ?? "").trim();
const POSTHOG_HOST = (
  (import.meta.env.VITE_POSTHOG_HOST ?? "https://us.i.posthog.com").trim() ||
  "https://us.i.posthog.com"
).replace(/\/+$/, "");

interface DebugEvent {
  event: string;
  properties: Record<string, unknown>;
  ts: string;
}

declare global {
  interface Window {
    __DOG_KITCHEN_EVENTS__?: DebugEvent[];
  }
}

let initialized = false;
let sessionStartMs = Date.now();
let superProps: Record<string, unknown> = {};

function makeId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function getDistinctId(): string {
  try {
    const existing = window.localStorage.getItem(UID_KEY);
    if (existing) return existing;
    const fresh = `dk_${makeId()}`;
    window.localStorage.setItem(UID_KEY, fresh);
    return fresh;
  } catch {
    return `dk_anon_${makeId()}`;
  }
}

function getSessionId(): string {
  try {
    const existing = window.sessionStorage.getItem(SESSION_KEY);
    if (existing) return existing;
    const fresh = `s_${makeId()}`;
    window.sessionStorage.setItem(SESSION_KEY, fresh);
    return fresh;
  } catch {
    return `s_${makeId()}`;
  }
}

function readAndPersistUtms(): Record<string, string> {
  const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
  let stored: Record<string, string> = {};
  try {
    const raw = window.sessionStorage.getItem(UTM_KEY);
    if (raw) stored = JSON.parse(raw) as Record<string, string>;
  } catch {
    stored = {};
  }

  try {
    const params = new URLSearchParams(window.location.search);
    let updated = false;
    for (const k of keys) {
      const val = params.get(k)?.trim();
      if (val) {
        stored[k] = val;
        updated = true;
      }
    }
    if (updated) {
      window.sessionStorage.setItem(UTM_KEY, JSON.stringify(stored));
    }
  } catch {
    /* ignore malformed URLs */
  }
  return stored;
}

function pushDebugEvent(event: string, properties: Record<string, unknown>, ts: string) {
  if (typeof window === "undefined") return;
  const list = window.__DOG_KITCHEN_EVENTS__ ?? [];
  list.push({ event, properties, ts });
  if (list.length > MAX_DEBUG_EVENTS) {
    list.splice(0, list.length - MAX_DEBUG_EVENTS);
  }
  window.__DOG_KITCHEN_EVENTS__ = list;
}

function sendPayload(payload: Record<string, unknown>, preferBeacon = false) {
  if (!POSTHOG_KEY) return;
  const url = `${POSTHOG_HOST}/capture/`;
  const body = JSON.stringify(payload);

  if (preferBeacon && typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
    try {
      const blob = new Blob([body], { type: "text/plain;charset=UTF-8" });
      if (navigator.sendBeacon(url, blob)) return;
    } catch {
      /* fallback to fetch */
    }
  }

  try {
    void fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => {
      /* never disrupt offline gameplay */
    });
  } catch {
    /* ignore network failures */
  }
}

export function track(event: string, props: Record<string, unknown> = {}, preferBeacon = false) {
  if (typeof window === "undefined") return;
  const ts = new Date().toISOString();
  const properties: Record<string, unknown> = {
    $current_url: window.location.href,
    $pathname: window.location.pathname,
    $session_id: getSessionId(),
    ...superProps,
    ...props,
  };

  pushDebugEvent(event, properties, ts);

  sendPayload(
    {
      api_key: POSTHOG_KEY,
      event,
      distinct_id: getDistinctId(),
      properties,
      timestamp: ts,
    },
    preferBeacon
  );
}

export function initAnalytics(save: SaveData) {
  if (typeof window === "undefined" || initialized) return;
  initialized = true;
  sessionStartMs = Date.now();

  const utms = readAndPersistUtms();
  superProps = {
    app: "namma_veetu_dog_kitchen",
    platform: "web_mvp",
    referrer: document.referrer || "direct",
    is_mobile: window.innerWidth <= 500,
    returning_player: save.scores.length > 0 || save.highestDay > 1,
    venue: save.venue,
    highest_day: save.highestDay,
    ...utms,
  };

  track("$pageview");
  track("app_opened");

  window.addEventListener("pagehide", () => {
    const sessionDurationSec = Number(((Date.now() - sessionStartMs) / 1000).toFixed(1));
    track("$pageleave", { session_duration_sec: sessionDurationSec }, true);
  });
}

export function identifyBetaLead(contact: string, source: "beta_modal" | "checkout_intent") {
  const cleaned = contact.trim();
  if (!cleaned) return;
  const contactType = cleaned.includes("@") && cleaned.includes(".") ? "email" : "instagram";
  const fromPurchaseIntent = source === "checkout_intent";
  const personProps = {
    beta_contact: cleaned,
    beta_contact_type: contactType,
    beta_source: source,
    from_purchase_intent: fromPurchaseIntent,
  };

  track("$identify", {
    $set: personProps,
  });
  track("beta_waitlist_submitted", personProps);
}
