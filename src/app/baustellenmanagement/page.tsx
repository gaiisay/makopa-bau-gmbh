import { ServicePage } from "@/components/site/service-page";
import { getBusinessArea } from "@/lib/site-data";

export default function BaustellenmanagementPage() {
  return (
    <ServicePage
      area={getBusinessArea("baustellenmanagement")}
      hero={{
        subtitle: "Unterstützende Leistungen",
        intro:
          "Von der Organisation über die Logistik bis zur Schnittstellenkoordination — für einen reibungslosen Bauablauf.",
        image: {
          src: "/images/baustelle-geruest.jpg",
          alt: "Eingerüstete Großbaustelle mit mehreren Geschossen",
        },
        ctaLabel: "Angebot anfordern",
      }}
      groups={[
        {
          id: "leistungen",
          title: "Unsere Leistungen im Überblick",
          intro:
            "Umfassende Unterstützung für einen strukturierten und sicheren Baustellenbetrieb.",
          items: [
            {
              title: "Baustellenorganisation",
              description:
                "Unterstützung bei der Strukturierung und Aufrechterhaltung geordneter Baustellenabläufe.",
              features: [
                "Strukturierung geordneter Baustellenabläufe",
                "Einrichtung und Anpassung von Baustellenbereichen",
                "Reibungsloser Bauablauf in bedarfsgerechter Abstimmung mit dem Kunden",
              ],
            },
            {
              title: "Baustellenlogistik",
              description:
                "Unterstützung bei der Koordination von Materialanlieferungen und Gerätebewegungen.",
              features: [
                "Koordination von Materialanlieferungen & Gerätebewegungen",
                "Flächenorganisation (Lager-, Verkehrs- & Arbeitsbereiche)",
                "Optimierung von Transportwegen & Baustellenzugängen",
              ],
            },
            {
              title: "Schnittstellenkoordination zwischen Gewerken",
              description:
                "Unterstützung bei der Abstimmung von Arbeitsabläufen zwischen beteiligten Gewerken.",
              features: [
                "Abstimmung von Arbeitsabläufen zwischen Gewerken",
                "Vermeidung von Behinderungen & Überschneidungen",
                "Abstimmung von Übergabepunkten & Arbeitsfortschritten",
              ],
            },
            {
              title: "Arbeitsschutz & Sicherheitsmaßnahmen",
              description:
                "Unterstützung bei der praktischen Umsetzung vorgegebener Sicherheits- und Schutzmaßnahmen.",
              features: [
                "Umsetzung vorgegebener Sicherheits- & Schutzmaßnahmen",
                "Einhaltung von Baustellenregelungen & Sicherheitsvorgaben",
                "Minimierung von Gefährdungen im laufenden Betrieb",
              ],
            },
            {
              title: "Umsetzung projektspezifischer Konzepte",
              description:
                "Unterstützung bei der Umsetzung vorgegebener Baustellenkonzepte wie Staubschutz, Logistik und Zugangskonzepte.",
              features: [
                "Staubschutz-, Logistik- & Zugangskonzepte",
                "Anpassung der Konzepte an den Baufortschritt",
                "Sicherstellung der praktischen Umsetzbarkeit",
              ],
            },
          ],
        },
      ]}
      gallery={{
        images: [
          {
            src: "/images/baustellenorganisation.jpg",
            alt: "Bohr- und Saugtechnik auf einer Dachbaustelle",
            caption: "Baustellenorganisation",
          },
          {
            src: "/images/bodenschutz.jpg",
            alt: "Holzplatten schützen den Boden vor Aufzugstüren",
            caption: "Schutzmaßnahmen im Bestand",
          },
          {
            src: "/images/staubschutzwand.jpg",
            alt: "Staubschutzwand aus OSB-Platten mit Schiebetür",
            caption: "Staubschutz- & Zugangskonzept",
          },
        ],
      }}
      approach={{
        eyebrow: "Warum Makopa Bau",
        headline: "Ganzheitliche Projektabwicklung aus einer Hand.",
        items: [
          {
            title: "Ganzheitliche Projektabwicklung",
            description: "Alle unterstützenden Leistungen aus einer Hand.",
          },
          {
            title: "Praxisnahe Lösungen",
            description: "Mit unternehmerischem Denken direkt aus dem Baualltag.",
          },
          {
            title: "Verlässlichkeit",
            description: "Die man messen kann — termingerecht und transparent.",
          },
        ],
      }}
      contactText="Kontaktieren Sie uns für eine kostenlose und unverbindliche Beratung. Wir freuen uns auf Ihre Anfrage."
    />
  );
}
