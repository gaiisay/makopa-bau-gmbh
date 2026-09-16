# SEO, Google- und KI-Sichtbarkeit: Makopa Bau

Stand: 16. September 2026; Live-Prüfungen vom 15. und 16. September 2026. Geprüft wurden der Quellcode und die öffentlich erreichbare Website `https://www.makopa.de`. Die unten beschriebenen Änderungen sind im lokalen Projekt umgesetzt; ein Deployment wurde nicht durchgeführt.

## Rahmen für weitere Änderungen

Sichtbares Wording, Überschriften, Leistungsbeschreibungen und neue Inhaltsabschnitte dürfen nur nach vorheriger Zustimmung des Auftraggebers geändert oder ergänzt werden. Die selbst formulierten Service-Questions und die sichtbaren Textänderungen wurden vollständig zurückgenommen. Auch die ergänzte Breadcrumb-Navigation und die Anpassung der Startseiten-Schriftgröße wurden zurückgenommen. Auch die ursprünglichen Meta-Titel und Meta-Beschreibungen sind wiederhergestellt. Im Seitentitel wird lediglich der Firmenname ergänzt. Technische SEO-Änderungen bleiben bestehen.

## Einschätzung

Die technische Grundlage ist ordentlich: statisch vorgerenderte Seiten, HTTPS, deutsche Sprachkennzeichnung, eigene Canonicals und Leistungsseiten, Sitemap, robots.txt und strukturierte Daten sind vorhanden. Die größten konkret gefundenen Schwächen waren unpräzise Unternehmensdaten im Schema, wenig lokale Einordnung im sichtbaren Einstieg, zunächst unsichtbarer Seiteninhalt und die noch leere Referenzseite.

**Eine Aussage über tatsächliche Google-Rankings, Suchvolumen oder die Häufigkeit von KI-Empfehlungen ist damit nicht möglich.** Es liegen keine Search-Console-, Unternehmensprofil- oder Bing-Webmaster-Auswertungen vor. Eine öffentliche Suchstichprobe ersetzt diese Daten nicht. Auch Core Web Vitals aus echten Nutzerbesuchen wurden nicht erhoben.

## Befunde und umgesetzte Verbesserungen

| Priorität | Befund | Umsetzung |
| --- | --- | --- |
| Hoch | Die strukturierten Öffnungszeiten mischten Verwaltung (Mi./Fr.) und Baustellenbetrieb (Mo.–Fr.). Das konnte Bürobesuche zu falschen Zeiten nahelegen. | Unternehmensprofil enthält die veröffentlichten Verwaltungszeiten. Die separat sichtbaren Baustellenzeiten bleiben bestehen. |
| Hoch | Organization und LocalBusiness waren getrennte, nicht eindeutig verknüpfte Entitäten. Der Betriebshof war als `Place` unter `subOrganization` eingeordnet. | Eine gemeinsame `GeneralContractor`-Entität verbindet Unternehmen, Website, Kontaktseite und Leistungen; Betriebshof als `location` mit eigener Adresse. |
| Hoch | Texte und Karten starteten per Motion mit `opacity: 0` und benötigten JavaScript zur Einblendung. Inhalte waren bereits im HTML, aber zunächst nicht sichtbar. | Inhaltsanimationen starten sichtbar (`initial={false}`). Hauptinhalte lassen sich auch bei blockierten Anwendungs-Skripten lesen. |
| Mittel | Die Startseite übernahm den im Layout vorgesehenen Firmenzusatz im Seitentitel nicht. | Ursprüngliche Meta-Titel und Meta-Beschreibungen unverändert beibehalten; lediglich den Firmenzusatz im Seitentitel zuverlässig ergänzen. Auch Open Graph und Twitter verwenden wieder die ursprünglichen Formulierungen. |
| Mittel | `createMetadata` setzte `robots` auf `undefined`, wodurch die vorgesehenen Standardvorgaben für Vorschauen nicht zuverlässig übernommen wurden. | Indexierbare Seiten erhalten explizite Indexierungs- und Vorschauvorgaben; individuelle `noindex`-Regeln bleiben wirksam. |
| Mittel | Die Projektgalerie enthält noch keine Referenzen, wurde aber zur Indexierung angeboten und in der Sitemap gelistet. | Vorläufig `noindex, follow`; aus der Sitemap entfernt. Nach Veröffentlichung echter Projekte beide Einstellungen zurücknehmen. |
| Mittel | Alle Sitemap-Einträge erhielten bei jedem Build ein neues `lastmod`. | Automatischen Build-Zeitstempel entfernt. Ein Änderungsdatum erst wieder ergänzen, wenn echte Inhaltsänderungen zuverlässig gepflegt werden. |
| Niedrig | Das Schema verwendete ein Favicon als Logo. | Bestehendes SVG-Logo als eigene, abrufbare Datei bereitgestellt. |
| Niedrig | Der gesamte Layout-Rahmen war eine Client-Komponente. | Statischer Rahmen und Footer werden als Server-Komponenten eingebunden; interaktive Navigation und Consent bleiben Client-Komponenten. |

## Inhaltsvorschläge – nicht umgesetzt, nur nach Freigabe

- Den Ortsbezug gegebenenfalls in einem bestehenden Einleitungstext ergänzen. Das bisherige Wording bleibt bis zur ausdrücklichen Freigabe bestehen.
- Einen Fragenbereich nur dann erwägen, wenn tatsächliche Kundenfragen und fachlich bestätigte Antworten vorliegen. Die zuvor selbst formulierten Fragen sind keine bestätigten Kundenfragen.
- Die Unterschiede zwischen `context.txt` und der sichtbaren Leistungsbeschreibung zur Schadstoffsanierung gemeinsam fachlich klären; keine eigenständige Umformulierung.
- Echte Referenzen nach Freigabe ergänzen; siehe Vorschlag unten.

## Was für Google-Sichtbarkeit noch offen ist

### 1. Indexierung und Nachfrage messen

In der Google Search Console die Domain-Property prüfen, `https://www.makopa.de/sitemap.xml` einreichen und Startseite sowie vier Leistungsseiten mit der URL-Prüfung kontrollieren. Eine vorhandene Google-Verifizierungsdatei im Repository belegt noch keinen aktiven Kontozugang oder eine erfolgreiche Indexierung.

Für einen Ausgangswert festhalten: indexierte Seiten, Impressionen, Klicks, CTR, durchschnittliche Position, Suchanfragen und Zielseiten. Markenanfragen („Makopa“) und Leistungsanfragen getrennt ansehen. Nach Veröffentlichung regelmäßig vergleichen; kleine Datenmengen und saisonale Schwankungen berücksichtigen.

### 2. Unternehmensprofil und Firmenverzeichnisse abgleichen

Die Website nennt Ringstraße 66, Leverkusen, als Büro und Gleueler Straße 72, Frechen, als Betriebshof. In der öffentlichen Suchstichprobe erschienen unter anderem ein [meinestadt-Eintrag mit Wolfhelmstraße 36 in Pulheim](https://branchenbuch.meinestadt.de/pulheim/company/15757271) und ein [Aroundhome-Profil mit Ortsbezug Pulheim](https://www.aroundhome.de/fachfirmen/firma/makopa-bau-gmbh/). Das ist ein Prüfhinweis, kein Beleg dafür, welcher Eintrag rechtlich oder betrieblich aktuell ist.

Im Google-Unternehmensprofil aktuelle Anschrift beziehungsweise Einzugsgebiet, Telefonnummer, Website, passende Kategorien, Leistungen und tatsächliche Besuchszeiten kontrollieren. Verwaltung und Betriebshof unterscheiden. Veraltete Kontaktdaten in Verzeichnissen berichtigen lassen; historische Registermeldungen nicht mit aktuellen Kontaktprofilen verwechseln. Verifizierte Profil-URLs können anschließend als `sameAs` im Unternehmensschema ergänzt werden.

Vollständigkeit, Relevanz, Entfernung und Bekanntheit sind für lokale Ergebnisse relevant. [Google: lokales Ranking](https://support.google.com/business/answer/7091?hl=de).

### 3. Echte Referenzen veröffentlichen

Die derzeit leere Projektgalerie ist die größte inhaltliche Lücke. Als nächster Schritt sind drei bis fünf belegbare Projekte sinnvoll: Ort/Region, Aufgabe, ausgeführte Leistungen, besondere Rahmenbedingungen, Zeitraum und eigene freigegebene Fotos. Namen und Adressen von Kunden nur mit geeigneter Freigabe veröffentlichen. Anschließend Projektseiten mit passenden Leistungen verlinken und die Indexierung der Galerie freigeben.

Die sichtbaren Angaben zu Teamgröße, abgeschlossenen Projekten und Erfahrung sollten regelmäßig gegen den tatsächlichen Stand geprüft werden. Sie wurden in diesem Review nicht unabhängig bestätigt oder hochgerechnet.

### 4. Domain-Weiterleitung prüfen

Live antwortete `https://www.makopa.de/` mit 200; `https://makopa.de/` leitete mit **307** auf die www-Adresse weiter. Für eine dauerhaft gewählte Hauptdomain ist eine dauerhafte Weiterleitung (301/308) im Hosting sinnvoll. Die vorhandenen Canonicals zeigen bereits auf www. Die Hosting-Konfiguration wurde nicht verändert. [Google: Weiterleitungen](https://developers.google.com/search/docs/crawling-indexing/301-redirects).

## KI-Sichtbarkeit

Google nennt für AI Overviews und AI Mode dieselben grundlegenden Voraussetzungen wie für die Websuche: zugängliche, indexierbare Inhalte, interne Verlinkung und strukturierte Daten, die zum sichtbaren Text passen. Spezielle KI-Dateien oder ein zusätzliches „KI-Schema“ sind dafür nicht erforderlich. [Google: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features).

Deshalb konzentriert sich die Umsetzung auf konsistente Unternehmensangaben und die technische Lesbarkeit der bestehenden HTML-Inhalte. Die bestehende robots.txt erlaubt öffentliche Seiten für `User-agent: *`; `/api/` bleibt ausgeschlossen. Es wurden keine crawler-spezifischen Ausnahmen oder Änderungen an Trainingsfreigaben ergänzt. Zusätzliche Sperren beim Hosting oder einzelne Bot-Netzbereiche wurden nicht umfassend getestet.

Für andere KI-Suchangebote verbessern dieselben Änderungen die technische Lesbarkeit; eine tatsächliche Nennung oder Empfehlung wurde nicht nachgewiesen. Als getrennte Erfolgskontrolle können wiederkehrende, dokumentierte Suchfragen und vermittelte Websitebesuche dienen. KI-Antworten sind variabel und ein einzelner Test ist kein stabiler Rankingwert.

## Validierung

Aktuelle Nachprüfung am 16. September: Die öffentliche robots.txt und Sitemap antworten mit HTTP 200. Die robots.txt verweist auf die Sitemap; alle neun aktuell live gelisteten URLs sind ohne Weiterleitung mit HTTP 200 erreichbar. Die lokalen Änderungen sind noch nicht veröffentlicht.

Im neuen Build sind acht indexierbare Seiten in der Sitemap enthalten und intern verlinkt. Die noch leere Projektgalerie sowie die bereits zuvor ausgeschlossenen Seiten Datenschutz und AGB haben `noindex, follow`. Für alle elf Seiten wurden Canonicals, Robots-Angaben und JSON-LD geprüft. Sämtliche Meta-Titel und Beschreibungen einschließlich Open Graph und Twitter stimmen wieder mit dem ursprünglichen Git-Stand überein; nur der Firmenzusatz im HTML-Seitentitel wird ergänzt. Auch alle sichtbaren Seiteninhalte entsprechen dem ursprünglichen Stand.

- `pnpm check`: ESLint und TypeScript erfolgreich.
- `pnpm test`: zehn Tests erfolgreich, einschließlich drei SEO-Regressionstests für Indexierung, Sitemap-Auswahl und Unternehmens-/Leistungsverknüpfung.
- `NEXT_PUBLIC_POSTHOG_DISABLED=true pnpm build`: Produktionsbuild erfolgreich, alle Seiten statisch vorgerendert. Analytics nur für diesen lokalen Prüfbuild deaktiviert.
- Die Browserprüfung vom 15. September bezog sich noch auf den damaligen Stand. Nach der Rücknahme werden Seiteninhalte gegen den ursprünglichen Git-Stand abgeglichen; die neuen Fragen und Breadcrumbs sind entfernt.
- Zusätzlich Prüfung mit blockierten JavaScript-Bundles: Überschriften und Leistungsinhalte bleiben sichtbar.
- HTTP-/HTML-Prüfung des lokalen Produktionsbuilds: eindeutige Canonicals und Titel, ein H1 je Seite, erwartete Robots-Angaben, JSON-LD lesbar, Sitemap ohne ausgeschlossene Seiten, Logo abrufbar.

Kein externer Rich-Results-Test, kein vollständiger Performance-Audit und kein Nachweis einer Rankingsteigerung. Diese Prüfungen bestätigen die technische Umsetzung, nicht die Aufnahme in Suchergebnisse.

## Pflegehinweise

Seitentitel, Canonicals und strukturierte Daten: `src/lib/seo.ts`. Änderungen an sichtbaren Anschriften und Öffnungszeiten vorab abstimmen und anschließend Kontaktseite, Footer und Unternehmensschema konsistent halten.

Google berücksichtigt `lastmod` nur bei zuverlässiger Pflege; `priority` und `changefreq` werden von Google ignoriert. [Google: Sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap). Für Unternehmensdaten siehe [Google: LocalBusiness](https://developers.google.com/search/docs/appearance/structured-data/local-business).
