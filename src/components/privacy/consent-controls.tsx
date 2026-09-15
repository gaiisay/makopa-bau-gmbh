"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { analyticsAvailable } from "@/lib/analytics";
import {
  DENIED,
  getConsent,
  getServerConsent,
  saveConsent,
  subscribeConsent,
  type ConsentChoices,
} from "@/lib/consent";

const OPEN_SETTINGS = "makopa:privacy-settings";
export function useConsent() {
  return useSyncExternalStore(subscribeConsent, getConsent, getServerConsent);
}
export function PrivacySettingsButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS))}
    >
      Datenschutzeinstellungen
    </button>
  );
}

function ConsentForm({
  initial,
  onClose,
  focus,
}: {
  initial: ConsentChoices;
  onClose: () => void;
  focus: boolean;
}) {
  const [choices, setChoices] = useState(initial);
  const [customizing, setCustomizing] = useState(focus);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (focus || customizing) heading.current?.focus();
  }, [focus, customizing]);
  const save = (value: ConsentChoices) => {
    saveConsent(value);
    onClose();
  };
  const buttonClass =
    "min-h-11 rounded-lg border border-[#1A3A63] bg-[#1A3A63] px-3 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#224B7A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#247C78]";
  return (
    <section
      aria-labelledby="privacy-heading"
      style={{ fontFamily: "var(--font-source-sans), sans-serif" }}
      className="ph-no-capture border-t-primary fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-[70] max-h-[calc(100dvh-1.5rem)] overflow-y-auto rounded-2xl border border-t-[3px] border-slate-200 bg-white text-slate-800 shadow-[0_12px_60px_-12px_rgba(26,58,99,0.28)] sm:inset-x-auto sm:bottom-6 sm:left-6 sm:w-[min(38rem,calc(100vw-3rem))]"
    >
      <div className="px-5 pt-5 pb-4 sm:px-7 sm:pt-6 sm:pb-5">
        <h2
          id="privacy-heading"
          ref={heading}
          tabIndex={-1}
          className="w-fit rounded-sm text-2xl leading-tight font-semibold tracking-tight text-[#1A3A63] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#247C78] sm:text-[1.75rem]"
        >
          {customizing
            ? "Ihre Datenschutzeinstellungen"
            : "Datenschutz nach Ihrer Wahl"}
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
          {customizing
            ? "Wählen Sie aus, welche Dienste Sie zulassen möchten. Ihre Auswahl speichern wir für 180 Tage."
            : "Mit Ihrer Zustimmung nutzen wir PostHog, um Besuche auszuwerten und Sitzungen mit maskierten Eingaben aufzuzeichnen. Google Maps zeigt Ihnen unseren Standort. Sie entscheiden, was Sie zulassen."}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-slate-500">
          Freiwillig und jederzeit über „Datenschutzeinstellungen“ widerrufbar.{" "}
          <Link
            href="/datenschutz"
            className="rounded-sm text-[#1A3A63] underline decoration-slate-300 underline-offset-3 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#247C78]"
          >
            Datenschutzerklärung
          </Link>
        </p>
      </div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (customizing) save(choices);
        }}
      >
        {customizing ? (
          <fieldset
            id="privacy-options"
            className="mx-5 border-t border-slate-200 sm:mx-7"
          >
            <legend className="sr-only">Optionale Dienste auswählen</legend>
            {(
              [
                [
                  "analytics",
                  "Besuche auswerten",
                  "PostHog (EU): Besuche, Seitenwechsel, Klicks und technische Fehler helfen uns, die Website zu verbessern.",
                  !analyticsAvailable,
                ],
                [
                  "replay",
                  "Sitzungen aufzeichnen",
                  "PostHog (EU): Seitenansichten, Mausbewegungen und Scrollen nachvollziehen. Öffentliche Seitentexte sind sichtbar, Ihre Eingaben werden maskiert.",
                  !analyticsAvailable,
                ],
                [
                  "maps",
                  "Google Maps anzeigen",
                  "Lädt die Karte auf der Kontaktseite. Google erhält dabei Ihre IP-Adresse; eine Verarbeitung in den USA ist möglich.",
                  false,
                ],
              ] as const
            ).map(([name, label, description, disabled]) => (
              <label
                key={name}
                className="flex cursor-pointer items-start justify-between gap-5 border-b border-slate-200 py-4 last:border-b-0 has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-60"
              >
                <span>
                  <span
                    id={`privacy-${name}-label`}
                    className="block text-base font-semibold text-[#1A3A63]"
                  >
                    {label}
                    {disabled ? " (derzeit nicht verfügbar)" : ""}
                  </span>
                  <span
                    id={`privacy-${name}-description`}
                    className="mt-1 block text-sm leading-relaxed text-slate-600"
                  >
                    {description}
                  </span>
                </span>
                <span className="relative mt-0.5 flex min-h-11 shrink-0 items-center">
                  <input
                    type="checkbox"
                    role="switch"
                    name={name}
                    aria-labelledby={`privacy-${name}-label`}
                    aria-describedby={`privacy-${name}-description`}
                    checked={!disabled && choices[name]}
                    disabled={disabled}
                    onChange={(event) =>
                      setChoices({ ...choices, [name]: event.target.checked })
                    }
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className="h-6 w-11 rounded-full bg-slate-500 p-0.5 peer-checked:bg-[#247C78] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-[#247C78] peer-checked:[&>span]:translate-x-5"
                  >
                    <span className="block h-5 w-5 rounded-full bg-white shadow-sm transition-transform motion-reduce:transition-none" />
                  </span>
                </span>
              </label>
            ))}
            <p className="pb-5 text-sm leading-relaxed text-slate-500">
              Das Speichern Ihrer Auswahl im Browser ist technisch notwendig.
            </p>
          </fieldset>
        ) : null}
        <div className="sticky bottom-0 border-t border-slate-200 bg-slate-50 px-5 py-4 sm:px-7 sm:py-5">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            <button
              type="button"
              className={buttonClass}
              onClick={() => save(DENIED)}
            >
              Alle ablehnen
            </button>
            {customizing ? (
              <button
                key="save"
                type="submit"
                className="order-last col-span-2 min-h-11 rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm font-semibold text-[#1A3A63] transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#247C78] sm:order-none sm:col-span-1"
              >
                Auswahl speichern
              </button>
            ) : (
              <button
                key="customize"
                type="button"
                className="order-last col-span-2 min-h-11 rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm font-semibold text-[#1A3A63] transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#247C78] sm:order-none sm:col-span-1"
                onClick={() => setCustomizing(true)}
              >
                Anpassen
              </button>
            )}
            <button
              type="button"
              className={buttonClass}
              onClick={() =>
                save({
                  analytics: analyticsAvailable,
                  replay: analyticsAvailable,
                  maps: true,
                })
              }
            >
              Alle akzeptieren
            </button>
          </div>
          {focus ? (
            <button
              type="button"
              onClick={onClose}
              className="mt-3 min-h-9 rounded-sm text-sm text-[#1A3A63] underline underline-offset-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#247C78]"
            >
              Ohne Änderung schließen
            </button>
          ) : null}
        </div>
      </form>
    </section>
  );
}

export function ConsentBanner() {
  const consent = useConsent();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(OPEN_SETTINGS, show);
    return () => window.removeEventListener(OPEN_SETTINGS, show);
  }, []);
  if (consent && !open) return null;
  return (
    <ConsentForm
      key={`${consent?.savedAt ?? "new"}-${open}`}
      initial={consent ?? DENIED}
      focus={open}
      onClose={() => setOpen(false)}
    />
  );
}
