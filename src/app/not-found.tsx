import { ButtonLink } from "@/components/site/button-link";
import { PageHero } from "@/components/site/page-hero";

export default function NotFound() {
  return (
    <main>
      <PageHero
        eyebrow="Fehler 404"
        title="Seite nicht gefunden"
        intro="Die angeforderte Seite existiert nicht oder wurde verschoben."
        actions={
          <>
            <ButtonLink href="/" arrow>
              Zur Startseite
            </ButtonLink>
            <ButtonLink href="/kontakt" variant="outlineDark">
              Kontakt
            </ButtonLink>
          </>
        }
      />
    </main>
  );
}
