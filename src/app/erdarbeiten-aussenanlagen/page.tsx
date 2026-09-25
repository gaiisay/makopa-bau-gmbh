import { ServicePage } from "@/components/site/service-page";
import { getBusinessArea } from "@/lib/site-data";

export default function ErdarbeitenAussenanlagenPage() {
  return (
    <ServicePage
      area={getBusinessArea("erdarbeiten-aussenanlagen")}
      hero={{
        subtitle: "Ganzheitliche Lösungen für Ihr Bauprojekt",
        intro:
          "Ob eigenständige Erdarbeiten, Pflasterarbeiten oder komplette Außenanlagen: Wir realisieren Ihr Projekt strukturiert, zuverlässig und technisch durchdacht. Von der Baugrube bis zur fertigen Oberfläche und Begrünung.",
        image: {
          src: "/images/baugrube-bagger.jpg",
          alt: "Minibagger beim Aushub einer Baugrube",
          position: "60% center",
        },
        ctaLabel: "Projekt anfragen",
      }}
      groups={[
        {
          id: "leistungen",
          title: "Unsere Leistungen im Überblick",
          intro:
            "Von Erdarbeiten und Entwässerung über Pflasterarbeiten bis zu Pflanzarbeiten und Außenflächen: Alle Leistungen aus einer Hand, abgestimmt auf Ihr Projekt.",
          items: [
            {
              title: "Erdarbeiten & Baugruben",
              description: "Wir schaffen die Grundlage für Ihr Bauvorhaben.",
              features: [
                "Fachgerechter Aushub von Baugruben und Gräben",
                "Herstellung von tragfähigem Planum",
                "Verfüllung und Verdichtung nach technischen Vorgaben",
                "Umgang mit Bodenmaterialien inkl. Wiederverwendung & Entsorgung",
              ],
            },
            {
              title: "Grundstücksentwässerung & Kanalanschlüsse",
              description:
                "Sichere und normgerechte Entwässerung für Ihr Grundstück.",
              features: [
                "Verlegung von Regen- und Abwasserleitungen",
                "Herstellung von Hausanschlüssen auf dem Baugrundstück",
                "Einbau von Kontroll- und Revisionsschächten",
                "Abstimmung mit Versorgern und Umsetzung gemäß Vorgaben",
              ],
            },
            {
              title: "Bauliche Erschließung von Grundstücken",
              description: "Wir machen Ihr Grundstück baureif.",
              features: [
                "Herstellung von Baustraßen und Zufahrten",
                "Vorbereitung von Leitungsführungen",
                "Geländeprofilierung und Flächenaufbau",
                "Schaffung aller Voraussetzungen für den Bauablauf",
              ],
            },
            {
              title: "Tragschichten & Unterbau",
              description: "Die Basis für langlebige Außenflächen.",
              features: [
                "Einbau von Frostschutz- und Tragschichten",
                "Herstellung von Bettungen für Pflaster und Platten",
                "Profilgerechte Verdichtung nach Normen und Vorgaben",
              ],
            },
            {
              title: "Pflasterarbeiten & Außenflächen",
              description:
                "Funktionalität trifft auf saubere Optik und dauerhaft nutzbare Flächen.",
              features: [
                "Pflaster- und Plattenarbeiten (Beton, Naturstein, Keramik)",
                "Herstellung von Einfahrten, Wegen und Terrassen",
                "Einfassungen mit Bord- und Kantensteinen",
                "Stellplätze und Sonderflächen (z. B. Rasenwaben)",
              ],
            },
            {
              title: "Pflanzarbeiten & Begrünung",
              description:
                "Begrünte Außenflächen für einen stimmigen und funktionalen Abschluss.",
              features: [
                "Pflanzarbeiten für Beete, Grünstreifen und Eingangsbereiche",
                "Rasenflächen, Einsaaten und vorbereitende Bodenarbeiten",
                "Strukturierte Begrünung passend zu Nutzung und Pflegeaufwand",
              ],
            },
            {
              title: "Wiederherstellung & Anpassungsarbeiten",
              description: "Wir bringen alles wieder in Form.",
              features: [
                "Wiederherstellung bestehender Flächen",
                "Anpassung an vorhandene Höhen und Übergänge",
                "Saubere Einbindung in den Bestand",
              ],
            },
          ],
        },
      ]}
      gallery={{
        title: "Von der Baugrube bis zur fertigen Fläche",
        wide: {
          src: "/images/pflaster-panorama.jpg",
          alt: "Großzügige Pflasterfläche mit Rundungen, Sitzbank und bepflanzter Böschung",
          caption: "Pflaster & Außenfläche",
        },
        images: [
          {
            src: "/images/erdarbeiten-graben.jpg",
            alt: "Ausgehobener Graben entlang eines Neubaus",
            caption: "Erdarbeiten & Gräben",
          },
          {
            src: "/images/entwaesserung.jpg",
            alt: "Verlegte Regen- und Abwasserleitungen im offenen Graben",
            caption: "Grundstücksentwässerung",
          },
          {
            src: "/images/aussenanlage-absteckung.jpg",
            alt: "Abgesteckte Außenanlage mit Kanteneinfassung",
            caption: "Absteckung & Geländeprofil",
          },
          {
            src: "/images/rodung-bagger.jpg",
            alt: "Minibagger entfernt einen Wurzelstock im Garten",
            caption: "Rodung & Geländevorbereitung",
          },
          {
            src: "/images/pflaster-einfahrt.jpg",
            alt: "Neu gepflasterte Einfahrt vor einem Wohnhaus",
            caption: "Pflasterarbeiten",
          },
          {
            src: "/images/rasengitter.jpg",
            alt: "Stellplatzfläche aus Rasengittersteinen",
            caption: "Stellplätze & Rasenwaben",
          },
          {
            src: "/images/treppe-blockstufen.jpg",
            alt: "Außentreppe aus Blockstufen am Hang",
            caption: "Treppen & Wegebau",
          },
          {
            src: "/images/terrasse-bepflanzung.jpg",
            alt: "Terrasse mit Mauereinfassung und frischer Bepflanzung",
            caption: "Terrasse & Pflanzarbeiten",
          },
          {
            src: "/images/garten-fertigstellung.jpg",
            alt: "Fertiggestellte Außenanlage mit Rasenfläche und Treppe",
            caption: "Fertige Außenanlage",
          },
        ],
      }}
      approach={{
        eyebrow: "Unser Anspruch",
        headline: "Bauen mit System.",
        text: "Wir arbeiten marktorientiert, kompetent und partnerschaftlich — mit einem klaren Fokus auf Qualität und nachhaltige Lösungen. Dabei behalten wir stets das Gesamtbild im Blick.",
        items: [
          {
            title: "Ganzheitliche Umsetzung",
            description: "Statt Schnittstellenchaos — alles aus einer Hand.",
          },
          {
            title: "Technisch saubere Ausführung",
            description: "Normgerecht und nach aktuellen Standards.",
          },
          {
            title: "Praxiserprobte Lösungen",
            description: "Direkt aus dem Baualltag, verlässlich und effizient.",
          },
          {
            title: "Zusammenarbeit auf Augenhöhe",
            description: "Partnerschaftlich, transparent und verbindlich.",
          },
        ],
      }}
      contactText="Sie planen ein Bauvorhaben oder möchten Ihre Außenanlagen neugestalten? Sprechen Sie uns an — wir begleiten Ihr Projekt von Anfang an."
    />
  );
}
