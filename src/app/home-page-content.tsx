import { ButtonLink } from "@/components/site/button-link";
import { ContactBand } from "@/components/site/contact-band";
import { Container } from "@/components/site/container";
import { Eyebrow } from "@/components/site/eyebrow";
import { NumberedLinkList } from "@/components/site/numbered-link-list";
import { PageHero } from "@/components/site/page-hero";
import { SectionHeader } from "@/components/site/section-header";
import { ServiceAreaCard } from "@/components/site/service-area-card";
import { SiteImage } from "@/components/site/site-image";
import { StatsRow } from "@/components/site/stats-row";
import { businessAreas } from "@/lib/site-data";

const claim = [
  ["Ma", "rktorientiert"],
  ["Ko", "mpetent"],
  ["Pa", "rtnerschaftlich"],
];

const stats = [
  { value: "9", label: "Mitarbeiter" },
  { value: "18", label: "Projekte abgeschlossen (seit Mai 2024)" },
  { value: "11+", label: "Premium Partner" },
];

export function HomePageContent() {
  return (
    <main>
      <PageHero
        size="large"
        eyebrow="Makopa Bau GmbH · Leverkusen"
        title={
          <>
            Bauen mit <span className="text-teal-light">Zukunft</span>.
          </>
        }
        image={{
          src: "/images/abbruch-bagger-hero.jpg",
          alt: "Volvo-Kurzheckbagger mit Sortiergreifer beim Rückbau",
          position: "70% center",
        }}
        intro="Makopa Bau GmbH vereint vier Geschäftsbereiche unter einem Dach für nahtlose Handwerksleistungen von der Planung bis zur Fertigstellung."
        actions={
          <>
            <ButtonLink
              href="/kontakt"
              arrow
              event={{
                name: "contact_cta_clicked",
                properties: { placement: "hero" },
              }}
            >
              Kontakt aufnehmen
            </ButtonLink>
            <ButtonLink href="#leistungen" variant="outlineDark">
              Unsere Leistungen
            </ButtonLink>
          </>
        }
      >
        <p className="mt-9 mb-0 grid gap-1.5 text-[clamp(20px,2.2vw,28px)] font-semibold tracking-[0.06em] text-[#E8E8E6] uppercase [font-stretch:110%]">
          {claim.map(([initials, rest]) => (
            <span key={initials} className="flex items-baseline">
              <span className="min-w-[1.75em] font-extrabold text-teal-light">
                {initials}
              </span>
              {rest}
            </span>
          ))}
        </p>
      </PageHero>

      <section
        id="leistungen"
        aria-labelledby="leistungen-heading"
        className="bg-white py-20 md:py-28"
      >
        <Container>
          <SectionHeader
            id="leistungen-heading"
            title="Unsere Leistungen im Überblick"
            intro="Vier Fachbereiche. Ein Ansprechpartner. Wir koordinieren alle Gewerke für Ihr Bauprojekt effizient und aus einer Hand."
          />
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {businessAreas.map((area) => (
              <ServiceAreaCard
                key={area.href}
                area={area}
                placement="homepage_overview"
              />
            ))}
          </div>
        </Container>
      </section>

      <section
        data-surface="dark"
        aria-labelledby="ueber-uns-heading"
        className="bg-graphite py-20 text-white md:py-28"
      >
        <Container className="grid items-start gap-14 lg:grid-cols-2 lg:gap-16">
          <div className="grid grid-cols-2 gap-4">
            <SiteImage
              src="/images/baugrube-bagger.jpg"
              alt="Minibagger hebt eine Baugrube neben einem Wohnhaus aus"
              sizes="(min-width: 1024px) 640px, 100vw"
              className="col-span-2 aspect-[16/10]"
            />
            <SiteImage
              src="/images/pflaster-detail.jpg"
              alt="Kopfsteinpflaster im Bogenverband"
              sizes="(min-width: 1024px) 320px, 50vw"
              className="aspect-square"
            />
            <div className="flex aspect-square flex-col justify-between bg-teal-dark p-5 sm:p-7">
              <span className="label-mono text-[12px] sm:text-[13px]">
                Unser Anspruch
              </span>
              <span className="text-[clamp(20px,2.2vw,30px)] leading-[1.1] font-bold [font-stretch:90%]">
                Bauen mit Zukunft.
              </span>
            </div>
          </div>

          <div>
            <Eyebrow as="h2" tone="dark" className="mb-7">
              <span id="ueber-uns-heading">Über uns</span>
            </Eyebrow>
            <p className="m-0 mb-7 text-[clamp(20px,1.8vw,24px)] leading-[1.45] font-medium text-pretty">
              Wir sind die Makopa Bau GmbH, ein marktorientiertes
              Bauunternehmen mit klarem Fokus auf Qualität, Effizienz und
              nachhaltige Lösungen. Unser Leistungsspektrum umfasst:
            </p>
            <div className="mb-8">
              <NumberedLinkList
                items={businessAreas.map((area) => ({
                  num: area.num,
                  label: area.title,
                  href: area.href,
                }))}
              />
            </div>
            <p className="m-0 mb-4 leading-[1.7] text-pretty text-on-dark">
              Als kompetenter Partner begleiten wir unsere Kunden von der
              ersten Idee bis zur fertigen Umsetzung. Dabei legen wir großen
              Wert auf transparente Abläufe, wirtschaftlich durchdachte
              Lösungen und eine saubere, präzise Ausführung auf der Baustelle.
            </p>
            <p className="m-0 mb-7 leading-[1.7] text-pretty text-on-dark">
              Gerade im Bereich Erdarbeiten realisieren wir sowohl komplette
              Außenanlagen als auch eigenständige Leistungen wie Baugruben,
              Entwässerung, Pflasterarbeiten, Wegebau, Terrassenbau und
              Pflanzarbeiten.
            </p>
            <blockquote className="m-0 mb-9 text-lg leading-relaxed text-pretty italic">
              „Unser Anspruch ist es, nicht nur Projekte umzusetzen, sondern
              Werte zu schaffen im Sinne von: Bauen mit Zukunft.“
            </blockquote>
            <ButtonLink href="/team" variant="outlineTeal" size="sm" arrow>
              Unser Team kennenlernen
            </ButtonLink>
          </div>
        </Container>
      </section>

      <StatsRow stats={stats} />

      <ContactBand placement="homepage_consultation" />
    </main>
  );
}
