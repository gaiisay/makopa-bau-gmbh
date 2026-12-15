import type { PostHog } from "posthog-js";
import { isPublicAnalyticsPath } from "./analytics-scope";
import {
  getConsent,
  initializeConsent,
  subscribeConsent,
  type ConsentChoices,
} from "./consent";

const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;
export const analyticsAvailable =
  process.env.NEXT_PUBLIC_POSTHOG_DISABLED !== "true" &&
  /^phc_[A-Za-z0-9_]+$/.test(key ?? "") &&
  host === "https://eu.i.posthog.com";
let instance: PostHog | undefined;
let loading = false;
let initialized = false;
let active: ConsentChoices | undefined;

function clearAnalyticsStorage() {
  if (!key) return;
  const prefix = `ph_${key}`;
  for (const kind of ["localStorage", "sessionStorage"] as const) {
    try {
      const storage = window[kind];
      for (const name of Object.keys(storage)) {
        if (name.startsWith(prefix) || name === `__ph_opt_in_out_${key}`)
          storage.removeItem(name);
      }
    } catch {
      /* Storage can be blocked. */
    }
  }
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.trim().split("=")[0];
    if (
      !name ||
      (!name.startsWith(prefix) && name !== `__ph_opt_in_out_${key}`)
    )
      continue;
    const expired = `${name}=; Max-Age=0; path=/; SameSite=Lax`;
    document.cookie = expired;
    const parts = location.hostname.split(".");
    for (let i = 0; i < parts.length - 1; i++) {
      document.cookie = `${expired}; domain=.${parts.slice(i).join(".")}`;
    }
  }
}
async function applyConsent() {
  if (!isPublicAnalyticsPath(location.pathname)) {
    instance?.opt_out_capturing();
    instance?.stopSessionRecording();
    return;
  }
  const consent = getConsent();
  if (
    instance &&
    active &&
    (active.analytics !== !!consent?.analytics ||
      active.replay !== !!consent?.replay)
  ) {
    // Stop before reloading: never reuse previous session buffers or event queues.
    instance.opt_out_capturing();
    instance.stopSessionRecording();
    clearAnalyticsStorage();
    window.location.reload();
    return;
  }
  if (!analyticsAvailable || (!consent?.analytics && !consent?.replay)) {
    clearAnalyticsStorage();
    return;
  }
  if (instance || loading) return;
  loading = true;
  try {
    const { default: posthog } = await import("posthog-js");
    // Consent may change while the SDK chunk downloads.
    const latest = getConsent();
    if (
      !isPublicAnalyticsPath(location.pathname) ||
      (!latest?.analytics && !latest?.replay)
    )
      return;
    active = latest;
    instance = posthog;
    posthog.init(key!, {
      api_host: host,
      defaults: "2026-01-30",
      persistence: "cookie",
      cookie_expiration: 180,
      cross_subdomain_cookie: false,
      secure_cookie: location.protocol === "https:",
      person_profiles: "never",
      ip: false,
      disable_capture_url_hashes: true,
      advanced_disable_feature_flags: true,
      capture_pageview: latest.analytics ? "history_change" : false,
      capture_pageleave: latest.analytics,
      autocapture: latest.analytics
        ? {
            element_attribute_ignorelist: ["value"],
            capture_copied_text: false,
          }
        : false,
      mask_all_text: true,
      mask_all_element_attributes: true,
      capture_exceptions: false,
      capture_performance: false,
      capture_heatmaps: false,
      capture_dead_clicks: false,
      disable_surveys: true,
      disable_session_recording: !latest.replay,
      enable_recording_console_log: false,
      session_recording: {
        maskAllInputs: true,
        // Public page copy stays readable; editable and sensitive text stays masked.
        maskTextSelector: ".ph-mask, [contenteditable]",
        blockSelector: ".ph-no-capture, iframe",
        recordHeaders: false,
        recordBody: false,
        recordCrossOriginIframes: false,
        captureCanvas: { recordCanvas: false },
      },
      before_send(event) {
        if (!isPublicAnalyticsPath(location.pathname)) return null;
        const allowed = getConsent();
        if (event?.event === "$snapshot") return allowed?.replay ? event : null;
        return allowed?.analytics ? event : null;
      },
    });
  } catch {
    instance = undefined;
    console.warn(
      "PostHog could not be initialized. The website remains usable.",
    );
  } finally {
    loading = false;
  }
}
export function initializeAnalyticsConsent() {
  if (!isPublicAnalyticsPath(location.pathname)) return;
  if (initialized) return;
  initialized = true;
  initializeConsent();
  if (
    !analyticsAvailable &&
    process.env.NEXT_PUBLIC_POSTHOG_DISABLED !== "true"
  ) {
    console.warn(
      "PostHog disabled: configure NEXT_PUBLIC_POSTHOG_KEY and NEXT_PUBLIC_POSTHOG_HOST (EU), or explicitly set NEXT_PUBLIC_POSTHOG_DISABLED=true.",
    );
  }
  subscribeConsent(() => {
    void applyConsent();
  });
  void applyConsent();
}
export function captureAnalyticsEvent(
  event: string,
  properties: Record<string, string>,
) {
  if (getConsent()?.analytics) instance?.capture(event, properties);
}
export function captureAnalyticsException(error: Error) {
  if (getConsent()?.analytics) instance?.captureException(error);
}
