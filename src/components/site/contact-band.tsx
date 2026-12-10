import { contact } from "@/lib/site-data";
import { ButtonLink } from "./button-link";
import { Container } from "./container";
import { Eyebrow } from "./eyebrow";
import { SiteImage } from "./site-image";

type ContactBandProps = {
  placement: string;
  title?: string;
  text?: string;
  image?: { src: string; alt: string };
};

const defaultImage = {
  src: "/images/maschinenpark.jpg",
  alt: "Radlader und Minibagger von Makopa Bau auf einer Baustelle",
};

export function ContactBand({
  placement,
  title = "Lassen Sie uns über Ihr Projekt sprechen",
  text = "Kontaktieren Sie uns für eine kostenlose und unverbindliche Beratung. Wir freuen uns auf Ihre Anfrage.",
  image = defaultImage,
}: ContactBandProps) {
  return (
    <section id="kontakt" className="bg-paper py-20 md:py-28">
      <Container>
        <div className="grid bg-white lg:grid-cols-2">
          <div className="px-6 py-12 sm:px-12 md:py-16 lg:px-14">
            <Eyebrow className="mb-6">Kontakt</Eyebrow>
            <h2 className="m-0 mb-5 text-[clamp(32px,3.6vw,48px)] leading-[1.04] font-extrabold tracking-[-0.015em] text-balance [font-stretch:90%]">
              {title}
            </h2>
            <p className="m-0 mb-9 max-w-[480px] text-[17px] leading-relaxed text-pretty text-ink-muted">
              {text}
            </p>
            <div className="grid gap-3 sm:flex sm:flex-wrap">
              <ButtonLink
                href="/kontakt"
                arrow
                event={{
                  name: "contact_cta_clicked",
                  properties: { placement },
                }}
              >
                Kostenlose Beratung anfragen
              </ButtonLink>
              <ButtonLink
                href={contact.phoneHref}
                variant="outline"
                event={{
                  name: "phone_contact_initiated",
                  properties: { placement },
                }}
              >
                {contact.phone}
              </ButtonLink>
            </div>
          </div>
          <SiteImage
            src={image.src}
            alt={image.alt}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="min-h-[300px] lg:min-h-[360px]"
          />
        </div>
      </Container>
    </section>
  );
}
