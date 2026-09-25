"use client";

import { PrivacySettingsButton, useConsent } from "./consent-controls";

export function ConsentedMap() {
  const consent = useConsent();
  if (!consent?.maps) {
    return (
      <div className="ph-no-capture flex min-h-96 flex-col items-center justify-center gap-4 bg-white px-6 py-12 text-center">
        <h3 className="heading-card m-0 text-xl">Karte unseres Betriebshofs</h3>
        <p className="m-0 max-w-md text-[15px] leading-relaxed text-ink-muted">
          Google Maps wird erst nach Ihrer Einwilligung geladen. Sie können die
          Adresse auch ohne Karte nutzen: Gleueler Straße 72, 50226 Frechen.
        </p>
        <PrivacySettingsButton className="border border-line-strong bg-white px-5 py-3 text-sm font-semibold text-graphite transition-colors hover:border-teal-dark" />
      </div>
    );
  }
  return (
    <iframe
      src="https://www.google.com/maps?q=Gleueler+Stra%C3%9Fe+72,+50226+Frechen&output=embed"
      className="ph-no-capture h-96 w-full border-0"
      allowFullScreen
      loading="lazy"
      referrerPolicy="no-referrer"
      title="Makopa Bau GmbH Betriebshof"
    />
  );
}
