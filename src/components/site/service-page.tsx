import { businessAreas, type BusinessArea } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { ButtonLink } from "./button-link";
import { ContactBand } from "./contact-band";
import { Container } from "./container";
import { PageHero } from "./page-hero";
import { SectionHeader } from "./section-header";
import { ServiceAreaCard } from "./service-area-card";
import { SiteImage } from "./site-image";
import { SquareBullet } from "./square-bullet";

export type ServiceItem = {
  title: string;
  description: string;
  features: string[];
};

export type ServiceGroup = {
  id: string;
  title: string;
  intro: string;
  items: ServiceItem[];
};

export type GalleryImage = { src: string; alt: string; caption: string };

type ServicePageProps = {
  catalog?: React.ReactNode;
  area: BusinessArea;
  hero: {
    intro: string;
    image: { src: string; alt: string; position?: string };
    ctaLabel: string;
  };
  groups: ServiceGroup[];
  gallery: { title?: string; intro?: string; wide?: GalleryImage; images: GalleryImage[] };
  approach: {
    headline: string;
    text?: string;
    items: { title: string; description: string }[];
  };
  contactHref?: string;
  contactText: string;
  /** Foto im Kontakt-Band, falls das Standardfoto schon in der Galerie steht. */
  contactImage?: { src: string; alt: string };
};

const sectionBackgrounds = ["bg-white", "bg-paper"];

const approachColumns: Record<number, string> = {
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
};

function ServiceItemList({ items }: { items: ServiceItem[] }) {
  return (
    <ol className="m-0 list-none border-b border-line p-0">
      {items.map((item, index) => (
        <li
          key={item.title}
          className="grid gap-4 border-t border-line py-8 md:grid-cols-[72px_minmax(0,1fr)_minmax(0,1fr)] md:gap-8 md:py-10 lg:grid-cols-[96px_minmax(0,1fr)_minmax(0,1fr)]"
        >
          <span className="font-mono text-sm text-teal-dark">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className="heading-card m-0 mb-2.5 text-[clamp(21px,2vw,26px)]">
              {item.title}
            </h3>
            <p className="m-0 text-base leading-relaxed text-pretty text-ink-muted">
              {item.description}
            </p>
          </div>
          <ul className="m-0 grid list-none content-start gap-2.5 p-0">
            {item.features.map((feature) => (
              <li
                key={feature}
                className="flex gap-3 text-[15px] leading-normal text-graphite-soft"
              >
                <SquareBullet />
                {feature}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

function GalleryFigure({
  image,
  sizes,
  className,
}: {
  image: GalleryImage;
  sizes: string;
  className: string;
}) {
  return (
    <figure className="m-0">
      <SiteImage
        src={image.src}
        alt={image.alt}
        sizes={sizes}
        className={className}
      />
      <figcaption className="label-mono mt-3 flex items-center gap-2.5 text-[12px] text-ink-muted">
        <span aria-hidden="true" className="size-1.5 bg-teal" />
        {image.caption}
      </figcaption>
    </figure>
  );
}

export function ServicePage({
  catalog,
  area,
  hero,
  groups,
  gallery,
  approach,
  contactHref = "/kontakt",
  contactText,
  contactImage,
}: ServicePageProps) {
  const otherAreas = businessAreas.filter((other) => other.href !== area.href);
  const galleryBackground = sectionBackgrounds[groups.length % 2];

  return (
    <main>
      <PageHero
        title={area.title}
        intro={hero.intro}
        image={hero.image}
        actions={
          <>
            <ButtonLink
              href={contactHref}
              arrow
              event={{
                name: "contact_cta_clicked",
                properties: { placement: `${area.slug}_hero` },
              }}
            >
              {hero.ctaLabel}
            </ButtonLink>
            <ButtonLink href={catalog ? "#mietkatalog" : `#${groups[0]?.id}`} variant="outlineDark">
              {catalog ? "Zum Mietkatalog" : "Unsere Leistungen"}
            </ButtonLink>
          </>
        }
      />

      {catalog}
      {groups.map((group, index) => (
        <section
          key={group.id}
          id={group.id}
          aria-labelledby={`${group.id}-heading`}
          className={cn("py-20 md:py-28", sectionBackgrounds[index % 2])}
        >
          <Container>
            <SectionHeader
              id={`${group.id}-heading`}
              title={group.title}
              intro={group.intro}
            />
            <ServiceItemList items={group.items} />
          </Container>
        </section>
      ))}

      <section
        aria-labelledby="praxis-heading"
        className={cn("py-20 md:py-28", galleryBackground)}
      >
        <Container>
          <SectionHeader
            id="praxis-heading"
            title={gallery.title ?? "Einblicke in unsere Baustellen"}
            intro={gallery.intro}
          />
          {gallery.wide ? (
            <div className="mb-8">
              <GalleryFigure
                image={gallery.wide}
                sizes="(min-width: 1320px) 1256px, 100vw"
                className="aspect-[2/1] md:aspect-[3/1]"
              />
            </div>
          ) : null}
          <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.images.map((image) => (
              <GalleryFigure
                key={image.src}
                image={image}
                sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw"
                className="aspect-[4/3]"
              />
            ))}
          </div>
        </Container>
      </section>

      <section
        data-surface="dark"
        aria-labelledby="ansatz-heading"
        className="bg-graphite py-20 text-white md:py-28"
      >
        <Container>
          <SectionHeader
            id="ansatz-heading"
            tone="dark"
            title={approach.headline}
            intro={approach.text}
          />
          <ol
            className={cn(
              "m-0 grid list-none gap-x-8 p-0 sm:grid-cols-2",
              approachColumns[approach.items.length],
            )}
          >
            {approach.items.map((item, index) => (
              <li
                key={item.title}
                className="flex flex-col gap-3 border-t border-white/15 py-8"
              >
                <span className="font-mono text-sm text-teal-light">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="heading-card m-0 text-xl">{item.title}</h3>
                <p className="m-0 leading-relaxed text-pretty text-on-dark">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section
        aria-labelledby="weitere-heading"
        className="bg-white py-20 md:py-28"
      >
        <Container>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <h2 id="weitere-heading" className="heading-section m-0">
              Weitere Leistungsbereiche
            </h2>
            <ButtonLink href="/#leistungen" variant="outline" size="sm" arrow>
              Alle Leistungen
            </ButtonLink>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {otherAreas.map((other) => (
              <ServiceAreaCard
                key={other.href}
                area={other}
                placement={`${area.slug}_related`}
                compact
              />
            ))}
          </div>
        </Container>
      </section>

      <ContactBand
        placement={`${area.slug}_consultation`}
        href={contactHref}
        text={contactText}
        image={contactImage}
      />
    </main>
  );
}
