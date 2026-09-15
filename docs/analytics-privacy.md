# Analytics und Datenschutz

Stand: 14. September 2026. Die Website wird laut Betreiber bei Vercel Pro ohne Observability Plus gehostet; PostHog nutzt den Free-Tarif; ein Datenschutzbeauftragter ist nicht benannt. Die Ansprechpartnerdaten stammen aus dem vorhandenen Impressum.

Nachtrag: Der Betreiber hat die übrigen Deployment-Punkte einschließlich PostHog-DPA, Klärung der Event-Löschung und Production-Variablen als erledigt bestätigt. Die folgenden technischen Einzelangaben dokumentieren den zuletzt konkret übermittelten Stand; eine neue Event-Retention-Einstellung oder ein konkreter Löschablauf wurde dabei nicht mitgeteilt.

## Technische Einrichtung

In Vercel unter **Project → Settings → Environment Variables** für Production (und gewünschte Preview-Umgebungen) setzen:

- `NEXT_PUBLIC_POSTHOG_KEY`: Projekt-Token aus PostHog, kein Personal API Key.
- `NEXT_PUBLIC_POSTHOG_HOST=https://eu.i.posthog.com`
- `NEXT_PUBLIC_POSTHOG_DISABLED=false`

Danach neu bauen/deployen: Next.js bettet öffentliche Variablen beim Build ein. Produktions-Builds ohne gültigen EU-Token/Host schlagen bewusst mit einem Konfigurationsfehler fehl. Für eine Website ohne PostHog ausdrücklich `NEXT_PUBLIC_POSTHOG_DISABLED=true` setzen. Lokal fehlen die Variablen folgenlos für die Website; die Konsole erklärt dann, warum Analytics nicht verfügbar ist.

PostHog lädt erst nach Einwilligung für Analytics oder Replays. Die drei Zwecke Analytics, Replays und Maps sind unabhängig. Ablehnen sendet keine PostHog-Anfragen, auch keine cookieless Events. Die Auswahl liegt 180 Tage in `makopa-privacy-v1` (localStorage). Einwilligungen laufen auch in offenen Tabs ab und Änderungen werden zwischen Tabs synchronisiert. Bei Änderungen einer aktiven PostHog-Freigabe wird Tracking zuerst gestoppt, dessen Browserdaten werden gelöscht, und die Seite wird neu geladen, um alte Warteschlangen/Replay-Puffer nicht weiterzuverwenden. Bereits laufende HTTP-Anfragen kann ein Widerruf nicht rückwirkend entfernen.

Das Banner zeigt zunächst nur die Kurzbeschreibung sowie „Alle ablehnen“, „Anpassen“ und „Alle akzeptieren“. Erst „Anpassen“ öffnet die einzelnen Dienste; das Öffnen und Ändern von Schaltern allein speichert keine Einwilligung. Die Datenschutzeinstellungen über Footer oder Kartenplatzhalter öffnen direkt die Detailansicht mit der bisherigen Auswahl. Auf kleinen Bildschirmen bleiben die Aktionen beim Scrollen erreichbar.

Replays (angepasst am 15. September 2026): öffentliche Seitentexte lesbar; alle Eingaben, bearbeitbare Textbereiche (`[contenteditable]`) und als sensibel markierte Inhalte (`.ph-mask`) maskiert; Consent-Oberfläche und iframes ausgeschlossen; keine Konsolenlogs, Netzwerk-Bodies/-Header oder Canvas-Aufzeichnungen. Neue dynamische Inhalte mit Besucherdaten müssen mit `.ph-mask` maskiert oder mit `.ph-no-capture` ausgeschlossen werden. Die Änderung gilt nach dem Deployment für neue Aufzeichnungen; bereits maskierte Texte wurden nie an PostHog übertragen und lassen sich rückwirkend nicht sichtbar machen. Analytics: pseudonyme Browserkennung, keine identifizierten Personenprofile, IP-Erfassung im SDK abgeschaltet. Die IP-Adresse ist für die Netzwerkverbindung weiterhin technisch erforderlich. Fehler aus der globalen Fehlerseite werden nur mit Analytics-Einwilligung übermittelt.

## Bestätigte Speicherfristen und offene Einrichtung

Die Browser-Einwilligungsfrist ist **keine** Löschfrist für bereits übermittelte Daten. Anbieter-Einstellungen können nicht durch `posthog.init()` gesetzt werden.

### PostHog

1. **Tarif bestätigt:** Free, laut Betreiber.
2. **Replay-Aufbewahrung bestätigt:** 30 Tage, durch den Screenshot aus **Settings → Project → Session replay → Data retention**. [Direkter Einstieg](https://eu.posthog.com/settings/project-replay). Änderungen gelten nur für neue Aufzeichnungen. [Dokumentation](https://posthog.com/docs/session-replay/recording-retention).
3. **Event-Einstellungen bestätigt:** `event_retention_months: 12`, `events_retention_enforced: false`, laut übermittelter API-Auskunft. Damit entfernt die zwölfmonatige Frist aktuell keine Events. Die API-Felder sind schreibgeschützt; laut [Dokumentation](https://posthog.com/docs/data/events-retention) ist Retention kein frei verkürzbares Löschwerkzeug. **Offen:** Im PostHog-Support mit Projekt-ID fragen: „Für unser Free-Projekt stehen `event_retention_months` auf 12 und `events_retention_enforced` auf false. Wann wird die Begrenzung wirksam, und wie gewährleisten wir bis dahin eine tatsächliche Löschung von Events nach zwölf Monaten?“ Antwort und gegebenenfalls erforderlichen Löschprozess dokumentieren. Bis dahin keine automatische Löschung nach zwölf Monaten zusagen.
4. **IP-Einstellung bestätigt:** Der Betreiber-Screenshot aus **Settings → Privacy → IP data capture configuration** zeigt „Discard client IP data“ aktiviert. Client-IP-Adressen werden damit nicht mit den Events gespeichert. Laut Einstellung können Transformationen wie GeoIP-Anreicherung und Bot-Erkennung die IP vor dem Verwerfen noch verarbeiten. Zusätzlich ist die IP-Erfassung im SDK deaktiviert.
5. **PostHog-DPA noch offen:** Laut Betreiber muss der [EU-Auftragsverarbeitungsvertrag](https://posthog.com/dpa) noch unterzeichnet werden. Abschluss vor dem produktiven Einsatz erledigen und die vollständig unterzeichnete Fassung aufbewahren. Ein öffentlich erreichbares Formular belegt keinen abgeschlossenen Vertrag. Die [Unterauftragsverarbeiter](https://posthog.com/subprocessors) ebenfalls prüfen.
6. Bei Betroffenenanfragen die PostHog-Löschwerkzeuge für Events und Replays nutzen; ein Browser-Widerruf löscht keine bereits gespeicherten Serverdaten. [Anleitung](https://posthog.com/docs/privacy/data-storage).

### Vercel

1. **Tarif bestätigt:** Pro ohne Observability Plus, laut Betreiber.
2. **Project → Logs** sowie gebuchte Observability-Erweiterungen und **Drains** prüfen. Externe Drains hätten eigene Speicherfristen.
3. [Runtime-Log-Dokumentation](https://vercel.com/docs/logs/runtime): Hobby 1 Stunde, Pro 1 Tag, Enterprise 3 Tage, mit Observability Plus bis 30 Tage. Diese Zeiträume gelten für Runtime-Logs, nicht pauschal für alle Sicherheits-/Betriebsdaten des Anbieters.
4. Vercels [DPA](https://vercel.com/legal/dpa) ist öffentlich zugänglich. Nach Abschnitt 1 gilt sie für Pro und Enterprise und wird mit Abschluss des zugrunde liegenden Vertrags oder durch gesonderte Unterzeichnung verbindlich; Abschnitt 3 erklärt sie zum Vertragsbestandteil. Für den regulären Pro-Vertrag ist deshalb keine zusätzliche separate Unterschrift erforderlich. Eine datierte Kopie zusammen mit den Pro-Vertragsunterlagen aufbewahren. Maßgeblich ist die vertragliche Einbeziehung, nicht allein die öffentliche Verfügbarkeit. [Datenschutzhinweise](https://vercel.com/legal/privacy-notice).

Die Datenschutzerklärung verwendet die bestätigten Angaben: Vercel Pro mit Runtime-Logs für 1 Tag, PostHog-Replays mit 30 Tagen und Events mit einer derzeit nicht durchgesetzten tariflichen Frist von zwölf Monaten. Die längere mögliche Event-Speicherung ist ausdrücklich benannt. Diese Offenlegung ersetzt keinen festgelegten und umgesetzten Löschprozess. Sobald PostHog die Frist durchsetzt oder ein gesonderter Löschprozess eingerichtet ist, den Abschnitt „Speicherdauer“ in `src/app/datenschutz/page.tsx` aktualisieren. Änderungen an Zwecken/Diensten benötigen eine neue Consent-Version und eine passende Datenschutzerklärung.

## Prüfung

- `pnpm check`: ESLint und TypeScript.
- `pnpm test` (Node.js 22.18+): beschädigte, abgelaufene und getrennte Einwilligungen sowie verpflichtende Produktionskonfiguration.
- `pnpm build`: Produktionsbuild mit Konfigurationsvalidierung.
- Browser: vor Auswahl/bei Ablehnung keine PostHog-/Google-Anfragen; Analytics ohne Replay; Replay ohne Analytics; Änderungen/Widerruf, erneuter Besuch und mobile Bedienung.

Rechtliche Quellen: [Art. 6, 7, 13 und 15–21 DSGVO](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32016R0679), [§ 25 TDDDG](https://www.gesetze-im-internet.de/ttdsg/__25.html), [PostHog-Datenschutz](https://posthog.com/privacy), [Replay-Maskierung](https://posthog.com/docs/session-replay/privacy), [Google-Datenschutz](https://policies.google.com/privacy?hl=de).

### Ergebnis der lokalen Prüfung

- `pnpm check` ohne Fehler oder Warnungen; 7 automatisierte Tests erfolgreich; Produktionsbuild erfolgreich.
- Im Browser vor Auswahl und nach Ablehnung keinerlei externe Anfragen auf der Kontaktseite, kein PostHog-Projekt-Cookie und keine Karte. Ablehnung bleibt nach Neuladen erhalten.
- Analytics allein: Event-Übertragung HTTP 200, Recorder nicht geladen. Replay allein: `$snapshot` an `/s/` mit HTTP 200, keine Analytics-Event-Anfragen.
- Prüfung vom 14. September vor der Anpassung der Textmaskierung: übertragenen Replay-Payload dekomprimiert, DOM-Texte maskiert, Kontaktüberschrift nicht im Klartext enthalten. Seit der Anpassung sollen öffentliche Überschriften lesbar sein; Eingaben bleiben maskiert.
- Widerruf: Projekt-Cookies und Sitzungsspeicher entfernt, nach Neustart keine PostHog-Anfragen. Google Maps lässt sich unabhängig ohne PostHog aktivieren und wieder entfernen.
- Datenschutzseite und Einstellungen bei 390 px Bildschirmbreite visuell geprüft, kein horizontaler Überlauf.

ESLint bleibt auf Major 9, da die mit Next.js 16.2 gelieferten Parser/Plugins mit ESLint 10 noch Laufzeitfehler verursachen. Die Konfiguration verwendet die native Flat Config. Ein späteres Major-Upgrade sollte gemeinsam mit dem Next.js-Lint-Stack geprüft werden.
