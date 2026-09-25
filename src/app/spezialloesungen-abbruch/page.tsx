import { ServicePage } from "@/components/site/service-page";
import { getBusinessArea } from "@/lib/site-data";

export default function SpezialloesungenAbbruchPage() {
  return (
    <ServicePage
      area={getBusinessArea("spezialloesungen-abbruch")}
      hero={{
        subtitle: "Sichere und strukturierte Rückbaulösungen",
        intro:
          "Abbruch erfordert präzise Planung, saubere Ausführung und ein hohes Maß an Verantwortung. Wir sorgen für einen sicheren, wirtschaftlichen und reibungslosen Ablauf — von der Entkernung bis zur fachgerechten Entsorgung.",
        image: {
          src: "/images/abbruch-bagger-hero.jpg",
          alt: "Volvo-Kurzheckbagger mit Sortiergreifer beim Rückbau",
          position: "70% center",
        },
        ctaLabel: "Projekt anfragen",
      }}
      groups={[
        {
          id: "leistungen",
          eyebrow: "Abbruch",
          title: "Abbruch & Rückbau",
          intro:
            "Strukturierter Rückbau, sichere Entkernung und fachgerechte Entsorgung — für Projekte jeder Größenordnung.",
          items: [
            {
              title: "Rückbau & Gebäudeabbruch",
              description: "Wir schaffen Platz für Neues.",
              features: [
                "Abbruch von Wohngebäuden, Gewerbeobjekten & Nebenanlagen",
                "Teil- und Komplettabbrüche",
                "Rückbau auch unter beengten Platzverhältnissen",
                "Selektiver Rückbau zur Materialtrennung",
              ],
            },
            {
              title: "Entkernung & vorbereitende Maßnahmen",
              description: "Gezielte Vorbereitung für den Rückbau.",
              features: [
                "Ausbau von nichttragenden Bauteilen",
                "Entfernung von Bodenbelägen, Decken- & Wandverkleidungen",
                "Rückbau technischer Einbauten",
                "Vorbereitung für schadstoffbezogene Arbeiten",
              ],
            },
            {
              title: "Schadstoffsanierung",
              description: "Sicherer Umgang mit belasteten Materialien.",
              features: [
                "Umsetzung von Sanierungsmaßnahmen nach Vorgaben",
                "Maßnahmen gemäß TRGS 519 (Asbest) & TRGS 521 (KMF)",
                "Einrichtung von Schutz- & Abschottungsmaßnahmen",
                "Staub- & Emissionsminimierung in sensiblen Bereichen",
              ],
            },
            {
              title: "Abbruchlogistik & Materialmanagement",
              description: "Effiziente Abläufe auf der Baustelle.",
              features: [
                "Organisation von Abtransport und Entsorgung",
                "Trennung und Sortierung von Baustoffen",
                "Koordination von Containerdiensten & Transporten",
                "Unterstützung eines geordneten Baustellenablaufs",
              ],
            },
            {
              title: "Sicherung & Schutzmaßnahmen",
              description: "Schutz von Mensch, Gebäude und Umgebung.",
              features: [
                "Einrichtung von Staubschutzsystemen & Abschottungen",
                "Sicherung von Arbeitsbereichen & angrenzenden Flächen",
                "Schutzmaßnahmen bei Arbeiten im Bestand",
                "Umsetzung von Sicherheitskonzepten",
              ],
            },
            {
              title: "Rückbau von Außenanlagen & Fundamenten",
              description: "Auch im Außenbereich alles aus einer Hand.",
              features: [
                "Rückbau von Fundamenten, Bodenplatten & befestigten Flächen",
                "Aufnahme von Pflaster- und Belagsflächen",
                "Rückbau von Einfassungen und baulichen Anlagen",
              ],
            },
          ],
        },
        {
          id: "spezialloesungen",
          eyebrow: "Speziallösungen",
          title: "Speziallösungen",
          intro:
            "Individuelle Lösungen für anspruchsvolle Bauprojekte — maßgeschneidert, praxisorientiert und nahtlos integriert.",
          items: [
            {
              title: "Arbeitsplatzverkabelung & Infrastruktur",
              description:
                "Zukunftssichere Grundlagen für moderne Arbeitswelten.",
              features: [
                "Vorbereitung & Verlegung von Kabeltrassen und Leitungswegen",
                "Integration in Bodenaufbauten, Wände & Installationsbereiche",
                "Strukturierte Leitungsführung für flexible Arbeitsplatzkonzepte",
                "Koordination mit Fachgewerken (z. B. Elektro)",
              ],
            },
            {
              title: "Betriebsausstattungen",
              description:
                "Funktionale Ausstattung für Bürogebäude & Lagerhallen.",
              features: [
                "Montage & Integration von Betriebseinrichtungen",
                "Umsetzung von Lager- und Ordnungssystemen",
                "Anpassung an bauliche Gegebenheiten vor Ort",
                "Funktionale Optimierung von Arbeitsbereichen",
              ],
            },
            {
              title: "Rolltore & Toranlagen",
              description: "Zuverlässige Zugangslösungen für Ihr Grundstück.",
              features: [
                "Bauliche Integration von Toranlagen",
                "Montage von Rolltoren & elektrischen Toranlagen",
                "Herstellung der notwendigen Fundamente & Anschlüsse",
                "Abstimmung mit Herstellern & Fachfirmen",
              ],
            },
            {
              title: "Containeranlagen",
              description: "Flexible Raumlösungen für Baustellen und Projekte.",
              features: [
                "Planung & Aufbau von Containeranlagen",
                "Herstellung der Infrastruktur (Fundamente, Wege, Anschlüsse)",
                "Organisation von Aufstellung & Anpassung an Baufortschritt",
                "Rückbau und Wiederverwertung nach Projektabschluss",
              ],
            },
          ],
        },
      ]}
      gallery={{
        images: [
          {
            src: "/images/rueckbau-maschinen.jpg",
            alt: "Minibagger und Radlader beim Rückbau eines Gebäudes",
            caption: "Rückbau & Materialtrennung",
          },
          {
            src: "/images/staubschutzwand.jpg",
            alt: "Staubschutzwand aus OSB-Platten mit Schiebetür",
            caption: "Abschottung & Staubschutz",
          },
          {
            src: "/images/bodenschutz.jpg",
            alt: "Holzplatten schützen den Boden vor Aufzugstüren",
            caption: "Schutzmaßnahmen im Bestand",
          },
        ],
      }}
      approach={{
        eyebrow: "Warum Makopa Bau",
        headline: "Kontrolle und Sicherheit im Rückbau.",
        text: "Wir arbeiten strukturiert, verantwortungsbewusst und mit Blick auf das Gesamtprojekt. Dabei unterstützen wir aktiv die Koordination auf der Baustelle.",
        items: [
          {
            title: "Erfahrung unter anspruchsvollen Bedingungen",
            description: "Komplexe Rückbauten sicher und planmäßig umgesetzt.",
          },
          {
            title: "Saubere Materialtrennung",
            description: "Strukturierte Abläufe bei Sortierung & Entsorgung.",
          },
          {
            title: "Hoher Fokus auf Sicherheit",
            description: "Umfassende Schutzmaßnahmen für Mensch und Umgebung.",
          },
          {
            title: "Lösungsorientiertes Arbeiten",
            description: "Direkt aus der Praxis, verlässlich bei jedem Projekt.",
          },
        ],
      }}
      contactText="Sie planen einen Abbruch oder Rückbau? Sprechen Sie uns an — wir begleiten Ihr Projekt von der ersten Einschätzung bis zur fertigen Baufreiheit."
    />
  );
}
