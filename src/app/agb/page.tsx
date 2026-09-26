import type { Metadata } from "next";
import { ButtonLink } from "@/components/site/button-link";
import { Container } from "@/components/site/container";
import { PageHero } from "@/components/site/page-hero";
import { createMetadata, pageSeo } from "@/lib/seo";

export const metadata: Metadata = createMetadata(pageSeo.agb);

export default function AgbPage() {
  return (
    <main>
      <PageHero
        size="compact"
        eyebrow="Rechtliches"
        title="Allgemeine Geschäftsbedingungen"
      />
      <Container className="py-16 md:py-24">
        <article className="legal-prose">
          <div className="space-y-5">
            <p>
              Diese Seite wird derzeit inhaltlich vorbereitet. Die
              vollständigen Allgemeinen Geschäftsbedingungen werden hier zeitnah
              ergänzt.
            </p>
            <p>
              Wenn Sie vorab Informationen zu Abläufen, Angeboten oder
              Leistungen benötigen, sprechen Sie uns bitte direkt an.
            </p>
          </div>
          <div className="mt-10">
            <ButtonLink href="/kontakt" arrow>
              Anfrage stellen
            </ButtonLink>
          </div>
        </article>
      </Container>
    </main>
  );
}
