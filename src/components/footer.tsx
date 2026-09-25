import Link from "next/link";
import { PrivacySettingsButton } from "./privacy/consent-controls";
import { Container } from "./site/container";
import { Logo } from "./logo";
import { businessAreas, contact, officeHours, siteHours } from "@/lib/site-data";

const quickLinks = [
  { name: "Über uns", href: "/team" },
  { name: "Projekte", href: "/projekte" },
  { name: "Kontakt", href: "/kontakt" },
  { name: "Impressum", href: "/impressum" },
  { name: "Datenschutz", href: "/datenschutz" },
];

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="m-0 mb-5 font-mono text-xs font-medium tracking-[0.14em] text-teal-light uppercase">
      {children}
    </h2>
  );
}

const linkClass = "text-on-dark transition-colors hover:text-white";

export function Footer() {
  return (
    <footer
      data-surface="dark"
      className="bg-graphite text-sm text-on-dark"
    >
      <Container className="grid gap-10 pt-16 pb-14 sm:grid-cols-2 md:pt-[72px] lg:grid-cols-4">
        <div>
          <Link
            href="/"
            aria-label="Makopa Bau GmbH – Startseite"
            className="mb-5 inline-flex bg-white px-4 py-3"
          >
            <Logo className="h-9" />
          </Link>
          <p className="m-0 mb-5 leading-relaxed">
            Ihr zuverlässiger Partner im Handwerk. Mit über 10 Jahren Erfahrung
            am Bau setzen wir auf Qualität und Kundenzufriedenheit.
          </p>
          <address className="grid gap-1.5 not-italic">
            <span>{contact.address}</span>
            <a href={contact.phoneHref} className={linkClass}>
              {contact.phone}
            </a>
            <a href={`mailto:${contact.email}`} className={linkClass}>
              {contact.email}
            </a>
          </address>
        </div>

        <nav aria-label="Geschäftsbereiche">
          <FooterHeading>Geschäftsbereiche</FooterHeading>
          <ul className="m-0 grid list-none gap-2.5 p-0">
            {businessAreas.map((area) => (
              <li key={area.href}>
                <Link href={area.href} className={linkClass}>
                  {area.navTitle}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Schnellzugriff">
          <FooterHeading>Schnellzugriff</FooterHeading>
          <ul className="m-0 grid list-none gap-2.5 p-0">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <FooterHeading>Öffnungszeiten Verwaltung</FooterHeading>
          <dl className="m-0 mb-6 grid gap-2">
            {officeHours.map((item) => (
              <div key={item.day} className="flex justify-between gap-3">
                <dt>{item.day}:</dt>
                <dd className="m-0">{item.hours}</dd>
              </div>
            ))}
          </dl>
          <FooterHeading>Baustellenbetrieb</FooterHeading>
          <dl className="m-0">
            <div className="flex justify-between gap-3">
              <dt>{siteHours.day}:</dt>
              <dd className="m-0">{siteHours.hours}</dd>
            </div>
          </dl>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-wrap justify-between gap-x-6 gap-y-3 py-5 text-[13px] text-on-dark-muted">
          <span>
            &copy; {new Date().getFullYear()} Makopa Bau GmbH. Alle Rechte
            vorbehalten.
          </span>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <PrivacySettingsButton className="transition-colors hover:text-white" />
            <Link href="/impressum" className="transition-colors hover:text-white">
              Impressum
            </Link>
            <Link href="/datenschutz" className="transition-colors hover:text-white">
              Datenschutz
            </Link>
            <Link href="/agb" className="transition-colors hover:text-white">
              AGB
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
