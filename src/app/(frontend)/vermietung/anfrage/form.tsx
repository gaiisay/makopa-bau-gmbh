"use client";

import Link from "next/link";
import { useState, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { ButtonLink, buttonLinkVariants } from "@/components/site/button-link";
import { contact } from "@/lib/site-data";
import type { Outcome } from "@/lib/inquiry";
import { submitInquiry } from "./action";

const input =
  "mt-2 block w-full min-w-0 rounded-none bg-white border border-line-strong px-3 py-3 text-base font-normal focus-visible:outline-2 focus-visible:outline-teal-dark";
const group = "grid min-w-0 gap-5 sm:grid-cols-2";
const errors = {
  invalid:
    "Bitte prüfen Sie Zeitraum, Menge, Telefonnummer und die übrigen Angaben.",
  unavailable:
    "Dieses Angebot ist nicht mehr verfügbar. Wählen Sie ein anderes Gerät oder beschreiben Sie Ihren Bedarf.",
  limit: "Zu viele Anfragen. Bitte versuchen Sie es in 15 Minuten erneut.",
  failed:
    "Der Versand konnte nicht bestätigt werden. Bitte kontaktieren Sie uns direkt.",
};

export function InquiryForm({
  options,
  initial,
  missing,
  today,
  preview,
  enabled,
}: {
  options: { id: number; label: string }[];
  initial: string;
  missing: boolean;
  today: string;
  preview: boolean;
  enabled: boolean;
}) {
  const [article, setArticle] = useState(initial);
  const [delivery, setDelivery] = useState(false);
  const [from, setFrom] = useState(today);
  const [busy, setBusy] = useState(false);
  const [outcome, setOutcome] = useState<Outcome>();
  const feedback = useRef<HTMLDivElement>(null);
  const done = outcome === "sent" || outcome === "noReceipt";
  return (
    <div className="ph-no-capture grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)] lg:gap-20">
      <div className="min-w-0">
        {done ? null : (
          <form
            className="space-y-10 text-[15px] font-semibold"
            onSubmit={async (e) => {
              e.preventDefault();
              if (busy) return;
              const data = new FormData(e.currentTarget);
              setBusy(true);
              setOutcome(undefined);
              try {
                setOutcome(await submitInquiry(data));
              } catch {
                setOutcome("failed");
              } finally {
                setBusy(false);
                requestAnimationFrame(() => feedback.current?.focus());
              }
            }}
          >
            {preview && (
              <p className="border-teal bg-paper border-l-[3px] p-4 font-normal">
                {enabled
                  ? "Vorschau mit echtem E-Mail-Versand."
                  : "Vorschau ohne E-Mail-Versand. Sie können das Formular mit Beispieldaten testen."}
              </p>
            )}
            <fieldset className={group}>
              <legend className="heading-card mb-6 text-2xl">
                Gerät und Mietzeitraum
              </legend>
              {missing && !article && (
                <p className="sm:col-span-2">
                  Das gewählte Gerät ist nicht verfügbar. Beschreiben Sie bitte
                  Ihren Bedarf.
                </p>
              )}
              <label className="min-w-0 sm:col-span-2">
                Mietgerät
                <select
                  className={input}
                  name="article"
                  value={article}
                  onChange={(e) => setArticle(e.target.value)}
                >
                  <option value="">Allgemeine Anfrage</option>
                  {options.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="min-w-0">
                Von
                <input
                  type="date"
                  name="from"
                  min={today}
                  required
                  className={input}
                  onChange={(e) => setFrom(e.target.value || today)}
                />
              </label>
              <label className="min-w-0">
                Bis
                <input
                  type="date"
                  name="until"
                  min={from}
                  required
                  className={input}
                />
              </label>
              <label>
                Stückzahl
                <input
                  type="number"
                  name="quantity"
                  defaultValue="1"
                  min={1}
                  max={99999}
                  required
                  className={input}
                />
              </label>
              <label>
                Übergabe
                <select
                  className={input}
                  name="method"
                  onChange={(e) => setDelivery(e.target.value === "delivery")}
                >
                  <option value="pickup">Abholung</option>
                  <option value="delivery">Lieferung</option>
                </select>
              </label>
              {delivery && (
                <label className="sm:col-span-2">
                  Lieferort
                  <input
                    name="location"
                    className={input}
                    required
                    maxLength={200}
                    placeholder="PLZ und Ort der Baustelle"
                  />
                </label>
              )}
            </fieldset>
            <fieldset className={group}>
              <legend className="heading-card mb-6 text-2xl">
                Ihre Kontaktdaten
              </legend>
              <label className="sm:col-span-2">
                Vor- und Nachname
                <input
                  name="name"
                  autoComplete="name"
                  className={input}
                  required
                  maxLength={120}
                />
              </label>
              <label>
                E-Mail-Adresse
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  className={input}
                  required
                  maxLength={254}
                />
              </label>
              <label>
                Telefonnummer
                <input
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  className={input}
                  required
                  minLength={5}
                  maxLength={40}
                />
              </label>
              <label className="sm:col-span-2">
                {article ? "Nachricht (optional)" : "Was möchten Sie mieten?"}
                <textarea
                  name="message"
                  rows={4}
                  maxLength={2000}
                  className={input}
                  required={!article}
                />
              </label>
            </fieldset>
            <input
              hidden
              tabIndex={-1}
              autoComplete="off"
              name="website"
              defaultValue=""
            />
            <div>
              <p className="text-ink-muted mb-5 text-sm font-normal">
                Ihre Anfrage ist unverbindlich. Wie wir Ihre Angaben
                verarbeiten, erfahren Sie in der{" "}
                <Link className="underline" href="/datenschutz#kontakt">
                  Datenschutzerklärung
                </Link>
                .
              </p>
              <button
                disabled={busy}
                className={buttonLinkVariants({
                  className: "cursor-pointer disabled:opacity-60",
                })}
                type="submit"
              >
                {busy
                  ? "Bitte warten …"
                  : enabled
                    ? "Mietanfrage senden"
                    : "Anfrage testen"}
                <ArrowRight aria-hidden className="size-4" />
              </button>
            </div>
          </form>
        )}
        <div
          className="scroll-mt-32 focus:outline-none"
          tabIndex={-1}
          ref={feedback}
          role="status"
        >
          {done ? (
            <>
              <h2 className="heading-card text-3xl">
                Vielen Dank für Ihre Anfrage.
              </h2>
              <p className="my-5">
                {outcome === "sent"
                  ? "Eine Eingangsbestätigung ist unterwegs."
                  : "Die Anfrage wurde übermittelt, aber die Bestätigung per E-Mail konnte nicht versendet werden. Bitte senden Sie die Anfrage nicht erneut."}{" "}
                Wir prüfen die Verfügbarkeit und melden uns bei Ihnen.
              </p>
              <ButtonLink href="/vermietung">Zurück zur Vermietung</ButtonLink>
            </>
          ) : (
            outcome && (
              <p className="border-teal bg-paper mt-5 border-l-[3px] p-4">
                {outcome === "preview"
                  ? "Formular erfolgreich geprüft. In dieser Vorschau wurde keine E-Mail verschickt."
                  : errors[outcome]}
              </p>
            )
          )}
        </div>
      </div>
      <aside className="border-teal bg-paper self-start border-t-[3px] p-7">
        <h2 className="heading-card text-2xl">Direkter Kontakt</h2>
        <p className="text-ink-muted my-4">
          Sie brauchen Hilfe bei der Geräteauswahl?
        </p>
        <a
          className="text-teal-dark block font-semibold"
          href={contact.phoneHref}
        >
          {contact.phone}
        </a>
        <a
          className="text-teal-dark mt-2 block font-semibold break-all"
          href={`mailto:${contact.rentalEmail}`}
        >
          {contact.rentalEmail}
        </a>
      </aside>
    </div>
  );
}
