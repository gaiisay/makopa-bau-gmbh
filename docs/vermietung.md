# Vermietung

## Umfang

- `/vermietung`: veröffentlichte Angebote mit Suche, Kategorien, aktuellem Bestand, Bruttopreisen, Kaution, technischen Angaben und Mietbedingungen.
- `/admin`: deutschsprachige Payload-Verwaltung für Angebote, Produktbilder und Benutzer.
- `/vermietung/anfrage`: allgemeine oder artikelbezogene Anfrage. Der Server prüft Angaben und Artikel, versendet zuerst an das Vermietungspostfach und anschließend eine Bestätigung ohne Freitext an den Kunden. Antworten auf die erste Mail gehen an den Kunden. Eine Bestätigung ist keine Reservierung.
- Der Missbrauchsschutz begrenzt den Versand pro 15 Minuten auf drei Anfragen je E-Mail-Adresse und zehn je IP-Adresse. Nur pseudonymisierte Zähler werden gespeichert. Die Migration `20261214_130000_inquiry_limits` ist dafür erforderlich.
- Verfügbarkeit ist eine aktuelle Bestandsauskunft, keine Verfügbarkeitsprüfung für einen zukünftigen Zeitraum. Telefonische Vermietungen, Wartung und Eigenbedarf müssen im verfügbaren Bestand berücksichtigt werden.
- Beispielangebote werden ausdrücklich gekennzeichnet und können nur in einer Vorschau angefragt werden. Ohne veröffentlichte Einträge bleibt der Katalog ausgeblendet. Besucher können trotzdem eine allgemeine Mietanfrage stellen. Bei Datenbankfehlern erscheint ein Hinweis.

## Lokal starten

Voraussetzungen: pnpm, eine aktuelle Node-Version mit Unterstützung für `--test-force-exit` (z. B. Node 24) und PostgreSQL.

```bash
pnpm install --frozen-lockfile
cp .env.example .env
docker compose -f compose.rentals.yml up -d --wait
```

In `.env` setzen:

- `DATABASE_URL`: Verbindung zur eigenen Entwicklungsdatenbank. Die Vorlage passt zur Docker-Konfiguration.
- `PAYLOAD_SECRET`: zufälliges Geheimnis, mindestens 32 Zeichen.
- `NEXT_PUBLIC_POSTHOG_DISABLED=true` für die lokale Vorschau ohne Analytics.
- `PAYLOAD_DB_PUSH=false`, wenn die Datenbank ausschließlich über Migrationen verwaltet werden soll. Empfohlen, um denselben Ablauf wie in Produktion zu testen.

```bash
pnpm cms:migrate
pnpm dev --port 3101
```

### Ersten Administrator anlegen

`CMS_ADMIN_EMAIL` und `CMS_ADMIN_PASSWORD` (mindestens 16 Zeichen) vorübergehend in der lokalen `.env` setzen, dann:

```bash
pnpm cms:bootstrap
```

Danach das Passwort aus `.env` entfernen und `/admin/login` öffnen. Das Skript legt nur dann einen Administrator an, wenn noch keine Benutzer existieren. Die öffentliche Payload-Erstregistrierung ist zusätzlich per Hook gesperrt, auch wenn Payload intern Zugriffskontrollen übergeht.

Das erste Administratorkonto ist für `verwaltung@makopa.de` angelegt. Nach Freischaltung über „Passwort vergessen?“ ein eigenes Passwort setzen. Mietanfragen gehen an das separate IONOS-Postfach `vermietung@makopa.de` (`contact.rentalEmail`). Nach der Freischaltung den Empfang prüfen.

Weitere Konten legt der Administrator bei Bedarf im Bereich „Benutzer“ an. Die Rolle „Vermietung pflegen“ kann Angebote, Bilder und das eigene Passwort ändern. Ohne SMTP werden Passwort-Mails lokal auf der Konsole ausgegeben. Dafür ausschließlich Testkonten verwenden.

### Demonstrationsdaten

Nur in einer lokalen Entwicklungsdatenbank:

```bash
CMS_ALLOW_DEMO_SEED=true pnpm cms:seed
```

Das Skript ergänzt drei gekennzeichnete Beispiele anhand eindeutiger Artikelkennungen. Wiederholte Aufrufe überschreiben keine vorhandenen Angebote. In Produktion und auf Vercel ist das Skript gesperrt. Die Produktion kann leer starten. Marc kann die Angebote nach dem Livegang selbst einpflegen.

## Angebote pflegen

1. Unter `/admin` „Mietangebote“ öffnen und ein Angebot anlegen.
2. Bezeichnung, eindeutige Artikelkennung, Kategorie, Beschreibung und Mietbedingungen eingeben. Optional ein Produktbild und technische Angaben ergänzen.
3. Preise direkt in Euro eingeben, höchstens zwei Nachkommastellen. Tages- und Wochenpreis sind Bruttopreise inklusive gesetzlicher Mehrwertsteuer. Alternativ „Preis auf Anfrage“ wählen. Bei festem Preis ist ein Tagespreis erforderlich.
4. Bei Bestandsanzeige Gesamtbestand und aktuell verfügbare Anzahl eintragen. Ganze Stückzahlen verwenden; verfügbar darf nicht größer als gesamt sein.
5. „Auf der Webseite veröffentlichen“ aktivieren und speichern. Eine unveröffentlichte Position ist für Besucher auch über die API nicht lesbar.

Die Zustände ergeben sich aus dem Bestand:

| Daten                                      | Anzeige                 |
| ------------------------------------------ | ----------------------- |
| Individuell auf Anfrage                    | Auf Anfrage             |
| Verfügbar = Gesamtbestand                  | Verfügbar               |
| Verfügbar zwischen 1 und Gesamtbestand − 1 | Eingeschränkt verfügbar |
| Verfügbar = 0                              | Derzeit nicht verfügbar |

Das Rückgabedatum ist eine Prognose. Es ändert den Bestand niemals automatisch. Nach Rückgabe und Funktionsprüfung die verfügbare Anzahl erhöhen. Interne Notizen und der bearbeitende Benutzer sind nicht öffentlich lesbar. Payload speichert bis zu 30 Versionen pro Angebot; der Bearbeiter wird mitgespeichert.

Der Verwaltungsbereich ist von PostHog-Analytics und Sitzungsaufzeichnungen ausgeschlossen. Öffentliche Seiten behalten das bestehende Consent-Verhalten.

## Aufbau und spätere Erweiterung

- `src/payload.config.ts`: PostgreSQL, deutsche Verwaltung, Uploads und Typgenerierung.
- `src/cms/collections.ts`: Benutzer, Bilder und Mietangebote einschließlich Rechte- und Datenprüfungen.
- `src/lib/rentals.ts`: Verfügbarkeitsanzeige, Formatierung und Links zum Anfrageformular.
- `src/lib/inquiry-email.ts` erstellt die E-Mails für das Vermietungspostfach und die Eingangsbestätigung.
- `src/components/rentals/rental-catalog.tsx`: Suche, Filter und Angebotskarten.
- `src/app/(frontend)/vermietung/page.tsx`: serverseitige öffentliche Abfrage mit `overrideAccess: false`. Die Route liest bei jedem Aufruf den aktuellen Stand, ohne dauerhaften Seitencache.
- `src/migrations`: PostgreSQL-Migrationen einschließlich der Payload-Systemtabellen.

Ein Mietangebot fasst in V1 identische, austauschbare Artikel zusammen. Einzelgeräte mit eigener Historie und Kennung sowie zeitbezogene Belegungen sind Erweiterungen.

## Vermietung per Codex

Der MCP-Server unter `/api/mcp` ist Teil der Website. Es gibt keinen zusätzlichen öffentlichen Chat. Der Zugang wird dem bestehenden Konto aus `CMS_ADMIN_EMAIL` zugeordnet (Standard `verwaltung@makopa.de`). Die Werkzeuge arbeiten mit der Rolle „Vermietung pflegen“, auch wenn das Konto selbst Administrator ist.

1. Migrationen ausführen und das Konto anlegen. Für jede Umgebung einen eigenen zufälligen Token mit mindestens 32 Zufallsbytes im Passwortmanager erstellen. Nur den SHA-256-Hash des exakten Token-Texts ohne Zeilenumbruch als `RENTAL_MCP_TOKEN_SHA256` auf dem Server hinterlegen (64 kleine Hex-Zeichen). Ohne Hash bleibt der Endpunkt abgeschaltet. Zum Widerruf Hash entfernen oder ersetzen und neu deployen.
2. Auf Marcs Gerät den Token als Umgebungsvariable `MAKOPA_PAYLOAD_MCP_TOKEN` für Codex bereitstellen. In der Codex-Konfiguration eintragen:

```toml
[mcp_servers.makopa]
url = "https://www.makopa.de/api/mcp"
bearer_token_env_var = "MAKOPA_PAYLOAD_MCP_TOKEN"
```

3. Die Verbindung mit einer Leseanfrage prüfen, etwa „Zeige mir alle Mietangebote“. Schreibtests mit Beispieldaten nur in einer separaten Testumgebung durchführen.

Codex kann Angebote und Bilder suchen, Entwürfe anlegen sowie Bestand, Preise, Texte, Bedingungen, Bildzuordnung und Veröffentlichung ändern. Neue Fotos zuerst in Payload hochladen. Für bestehende Artikel sind eine exakte Kennung und eine aktuelle Vorschau erforderlich. Codex ist angewiesen, die Freigabe im Chat einzuholen. Die Vorschau-ID prüft die Datenversion, eine separate menschliche Freigabe wird serverseitig nicht erzwungen. Keine Werkzeuge für Löschungen, Benutzer oder Einstellungen. Die Versionshistorie nennt „Codex“ als Quelle. Das Limit von 60 authentifizierten Anfragen pro Minute gilt je Serverinstanz.

## Stand der Umstellung am 15. Dezember 2026

Neon und Blob in Frankfurt sind ausschließlich mit Production verbunden. Die Ressourcen tragen weiterhin den ursprünglichen Namen `makopa-vermietung-preview`. Vor Änderungen die Ressourcen-ID und Zielumgebung prüfen. Alle vier Migrationen sind eingespielt. Das Testkonto, die beiden Beispielartikel samt Versionen und das Testbild wurden entfernt. Die vier Vermietungs-Previews wurden gelöscht.

Die bisherigen Secrets `SMTP_PASSWORD` und `PAYLOAD_SECRET` sind nur Production zugeordnet. Der MCP-Zugang verwendet `RENTAL_MCP_TOKEN_SHA256`. Den separaten Zugangsschlüssel vertraulich übergeben und niemals ins Repository oder in die PDF-Anleitungen aufnehmen.

Anleitungen für Marc: [Schnellstart](../output/pdf/Makopa-Schnellstart.pdf) und [ChatGPT Desktop](../output/pdf/Makopa-ChatGPT.pdf). Nach dem Livegang die Zustellung der Passwort-Mail, den Login, eine Anfrage und den lesenden Zugriff über die Desktop-App prüfen.

## Optionale neue Vercel-Vorschau

Es gibt derzeit keine angebundene Preview-Datenbank. Preview-Builds benötigen eine eigene Konfiguration. Die folgenden Schritte gelten nur für eine erneute Einrichtung.

- Im bestehenden Vercel-Projekt die Variablen auf **Preview** und den jeweiligen Testbranch begrenzen. Den Zugriff auf die Vorschau auf die vorgesehenen Tester beschränken.
- Eigene leere PostgreSQL-Datenbank verwenden. Mit ihrer direkten URL als `DATABASE_URL` lokal `pnpm cms:migrate` ausführen und ein separates Testkonto mit `pnpm cms:bootstrap` anlegen. Das Startpasswort nur für diesen Schritt verwenden. Keine Kopie von Produktivdaten verwenden.
- In Vercel den Pooler als `DATABASE_URL`, ein neues `PAYLOAD_SECRET`, einen getrennten Blob-Store mit `BLOB_READ_WRITE_TOKEN`, `PAYLOAD_DB_PUSH=false` und `NEXT_PUBLIC_POSTHOG_DISABLED=true` setzen. `CMS_SERVER_URL` für automatische Vorschau-URLs weglassen.
- Für eine Vorschau ohne E-Mail-Versand alle SMTP-Variablen weglassen. Bei `VERCEL_ENV=preview` blockiert dann ein eigener Adapter den Versand, ohne den Mailinhalt auszugeben. Ein anderes SMTP-Konto ändert nur den Versandweg. Mit aktivem SMTP geht die Anfrage auch in der Vorschau an `vermietung@makopa.de` und die Bestätigung an die eingegebene Adresse. Für isolierte Tests einen SMTP-Dienst nutzen, der ausgehende Nachrichten abfängt.
- Bei IONOS Mail Basic/Business: `SMTP_HOST=smtp.ionos.de`, `SMTP_PORT=465`, `SMTP_USER` und `SMTP_FROM` identisch auf die vollständige Absenderadresse setzen. `SMTP_PASSWORD` gehört ausschließlich in die geschützte Umgebung. [IONOS-Serverdaten](https://www.ionos.de/hilfe/e-mail/allgemeine-themen/serverinformationen-fuer-imap-pop3-und-smtp/).
- Mit `acct` den Kontext prüfen, über `vercel` eine Vorschau deployen. Anmeldung, Upload, Veröffentlichung, Bestandsänderung und Formular prüfen. Ohne Einträge bleibt der Katalog ausgeblendet. Für den Codex-Test einen eigenen Vorschauzugang verwenden.

## Produktion

Vor dem Deployment PostgreSQL, ein dauerhaftes Backup und Bildspeicher einrichten. Für Vercel ist `BLOB_READ_WRITE_TOKEN` erforderlich; die Konfiguration bricht dort ohne permanenten Bildspeicher ab. Lokal landen Bilder unter `media/`; nur öffentliche Produktbilder hochladen. Erlaubt sind JPEG, PNG und WebP bis 4 MB. Bei einem selbst betriebenen Server den Ordner `media/` persistent sichern oder ebenfalls Blob-Speicher konfigurieren.

Auf Vercel für `DATABASE_URL` die Pooler-Adresse des PostgreSQL-Anbieters verwenden. Für die Migration lokal die direkte Verbindung zur selben Datenbank setzen. Pro Umgebung ein eigenes `PAYLOAD_SECRET` erzeugen und den ersten Administrator einmal per Bootstrap anlegen.

Für Anfragen, Bestätigungen und Passwort-Mails ist in Produktion `SMTP_PASSWORD` erforderlich. Standardwerte sind `smtp.ionos.de`, Port 465 (TLS) und `vermietung@makopa.de` als Benutzer und Absender. In einer Vorschau ohne Passwort validiert das Formular nur die Eingaben. Mit Passwort werden auch aus der Vorschau echte E-Mails versendet. Für abweichende Domains `CMS_SERVER_URL` auf die öffentliche Basis-URL setzen. Zustellung und Reset-Link in der Vorschau testen.
Preview-Deployments dürfen nicht die Produktionsdatenbank oder deren Bildspeicher verwenden.

Schemaänderungen werden in Produktion nicht automatisch gepusht:

```bash
pnpm cms:migrate
pnpm build
```

Migrationen einmal kontrolliert gegen die Zieldatenbank ausführen. `pnpm build` führt keine Migration aus. Für weitere Schemaveränderungen `pnpm payload migrate:create <name>` verwenden; generierte Migrationen müssen bei aktivem `verbatimModuleSyntax` Typen mit `import type` importieren. Die Migration zuerst gegen eine leere Testdatenbank testen.

## Prüfungen

Für einen lokalen Build ohne E-Mail-Versand die oben beschriebene Entwicklungsdatenbank verwenden und `SMTP_HOST`, `SMTP_USER` und `SMTP_PASSWORD` leer lassen. Der Vorschaumodus gilt hier nur für den Build.

```bash
pnpm check
pnpm test
VERCEL_ENV=preview pnpm build
```

Für die Integrationstests eine **separate, leere** PostgreSQL-Datenbank anlegen, deren Name auf `_test` endet. Beispiele für die lokale native Instanz:

```bash
createdb -h 127.0.0.1 -p 55439 -U makopa makopa_rentals_test
DATABASE_URL=postgres://makopa@127.0.0.1:55439/makopa_rentals_test PAYLOAD_DB_PUSH=false pnpm cms:migrate
CMS_TEST_DATABASE_URL=postgres://makopa@127.0.0.1:55439/makopa_rentals_test pnpm test:cms
```

Die Integrationstests prüfen Publizierung, öffentliche Feldsichtbarkeit, Schreibrechte, Rollen, Teilaktualisierungen, Bestandsvalidierung und Änderungshistorie. Testdaten werden bereinigt. Der Testprozess wird nach Abschluss beendet, da Payload/Next zusätzliche Hintergrund-Handles halten können.
