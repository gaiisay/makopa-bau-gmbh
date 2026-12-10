import { ServicePage } from "@/components/site/service-page";
import { getBusinessArea } from "@/lib/site-data";

export default function VermietungPage() {
  return (
    <ServicePage
      area={getBusinessArea("vermietung")}
      hero={{
        intro:
          "Ein funktionierender Baustellenbetrieb beginnt lange vor der eigentlichen Bauausführung. Von der Planung über die Einrichtung bis zur Vermietung — praxisgerechte Lösungen aus einer Hand.",
        image: {
          src: "/images/vermessung-planmatic.jpg",
          alt: "Planiergerät mit Lasersteuerung und Vermessungsstativ",
          position: "65% center",
        },
        ctaLabel: "Angebot anfordern",
      }}
      groups={[
        {
          id: "leistungen",
          title: "Unsere Leistungen im Überblick",
          intro:
            "Baustelleneinrichtung, Genehmigungen, Hilfskonstruktionen und ausgewählte Geräte für strukturierte Projektabläufe.",
          items: [
            {
              title: "Vermietung von Baustelleneinrichtung",
              description: "Flexible Lösungen für jede Baustellengröße.",
              features: [
                "Bereitstellung & Vermietung von Baustelleneinrichtung",
                "Organisation & Aufbau von Lager-, Arbeits- & Verkehrsflächen",
                "Anpassung der Einrichtung an Baufortschritt & Projektanforderungen",
                "Unterstützung bei der strukturierten Baustellenorganisation",
              ],
            },
            {
              title: "Vermessungsrelevante Konstruktionen",
              description: "Präzision als Grundlage für den Bau.",
              features: [
                "Herstellung von Schnurgerüsten und Absteckungen",
                "Einrichtung von Höhen- und Bezugspunkten",
                "Erstellung temporärer Konstruktionen für die Bauausführung",
                "Unterstützung der Vermessungsarbeiten auf der Baustelle",
              ],
            },
            {
              title: "Antragstellung & Genehmigungsmanagement",
              description: "Wir kümmern uns um die formalen Voraussetzungen.",
              features: [
                "Beantragung von Baustelleneinrichtungen im öffentlichen Raum",
                "Mitwirkung bei der Erstellung erforderlicher Unterlagen",
                "Abstimmung mit Behörden und zuständigen Stellen",
                "Begleitung des Genehmigungsprozesses",
              ],
            },
            {
              title: "Vermietung ausgewählter Baustellengeräte",
              description: "Die passende Technik zur richtigen Zeit.",
              features: [
                "Vermietung ausgewählter & projektspezifischer Geräte",
                "Funktionsgeprüfte und einsatzbereite Technik",
                "Flexible Einsatzdauer abgestimmt auf Baufortschritt",
                "Integration in den Baustellenablauf",
              ],
            },
          ],
        },
      ]}
      gallery={{
        images: [
          {
            src: "/images/verkehrssicherung-absperrung.jpg",
            alt: "Baustellenabsperrung mit Halteverbotsschildern vor einem Wohnhaus",
            caption: "Genehmigung & Verkehrssicherung",
          },
          {
            src: "/images/maschinenpark.jpg",
            alt: "Radlader und Minibagger auf einer Baustelle",
            caption: "Geräte & Baustelleneinrichtung",
          },
          {
            src: "/images/aussenanlage-absteckung.jpg",
            alt: "Abgesteckte Fläche mit Fluchtstangen und Kanteneinfassung",
            caption: "Absteckung & Bezugspunkte",
          },
        ],
      }}
      approach={{
        eyebrow: "Unser Ansatz",
        headline: "Baustellen intelligent organisieren.",
        text: "Wir verstehen Baustellen nicht nur als Ort der Ausführung, sondern als System, das funktionieren muss. Deshalb kombinieren wir Organisation, Technik und praktische Erfahrung.",
        items: [
          {
            title: "Entlastung bei Organisation",
            description:
              "Weniger Bürokratie für Sie — mehr Fokus auf Ihr Bauprojekt.",
          },
          {
            title: "Praxiserprobte Lösungen",
            description: "Direkt aus dem Baualltag, verlässlich und effizient.",
          },
          {
            title: "Flexible Anpassung",
            description: "An Projektgrößen und individuelle Anforderungen.",
          },
          {
            title: "Dienstleistung & Vermietung",
            description: "Kombination aus Service und Technik aus einer Hand.",
          },
        ],
      }}
      contactText="Sie möchten Ihre Baustelle effizient und strukturiert aufsetzen? Sprechen Sie uns an — wir unterstützen Sie von der Planung bis zur Umsetzung."
      contactImage={{
        src: "/images/baugrube-bagger.jpg",
        alt: "Minibagger hebt eine Baugrube neben einem Wohnhaus aus",
      }}
    />
  );
}
