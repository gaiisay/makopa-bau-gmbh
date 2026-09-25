export const contact = {
  phone: "+49 (0) 2238 9356034",
  phoneHref: "tel:+4922389356034",
  email: "kontakt@makopa.de",
  street: "Ringstraße 66",
  city: "51371 Leverkusen",
  address: "Ringstraße 66, 51371 Leverkusen",
};

export const officeHours = [
  { day: "Mittwoch", hours: "14:00 – 17:00" },
  { day: "Freitag", hours: "09:00 – 15:30" },
];

export const siteHours = { day: "Mo – Fr", hours: "07:00 – 17:00" };

export type BusinessArea = {
  num: string;
  slug: string;
  href: string;
  title: string;
  navTitle: string;
  aboutTitle: string;
  description: string;
  highlights: string[];
  image: { src: string; alt: string };
};

export const businessAreas: BusinessArea[] = [
  {
    num: "01",
    slug: "baustellenmanagement",
    href: "/baustellenmanagement",
    title: "Baustellenmanagement",
    navTitle: "Baustellenmanagement",
    aboutTitle: "Baustellenmanagement",
    description:
      "Von der Organisation über die Logistik bis zur Schnittstellenkoordination für einen reibungslosen Bauablauf.",
    highlights: [
      "Baustellenorganisation",
      "Logistik & Materialfluss",
      "Arbeitsschutz & Sicherheit",
    ],
    image: {
      src: "/images/baustelle-geruest.jpg",
      alt: "Eingerüstete Großbaustelle mit mehreren Geschossen",
    },
  },
  {
    num: "02",
    slug: "erdarbeiten-aussenanlagen",
    href: "/erdarbeiten-aussenanlagen",
    title: "Erdarbeiten & Außenanlagen",
    navTitle: "Erdarbeiten & Außenanlagen",
    aboutTitle: "Erdarbeiten, Pflasterarbeiten & Außenanlagen",
    description:
      "Ob reine Erdarbeiten, Entwässerung, Pflasterarbeiten, Pflanzarbeiten oder komplette Außenanlagen: Wir setzen Ihr Projekt aus einer Hand um.",
    highlights: [
      "Erdarbeiten & Baugruben",
      "Pflasterarbeiten & Wege",
      "Pflanzarbeiten & Begrünung",
    ],
    image: {
      src: "/images/pflaster-einfahrt-naturstein.jpg",
      alt: "Fertige Natursteineinfahrt mit neu bepflanztem Beet",
    },
  },
  {
    num: "03",
    slug: "spezialloesungen-abbruch",
    href: "/spezialloesungen-abbruch",
    title: "Abbruch & Speziallösungen",
    navTitle: "Speziallösungen / Abbruch",
    aboutTitle: "Speziallösungen & Abbruch",
    description:
      "Strukturierter Rückbau, sichere Entkernung und individuelle Sonderlösungen für anspruchsvolle Bauprojekte.",
    highlights: [
      "Rückbau & Entkernung",
      "Schadstoffsanierung",
      "Individuelle Speziallösungen",
    ],
    image: {
      src: "/images/rueckbau-maschinen.jpg",
      alt: "Minibagger und Radlader beim Rückbau eines Gebäudes",
    },
  },
  {
    num: "04",
    slug: "vermietung",
    href: "/vermietung",
    title: "Baustellenservices & Vermietung",
    navTitle: "Vermietung",
    aboutTitle: "Baustellenservices & Vermietung",
    description:
      "Baustelleneinrichtung, Genehmigungen, Hilfskonstruktionen und ausgewählte Geräte für strukturierte Projektabläufe.",
    highlights: [
      "BE-Vermietung & Einrichtung",
      "Vermessungskonstruktionen",
      "Genehmigungsmanagement",
    ],
    image: {
      src: "/images/vermessung-planmatic.jpg",
      alt: "Planiergerät mit Lasersteuerung und Vermessungsstativ",
    },
  },
];

export const brochure = {
  href: "/downloads/makopa-unternehmensbroschuere.pdf",
  download: "Makopa-Unternehmensbroschuere.pdf",
  label: "Unternehmensbroschüre",
  ariaLabel: "Makopa-Unternehmensbroschüre als PDF herunterladen",
};

export function getBusinessArea(slug: string): BusinessArea {
  const area = businessAreas.find((candidate) => candidate.slug === slug);
  if (!area) throw new Error(`Unbekannter Geschäftsbereich: ${slug}`);
  return area;
}
