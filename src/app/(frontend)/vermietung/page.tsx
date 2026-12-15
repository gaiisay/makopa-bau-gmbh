import { ServicePage } from "@/components/site/service-page";
import { generalRentalInquiryHref } from "@/lib/rentals";
import { getBusinessArea } from "@/lib/site-data";

import { getPayload } from "payload";
import type { Rental } from "@/payload-types";
import config from "@payload-config";
import { RentalCatalog } from "@/components/rentals/rental-catalog";

// Stock is operational data: each request reads the latest published state.
export const dynamic = "force-dynamic";

export default async function VermietungPage() {
  let items: Rental[] = [];
  let unavailable = false;
  try {
    const payload = await getPayload({ config });
    const { docs } = await payload.find({
      collection: "rentals",
      overrideAccess: false,
      depth: 1,
      sort: ["sortOrder", "title"],
      pagination: false,
    });
    items = docs;
  } catch (error) {
    console.error(
      "Mietkatalog konnte nicht geladen werden",
      error instanceof Error
        ? {
            name: error.name,
            code: "code" in error ? error.code : undefined,
            cause: error.cause instanceof Error ? error.cause.name : undefined,
            message: error.message
              .split("\n")[0]
              ?.replace(/postgres(ql)?:\/\/[^\s]+/gi, "[Datenbank]"),
          }
        : "Unbekannter Fehler",
    );
    unavailable = true;
  }

  return (
    <ServicePage
      catalog={
        items.length || unavailable ? (
          <RentalCatalog
            preview={process.env.VERCEL_ENV === "preview"}
            items={items}
            unavailable={unavailable}
          />
        ) : null
      }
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
      contactHref={generalRentalInquiryHref}
      contactText="Sie möchten Ihre Baustelle effizient und strukturiert aufsetzen? Sprechen Sie uns an — wir unterstützen Sie von der Planung bis zur Umsetzung."
      contactImage={{
        src: "/images/baugrube-bagger.jpg",
        alt: "Minibagger hebt eine Baugrube neben einem Wohnhaus aus",
      }}
    />
  );
}
