"use client";

import { PrivacySettingsButton, useConsent } from "./consent-controls";

export function ConsentedMap() {
  const consent = useConsent();
  if (!consent?.maps) {
    return (
      <div className="ph-no-capture flex min-h-96 flex-col items-center justify-center gap-4 bg-slate-50 px-6 py-12 text-center">
        <h3 className="text-lg font-semibold">Karte unseres Betriebshofs</h3>
        <p className="max-w-md text-sm leading-relaxed text-slate-600">
          Google Maps wird erst nach Ihrer Einwilligung geladen. Sie können die
          Adresse auch ohne Karte nutzen: Gleueler Straße 72, 50226 Frechen.
        </p>
        <PrivacySettingsButton className="rounded-md border border-slate-400 bg-white px-4 py-3 text-sm font-semibold hover:bg-slate-100" />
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
