# Makopa · Website & Kontakt

Stand: 14. September 2026. Kunden-Dashboard direkt in PostHog. Das vom Betreiber bestätigte Makopa-Projekt hat die ID **274100** und gehört zu einem separaten Konto. Die unten genannten Ereignisse sind in der Website implementiert. Das Dashboard [Makopa · Website & Kontakt](https://eu.posthog.com/project/274100/dashboard/951906) ist angelegt; Kacheln und Abnahme sind noch in Bearbeitung.

## Zugang für den Kunden

Der Kunde kann einen eigenen PostHog-Zugang als Organisationsmitglied erhalten und das Dashboard sowie Session-Replays direkt öffnen. Einladung erst an die vom Betreiber benannte Adresse versenden.

Im Free-Tarif sind alle Projekte für alle Organisationsmitglieder zugänglich; Ressourcen wie Dashboards sind für Mitglieder bearbeitbar. Für die Trennung verschiedener Kunden deshalb eine eigene Organisation je Kunde verwenden. Ein Dashboard-Filter ist keine Zugriffsbeschränkung. Granulare Zugriffsrechte sind tarifabhängig. [PostHog-Zugriffsrechte](https://posthog.com/docs/settings/access-control).

## Darstellung

- Titel: **Makopa · Website & Kontakt**.
- Zeitraum: letzte 30 Tage, Vergleich zum vorherigen Zeitraum, tägliche Auflösung.
- Nur die Produktions-Hosts `www.makopa.de` und `makopa.de`; localhost und Vercel-Previews ausschließen. Diesen Filter auch bei separat konfigurierten Replay-Kacheln berücksichtigen.
- Oben vier Kennzahlen, darunter zwei Diagramme je Reihe, kurze deutsche Erläuterungen und ein Replay-Bereich am Ende.
- Farben, soweit im Konto einstellbar: dunkles Blau für Reichweite, Orange für Kontaktaktionen, Grau für den Vergleichszeitraum. Bedeutung zusätzlich durch Beschriftungen kenntlich machen.
- Dashboard zunächst innerhalb der bestehenden Organisation halten; keine öffentlichen Freigaben, Einladungen oder E-Mail-Abonnements automatisch aktivieren.

## Kacheln und Definitionen

| Kachel                          | Darstellung                     | Datengrundlage                                                                                                                                                           |
| ------------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Erfasste Besucher               | Kennzahl mit Vergleich          | `$pageview`, eindeutige `distinct_id` über den gesamten Zeitraum; keine Summe täglicher Besucherzahlen                                                                   |
| Seitenaufrufe                   | Kennzahl mit Vergleich          | Anzahl `$pageview`                                                                                                                                                       |
| Telefon-Klicks                  | Kennzahl mit Vergleich          | Anzahl `phone_contact_initiated`                                                                                                                                         |
| E-Mail-Klicks                   | Kennzahl mit Vergleich          | Anzahl `email_contact_initiated`                                                                                                                                         |
| Besucher im Zeitverlauf         | Liniendiagramm                  | Täglich eindeutige `distinct_id` mit `$pageview`                                                                                                                         |
| Kontaktinteresse im Zeitverlauf | Zwei Linien                     | Tägliche Anzahl Telefon- und E-Mail-Klicks, getrennte Serien                                                                                                             |
| Beliebteste Seiten              | Horizontale Balken, Top 10      | `$pageview`, Aufschlüsselung nach `$pathname`, Anzahl Aufrufe                                                                                                            |
| Woher kommen Besucher?          | Horizontale Balken, Top 10      | `$pageview`, eindeutige Besucher je `$referring_domain`; fehlende Werte als „Direkt / unbekannt“, eigene Domains separat als interne Navigation kennzeichnen             |
| Interesse an Leistungen         | Horizontale Balken              | `service_area_selected`, Anzahl je `service_area`; bezeichnet Klicks auf die Leistungskacheln der Startseite                                                             |
| Weitere Aktionen                | Tabelle                         | Anzahl `contact_cta_clicked`, `directions_requested`, `company_brochure_downloaded`; deutsche Namen „Kontaktseite öffnen“, „Route aufrufen“, „Broschüren-Link anklicken“ |
| Aufzeichnungen ansehen          | Replay-Widget oder Schaltfläche | Letzte verfügbare Replays, Produktions-Hosts und Zeitraum berücksichtigen; Link zum Session-Replay-Bereich                                                               |

Quellenwerte zunächst im tatsächlichen Projekt prüfen. Die Aufschlüsselung nach Referrer zählt Besucher gegebenenfalls in mehreren Quellen; sie ist keine exklusive Erstkontakt-Zuordnung und keine Werbekampagnen-Attribution. Für die eingebaute Web-Analytics-Ansicht kann ergänzend eine Schaltfläche gesetzt werden.

## Erklärung direkt auf dem Dashboard

> Diese Auswertung zeigt die auf unserer Website erfasste Nutzung nach Analytics-Einwilligung. Besucher ohne Einwilligung oder mit blockiertem Tracking fehlen. Besucherzahlen beruhen auf Browserkennungen und entsprechen nicht sicher einzelnen Personen. Telefon- und E-Mail-Klicks zeigen Kontaktinteresse; sie bestätigen keinen geführten Anruf und keine versendete Nachricht. Replays erfordern eine eigene Einwilligung, zeigen maskierte Inhalte und stehen für 30 Tage zur Verfügung.

Beim Vergleich zusätzlich erläutern: Tageswerte eindeutiger Besucher lassen sich nicht zur Gesamtzahl addieren. Fehlende Daten als „Noch keine Daten“ darstellen; keine Beispiele als echte Messwerte ausgeben.

## Abnahme im Konto

1. Richtiges Projekt bestätigen und vorhandene Dashboards prüfen, um Doppelanlagen zu vermeiden.
2. Kacheln erstellen, speichern und in der vorgesehenen Reihenfolge anordnen.
3. Abfragen auf Ereignisnamen, Produktionsfilter und korrekte Aggregation prüfen. Alle Serien müssen die Dashboard-Zeitwahl übernehmen.
4. Prüfen, ob noch keine Daten vorliegen oder ob eine Abfrage tatsächlich fehlschlägt. Replays dürfen unabhängig von Analytics-Einwilligungen existieren.
5. Link zum gespeicherten Dashboard hier dokumentieren und nach Autorisierung den Kundenzugang einrichten.

[PostHog-Dashboards und Replay-Widgets](https://posthog.com/docs/product-analytics/dashboards), [Web Analytics](https://posthog.com/docs/web-analytics).
