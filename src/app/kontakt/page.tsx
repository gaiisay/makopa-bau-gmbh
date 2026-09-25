import { ArrowRight, Mail, Phone } from "lucide-react";
import { ConsentedMap } from "@/components/privacy/consented-map";
import { ButtonLink } from "@/components/site/button-link";
import { Container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import { PageHero } from "@/components/site/page-hero";
import { SectionHeader } from "@/components/site/section-header";
import { TrackedLink } from "@/components/site/tracked-link";
import { contact, officeHours, siteHours } from "@/lib/site-data";

/* ─── Data ────────────────────────────────────────────────────── */

const emailAddresses = [
  { label: "Kontakt", email: "kontakt@makopa.de" },
  { label: "Allgemeine Anfragen", email: "info@makopa.de" },
  { label: "Verwaltung", email: "verwaltung@makopa.de" },
  { label: "Lieferantenrechnungen", email: "rechnungen@makopa.de" },
];

const officeRouteUrl =
  "https://maps.google.com/?q=Ringstra%C3%9Fe+66,+51371+Leverkusen";
const depotRouteUrl =
  "https://maps.google.com/?q=Gleueler+Stra%C3%9Fe+72,+50226+Frechen";

const rowLabelClass = "label-mono pt-1 text-[12px] text-teal-dark";
const inlineLinkClass =
  "inline-flex items-center gap-2 text-sm font-semibold text-teal-dark transition-colors hover:text-teal-darker";

/* ─── Page ────────────────────────────────────────────────────── */

export default function KontaktPage() {
  return (
    <main>
      <PageHero
        eyebrow="Kontakt"
        title="Kontakt aufnehmen"
        subtitle="Wir freuen uns auf Ihre Anfrage"
        intro="Haben Sie Fragen oder möchten Sie ein Angebot anfordern? Wir beraten Sie gerne persönlich und unverbindlich."
        image={{
          src: "/images/garten-fertigstellung.jpg",
          alt: "Fertiggestellte Außenanlage mit Rasenfläche und Treppe",
        }}
        actions={
          <>
            <ButtonLink
              href={`mailto:${contact.email}`}
              icon={<Mail className="size-4" aria-hidden="true" />}
              event={{
                name: "email_contact_initiated",
                properties: { placement: "contact_hero" },
              }}
            >
              E-Mail senden
            </ButtonLink>
            <ButtonLink
              href={contact.phoneHref}
              variant="outlineDark"
              icon={<Phone className="size-4" aria-hidden="true" />}
              event={{
                name: "phone_contact_initiated",
                properties: { placement: "contact_hero" },
              }}
            >
              Direkt anrufen
            </ButtonLink>
          </>
        }
      />

      <section
        aria-labelledby="erreichen-heading"
        className="bg-white py-20 md:py-28"
      >
        <Container>
          <SectionHeader
            id="erreichen-heading"
            title="So erreichen Sie uns"
            intro="Erreichen Sie uns auf dem für Sie passenden Weg."
          />
          <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-16">
            <dl className="m-0 border-b border-line">
              <div className="grid gap-3 border-t border-line py-8 sm:grid-cols-[180px_minmax(0,1fr)]">
                <dt className={rowLabelClass}>Telefon</dt>
                <dd className="m-0">
                  <TrackedLink
                    href={contact.phoneHref}
                    event={{
                      name: "phone_contact_initiated",
                      properties: { placement: "contact_details" },
                    }}
                    className="block text-[clamp(24px,2.6vw,32px)] font-bold text-graphite transition-colors hover:text-teal-dark [font-stretch:95%]"
                  >
                    {contact.phone}
                  </TrackedLink>
                </dd>
              </div>

              <div className="grid gap-3 border-t border-line py-8 sm:grid-cols-[180px_minmax(0,1fr)]">
                <dt className={rowLabelClass}>Büro</dt>
                <dd className="m-0">
                  <address className="mb-3 text-[clamp(20px,2vw,24px)] leading-snug font-semibold not-italic">
                    {contact.street}
                    <br />
                    {contact.city}
                  </address>
                  <TrackedLink
                    href={officeRouteUrl}
                    external
                    event={{
                      name: "directions_requested",
                      properties: { placement: "contact_details" },
                    }}
                    className={inlineLinkClass}
                  >
                    Route planen
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </TrackedLink>
                </dd>
              </div>

              <div className="grid gap-3 border-t border-line py-8 sm:grid-cols-[180px_minmax(0,1fr)]">
                <dt className={rowLabelClass}>E-Mail</dt>
                <dd className="m-0">
                  <ul className="m-0 grid list-none gap-3 p-0">
                    {emailAddresses.map((item) => (
                      <li
                        key={item.email}
                        className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-0.5"
                      >
                        <span className="text-ink-muted">{item.label}</span>
                        <TrackedLink
                          href={`mailto:${item.email}`}
                          event={{
                            name: "email_contact_initiated",
                            properties: { placement: "contact_directory" },
                          }}
                          className="font-semibold text-graphite underline decoration-line-strong underline-offset-4 transition-colors hover:text-teal-dark hover:decoration-current"
                        >
                          {item.email}
                        </TrackedLink>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>

            <aside
              aria-labelledby="oeffnungszeiten-heading"
              className="border-b-[3px] border-teal bg-paper p-8 sm:p-10"
            >
              <Eyebrow className="mb-6">Öffnungszeiten</Eyebrow>
              <h3
                id="oeffnungszeiten-heading"
                className="heading-card m-0 mb-4 text-xl"
              >
                Verwaltung
              </h3>
              <dl className="m-0 mb-8 grid gap-0">
                {officeHours.map((item) => (
                  <div
                    key={item.day}
                    className="flex justify-between gap-4 border-t border-line-strong py-3"
                  >
                    <dt className="text-ink-muted">{item.day}</dt>
                    <dd className="m-0 font-semibold">{item.hours}</dd>
                  </div>
                ))}
              </dl>
              <h3 className="heading-card m-0 mb-4 text-xl">
                Baustellenbetrieb
              </h3>
              <dl className="m-0">
                <div className="flex justify-between gap-4 border-t border-line-strong py-3">
                  <dt className="text-ink-muted">Montag – Freitag</dt>
                  <dd className="m-0 font-semibold">{siteHours.hours}</dd>
                </div>
              </dl>
            </aside>
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="betriebshof-heading"
        className="bg-paper py-20 md:py-28"
      >
        <Container>
          <SectionHeader
            id="betriebshof-heading"
            eyebrow="Standort"
            title="Unser Betriebshof"
            intro="Besuchen Sie unseren Betriebshof mit Ausstellflächen oder vereinbaren Sie einen Termin vor Ort bei Ihrem Projekt."
          />
          <div className="bg-white">
            <ConsentedMap />
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line px-6 py-5 sm:px-8">
              <p className="m-0 font-semibold">
                Gleueler Straße 72, 50226 Frechen
              </p>
              <TrackedLink
                href={depotRouteUrl}
                external
                event={{
                  name: "directions_requested",
                  properties: { placement: "contact_map" },
                }}
                className={inlineLinkClass}
              >
                Route planen
                <ArrowRight className="size-4" aria-hidden="true" />
              </TrackedLink>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
