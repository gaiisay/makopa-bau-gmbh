import { Mail, Phone } from "lucide-react";
import { ButtonLink } from "@/components/site/button-link";
import { Container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import { PageHero } from "@/components/site/page-hero";
import { contact } from "@/lib/site-data";

export default function ProjektePage() {
  return (
    <main>
      <PageHero
        eyebrow="Referenzen"
        title="Unsere Projekte"
        subtitle="Einblicke in unsere Arbeit"
        intro="Wir arbeiten gerade daran, Ihnen hier ausgewählte Referenzprojekte zu präsentieren."
        image={{
          src: "/images/pflaster-panorama.jpg",
          alt: "Großzügige Pflasterfläche mit Rundungen und bepflanzter Böschung",
        }}
      />

      <section
        aria-labelledby="bald-heading"
        className="bg-paper py-20 md:py-28"
      >
        <Container>
          <div className="border-b-[3px] border-teal bg-white px-6 py-12 sm:px-12 md:py-16 lg:px-14">
            <Eyebrow className="mb-6">Bald verfügbar</Eyebrow>
            <h2
              id="bald-heading"
              className="m-0 mb-5 text-[clamp(32px,3.6vw,48px)] leading-[1.04] font-extrabold tracking-[-0.015em] text-balance [font-stretch:90%]"
            >
              Hier wird noch gebaut
            </h2>
            <p className="m-0 mb-9 max-w-[620px] text-[17px] leading-relaxed text-pretty text-ink-muted">
              Unsere Projektgalerie befindet sich im Aufbau. Schon bald finden
              Sie hier Bilder und Details zu unseren abgeschlossenen und
              laufenden Projekten. Bis dahin beraten wir Sie gerne persönlich.
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink
                href={`mailto:${contact.email}`}
                icon={<Mail className="size-4" aria-hidden="true" />}
                event={{
                  name: "email_contact_initiated",
                  properties: { placement: "projects_coming_soon" },
                }}
              >
                E-Mail senden
              </ButtonLink>
              <ButtonLink
                href={contact.phoneHref}
                variant="outline"
                icon={<Phone className="size-4" aria-hidden="true" />}
                event={{
                  name: "phone_contact_initiated",
                  properties: { placement: "projects_coming_soon" },
                }}
              >
                {contact.phone}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
