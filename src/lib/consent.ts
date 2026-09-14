export const CONSENT_KEY = "makopa-privacy-v1";
export const CONSENT_DAYS = 180;
const MAX_AGE = CONSENT_DAYS * 24 * 60 * 60 * 1000;

export type ConsentChoices = {
  analytics: boolean;
  replay: boolean;
  maps: boolean;
};
export type Consent = ConsentChoices & { version: 1; savedAt: number };
export const DENIED: ConsentChoices = {
  analytics: false,
  replay: false,
  maps: false,
};

let current: Consent | null = null;
let initialized = false;
let expirationTimer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();

export function parseConsent(
  raw: string | null,
  now = Date.now(),
): Consent | null {
  if (!raw) return null;
  try {
    const value: unknown = JSON.parse(raw);
    if (typeof value !== "object" || value === null) return null;
    if (!("version" in value) || value.version !== 1) return null;
    if (!("savedAt" in value) || typeof value.savedAt !== "number") return null;
    if (
      !Number.isFinite(value.savedAt) ||
      value.savedAt > now ||
      now - value.savedAt >= MAX_AGE
    )
      return null;
    if (!("analytics" in value) || typeof value.analytics !== "boolean")
      return null;
    if (!("replay" in value) || typeof value.replay !== "boolean") return null;
    if (!("maps" in value) || typeof value.maps !== "boolean") return null;
    return {
      version: 1,
      savedAt: value.savedAt,
      analytics: value.analytics,
      replay: value.replay,
      maps: value.maps,
    };
  } catch {
    return null;
  }
}

function readStoredConsent() {
  try {
    return parseConsent(localStorage.getItem(CONSENT_KEY));
  } catch {
    return null;
  }
}
function emit() {
  for (const listener of listeners) listener();
}
function scheduleExpiration() {
  clearTimeout(expirationTimer);
  if (!current) return;
  // Browser timers cannot exceed a signed 32-bit millisecond delay.
  const remaining = current.savedAt + MAX_AGE - Date.now();
  expirationTimer = setTimeout(
    () => {
      if (current && Date.now() - current.savedAt >= MAX_AGE) {
        current = null;
        try {
          localStorage.removeItem(CONSENT_KEY);
        } catch {
          /* Storage can be blocked. */
        }
        emit();
      } else {
        scheduleExpiration();
      }
    },
    Math.min(Math.max(remaining, 0), 2_147_483_647),
  );
}
export function initializeConsent() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;
  current = readStoredConsent();
  scheduleExpiration();
  window.addEventListener("storage", (event) => {
    if (event.key !== CONSENT_KEY && event.key !== null) return;
    current = readStoredConsent();
    scheduleExpiration();
    emit();
  });
}
export function getConsent() {
  return current;
}
export function getServerConsent() {
  return null;
}
export function subscribeConsent(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
export function saveConsent(choices: ConsentChoices) {
  initializeConsent();
  current = { ...choices, version: 1, savedAt: Date.now() };
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(current));
  } catch {
    // The choice still applies to this page when browser storage is unavailable.
  }
  scheduleExpiration();
  emit();
}
