# Redesign-Plan: „Graphit & Teal“

Quelle: `~/Downloads/Makopa.de redesign mockups/Makopa Homepage Redesign.dc.html`.
Das Mockup deckt **nur die Startseite, die Navigation und den Footer** ab. Alle anderen Seiten werden aus denselben Bausteinen abgeleitet.

Branch: `redesign`

---

## 1. Design-Sprache aus dem Mockup

| Aspekt | Aktuell | Neu (Mockup) |
|---|---|---|
| Dunkle Flächen | Navy `#1A3A63` / `#224B7A` mit Verlauf + Glow | Graphit `#23272A`, flach, ohne Verlauf |
| Akzent | `primary` (≈ `#409C94`), `TEAL #0097A7` in Glows | Teal `#409C94`, dunkel `#2E7D76` (Hover/Links), hell `#5CB8AF` (auf dunklem Grund) |
| Helle Flächen | Weiß + Punktraster/Blur-Deko | Weiß im Wechsel mit Off-White `#F4F4F2` |
| Linien | `slate-200` | `#E4E4E2` / `#DCDCDA`, auf dunklem Grund `rgba(255,255,255,.14)` |
| Text | `#1E293B`, `slate-*` | `#23272A`, muted `#5E6265`, auf dunklem Grund `#C9CACB` |
| Schrift | Source Sans 3 | **Archivo** (variabel, `wdth`-Achse für schmale Headlines) + **IBM Plex Mono** für Labels/Nummern |
| Formen | `rounded-lg/xl`, Schatten | **Eckig** (kein Radius), keine Schatten |
| Icons | Lucide-Icons in farbigen Kacheln | Weitgehend ersetzt durch Nummern (`01`–`04`), kleine Teal-Quadrate als Bullets, `→` |
| Zentrierung | Hero und Section-Header zentriert | Linksbündig, zweispaltige Section-Header (Headline links, Intro rechts) |
| Bilder | keine | Fotos in Hero, Leistungskarten, Über uns, Kontakt |

Wiederkehrende Muster:
- **Eyebrow**: 32–48 px Teal-Strich + Mono-Label in Versalien mit weitem Tracking.
- **Headline**: `font-weight 800`, `font-stretch ~88–90%`, enge Zeilenhöhe, `letter-spacing -0.015em`, `text-wrap: balance`.
- **Buttons**: Primär gefüllt Teal, Sekundär 1 px Outline, `padding 16px 26px`, Pfeil `→`.
- **Nummerierte Karten**: Bild oben (4:3), Nummer-Badge in Graphit, 3 px Teal-Unterkante + `translateY(-4px)` bei Hover.
- **Nummerierte Link-Liste** (auf dunklem Grund): Zeilen mit Trennlinien, Mono-Nummer, Pfeil rechts.
- **Kennzahlen**: große Teal-Zahlen in schmaler Schrift, Spalten mit linker Trennlinie.
- **Kontakt-Band**: weiße Box auf Off-White, zweispaltig Text | Bild.

---

## 2. Entscheidungen

1. **Fotos**: Baustellenfotos liegen unter `public/images/`, die Zuordnung steht in Abschnitt 2a. **Personenfotos** (Team, Geschäftsführung, Ansprechpartner) kommen später. Bis dahin gibt es gestaltete Platzhalter: `SiteImage` mit Fallback, eine Graphit-Fläche mit Mono-Label und Teal-Strich. So lassen sich die Fotos später ohne Layoutänderung einsetzen.
2. **Hero-Variante**: **Bild hinter Text** (Mockup-Variante `fullbleed`). Das Foto füllt die ganze Fläche, darüber liegt ein Graphit-Verlauf von links (`rgba(35,39,42,.94)` → `.2`), damit der Text lesbar bleibt.
3. **Kontrast**: Gefüllte Buttons in **`#2E7D76`** (4,9 : 1 mit Weiß, WCAG AA), Hover `#409C94`. Teal `#409C94` bleibt für Linien, Flächen ohne Text, Zahlen in großer Schrift und Akzente. Auf Graphit wird Text-Teal `#5CB8AF` verwendet.
4. **Topbar**: Die Kontaktleiste scrollt weg, nur der weiße Header bleibt `sticky`. Das `pt-[104px]` im Layout entfällt.
5. **Projekte**: bleibt vorerst „bald verfügbar“ (`noindex`, nicht in der Sitemap), bekommt aber das neue Design.
6. **Animationen**: `motion`-Einblendungen reduziert auf dezentes Fade-in, Hover-Effekte per CSS.

---

## 2a. Bildzuordnung

Quelle: `~/Downloads/HiDrive-Fotos` (24 Fotos). Alle Fotos sind auf max. 2000 px verkleinert und ohne EXIF-/GPS-Daten gespeichert (zwei Originale enthielten Koordinaten von Kundengrundstücken). Kamera-Wasserzeichen und Zeitstempel sind weggeschnitten. `next/image` liefert sie dann als AVIF/WebP aus.

**Startseite**

| Slot im Mockup | Datei | Motiv |
|---|---|---|
| Hero (`hero-bg`/`hero-main`) | `abbruch-bagger-hero.jpg` | Volvo-Abbruchbagger, blauer Himmel, stärkstes Motiv |
| Leistung 01 Baustellenmanagement | `baustelle-geruest.jpg` | Großbaustelle mit Gerüst |
| Leistung 02 Erdarbeiten & Außenanlagen | `pflaster-einfahrt-naturstein.jpg` | Fertige Natursteineinfahrt mit Bepflanzung |
| Leistung 03 Abbruch & Speziallösungen | `rueckbau-maschinen.jpg` | Bagger + Radlader beim Rückbau, Mitarbeiter im Bild |
| Leistung 04 Services & Vermietung | `vermessung-planmatic.jpg` | Planiergerät mit Laser-Vermessung |
| Über uns – großes Bild | **Platzhalter** „Teamfoto folgt“ | Teamfoto kommt später |
| Über uns – Detail Pflaster | `pflaster-detail.jpg` | Kopfsteinpflaster im Bogenverband |
| Kontakt-Band | **Platzhalter** „Ansprechpartner“ | Personenfoto kommt später |

**Baustellenmanagement**: Hero `baustelle-geruest.jpg` · Organisation `baustellenorganisation.jpg` · Arbeitsschutz `bodenschutz.jpg` (Schutzplatten) · Projektspezifische Konzepte / Staubschutz `staubschutzwand.jpg`

**Erdarbeiten & Außenanlagen**: Hero `baugrube-bagger.jpg` · Erdarbeiten/Baugruben `erdarbeiten-graben.jpg`, `aussenanlage-absteckung.jpg`, `rodung-bagger.jpg` · Entwässerung `entwaesserung.jpg` · Pflaster & Wege `pflaster-einfahrt.jpg`, `pflaster-panorama.jpg` (breites Bannerbild), `rasengitter.jpg`, `kiesflaeche.jpg` · Treppen/Wegebau `treppe-blockstufen.jpg`, `treppe-weg.jpg` · Terrassen & Pflanzarbeiten `terrasse-bepflanzung.jpg`, `garten-fertigstellung.jpg`

**Speziallösungen / Abbruch**: Hero `abbruch-bagger-hero.jpg` · Rückbau `rueckbau-maschinen.jpg` · Speziallösungen `staubschutzwand.jpg`

**Vermietung / Baustellenservices**: Hero `vermessung-planmatic.jpg` · Genehmigungen / Verkehrssicherung `verkehrssicherung-absperrung.jpg` · BE/Geräte `maschinenpark.jpg`

**Projekte**: bleibt „bald verfügbar“. Als Hero-Hintergrund dient `pflaster-panorama.jpg`. Später können die fertigen Außenanlagen (`pflaster-panorama`, `pflaster-einfahrt`, `pflaster-einfahrt-naturstein`, `garten-fertigstellung`, `terrasse-bepflanzung`, `treppe-blockstufen`, `rasengitter`) den Grundstock einer Galerie bilden.

**Platzhalter (Personenfotos folgen)**: Über uns – Teamfoto, Kontakt-Band – Ansprechpartner, Team-Seite – Geschäftsführung (2×) und Teamfoto. Bis dahin steht dort der `SiteImage`-Platzhalter. Rechtstexte bleiben ohne Bild. Hero-Fotos: Kontakt `garten-fertigstellung.jpg`, Team `maschinenpark.jpg`.

**Qualitätshinweise**: Viele Fotos sind Handyaufnahmen bei bedecktem Himmel. Für Hero und Leistungskarten sind sie gut genug. Für Vollbild-Flächen eignen sich am besten `abbruch-bagger-hero`, `vermessung-planmatic`, `rueckbau-maschinen` und `pflaster-panorama`.

---

## 3. Umsetzung in Phasen

### Phase 0 – Fundament (Tokens, Fonts, Bausteine)
- `src/styles/globals.css`
  - `:root`-Variablen auf die neue Palette umstellen (`--background` `#F4F4F2`/Weiß, `--foreground` `#23272A`, `--primary` `#409C94`, `--muted-foreground` `#5E6265`, `--border` `#E4E4E2`, …).
  - Neue Tokens in `@theme`: `--color-graphite` (`#23272A`), `--color-graphite-soft` (`#3A3E41`), `--color-teal-dark` (`#2E7D76`), `--color-teal-light` (`#5CB8AF`), `--color-paper` (`#F4F4F2`), `--color-line` (`#E4E4E2`).
  - `--radius: 0`, damit shadcn-Komponenten (Accordion, Tabs, Popover, NavigationMenu) automatisch eckig werden.
  - `--font-sans` → Archivo, `--font-mono` → IBM Plex Mono.
  - Den ungenutzten `.dark`-Block entfernen.
- `src/app/layout.tsx`: `Source_Sans_3` durch `Archivo` (mit `axes: ["wdth"]`) und `IBM_Plex_Mono` aus `next/font/google` ersetzen, beide als CSS-Variablen setzen.
- `src/components/layout-shell.tsx`: Inline-`fontFamily`/`color` entfernen (kommt dann aus dem Theme), Offset an neuen Header anpassen.
- Neue gemeinsame Komponenten unter `src/components/site/`:
  - `Container`: `max-w-[1320px] px-8`
  - `Eyebrow`: Strich + Mono-Label, Varianten `light`/`dark`
  - `SectionHeader`: zweispaltig Headline + Intro
  - `ButtonLink`: Varianten `primary`, `outline`, `outline-dark`, `ghost-dark`; ersetzt die vielen Inline-Klassenketten (bestehendes `ui/button.tsx` per CVA anpassen oder erweitern)
  - `PageHero`: Graphit-Hero, optional mit Hintergrundfoto und Verlauf (Eyebrow, Headline, Untertitel, optional CTAs)
  - `NumberedCard`: Leistungskarte mit Bild-Slot, Nummer-Badge, Bullets, „Mehr erfahren →“
  - `NumberedLinkList`: nummerierte Link-Zeilen für dunkle Sektionen
  - `StatsRow`: Kennzahlen-Leiste
  - `ContactBand`: CTA-Box „Lassen Sie uns über Ihr Projekt sprechen“ (wird auf fast jeder Seite wiederverwendet)
  - `SiteImage`: `next/image`-Wrapper; ohne `src` wird ein Platzhalter gezeigt (Graphit, Mono-Label wie „Teamfoto folgt“)
- Alle `NAVY`/`NAVY_LIGHT`/`TEAL`-Konstanten in den Seiten werden dadurch überflüssig und entfallen.

### Phase 1 – Globaler Rahmen
- **`navigation.tsx`**
  - Topbar Graphit `#23272A`, Teal-Quadrat vor der Telefonnummer, Adresse rechts.
  - Topbar scrollt weg, Header `sticky`, weiß, 84 px hoch, Logo 44 px, `border-bottom #E4E4E2`.
  - Aktiver Link mit 2 px Teal-Unterstrich (`usePathname`), „Leistungen ▾“-Dropdown eckig ohne Schatten, Broschüren-Download bleibt drin.
  - „Kontakt“ als gefüllter Teal-Button.
  - Mobile Menü im selben Stil (volle Breite, Trennlinien, Kontakt-Button unten).
- **`footer.tsx`**: Graphit, Logo in weißer Box, Spaltenüberschriften als Teal-Mono-Labels, Öffnungszeiten als Zeilen mit rechtsbündigen Zeiten, Bottom-Bar mit Trennlinie. Links `Über uns` → `/team`, `Kontakt`, `Impressum`, `Datenschutz`, `AGB`, Datenschutz-Einstellungen-Button bleiben erhalten.
- **`privacy/consent-controls.tsx`**: Navy-Hexwerte → Graphit/Teal-Tokens, `rounded-*` entfernen, Schatten reduzieren.
- **`logo.tsx`**: bleibt, ggf. Varianten-Prop für Footer-Box.

### Phase 2 – Startseite (`home-page-content.tsx`) — 1:1 nach Mockup
1. Hero: Foto `abbruch-bagger-hero.jpg` vollflächig mit Graphit-Verlauf, Text linksbündig darüber, Eyebrow „Makopa Bau GmbH · Leverkusen“, Headline „Bauen mit **Zukunft**.“, gestapeltes **Ma**rktorientiert / **Ko**mpetent / **Pa**rtnerschaftlich, Intro, zwei Buttons.
2. Leistungen: `SectionHeader` + 4 × `NumberedCard` (01–04) auf Off-White-Karten.
3. Über uns (Graphit): links Bildraster (Teamfoto groß, Detailfoto + Teal-Kachel „Bauen mit Zukunft.“), rechts Eyebrow, Lead-Text, `NumberedLinkList`, zwei Absätze, Zitat, Outline-Button „Unser Team kennenlernen →“.
4. Kennzahlen: `StatsRow`.
5. Kontakt: `ContactBand`.
- Analytics-Events (`contact_cta_clicked`, `service_area_selected`, `phone_contact_initiated`) bleiben erhalten.

### Phase 3 – Leistungsseiten (4 Seiten, gleiche Struktur)
`/baustellenmanagement`, `/erdarbeiten-aussenanlagen`, `/spezialloesungen-abbruch`, `/vermietung` haben heute alle denselben Aufbau (Hero → Leistungen → dunkle Vorteile-Sektion → CTA). Deshalb:
- Gemeinsames `ServicePageLayout` (oder Bausteine) bauen, Inhalte bleiben als Daten-Arrays in den Seiten.
- **Hero**: `PageHero` mit Hintergrundfoto und Verlauf, Eyebrow „Leistung 0X“, Headline, Untertitel, CTAs.
- **Leistungen**: nummerierte Liste/Karten (01, 02, …) statt Icon-Kacheln; Features als Teal-Quadrat-Bullets. Layout zweispaltig oder als Zeilen mit Nummer links / Text rechts.
- **Vorteile** (Graphit): drei Spalten mit großer Mono-Nummer und Trennlinien, analog Kennzahlen-Stil.
- Sonderblock auf `/spezialloesungen-abbruch` (zusätzliche `bg-slate-50`-Sektion) → Off-White-Sektion im gleichen Raster.
- **Abschluss**: `ContactBand`.
- Querverweis-Leiste „Weitere Leistungen“ (die anderen drei `NumberedCard`s, klein) ist optional und bietet sich an.

### Phase 4 – Team, Kontakt, Projekte
- **`/team`**: `PageHero` → Geschäftsführung (zwei große Karten mit `SiteImage`-Platzhalter, Name, Rolle in Mono) → Teams (Verwaltung/Baustelle) als Listen mit Trennlinien statt Icon-Karten → Werte (Teamwork/Qualität/Innovation) nummeriert auf Graphit → `ContactBand`.
- **`/kontakt`**: `PageHero` → zweispaltig: Kontaktdaten (Telefon, E-Mail, Adresse als große Zeilen) | Öffnungszeiten (Verwaltung/Baustelle wie im Footer) → Karte (`ConsentedMap`) auf Off-White, eckiger Rahmen. Analytics-Events bleiben.
- **`/projekte`** (bleibt noindex und „bald verfügbar“): `PageHero` mit `pflaster-panorama.jpg`, darunter eine schlichte Hinweis-Box im `ContactBand`-Stil.

### Phase 5 – Rechtstexte
`/impressum`, `/datenschutz`, `/agb`:
- Kompakter `PageHero` (kleinere Höhe, ohne CTAs).
- Einheitliche Prose-Styles (eine `.legal-prose`-Klasse bzw. Komponente): `max-w-3xl`, H2 mit Mono-Nummer, Links in `#2E7D76` mit Unterstrich. Datenschutz und AGB haben aktuell eigene Stile ohne Hero und werden angeglichen.

### Phase 6 – Metadaten & Randbereiche
- `src/app/opengraph-image.tsx`: Navy-Verlauf → Graphit mit Teal-Akzentstrich und Archivo-Headline.
- `src/app/manifest.ts` `theme_color` und `src/lib/seo.ts` `themeColor`: `#1A3A63` → `#23272A`.
- `src/app/global-error.tsx`: an neuen Stil anpassen.
- Ggf. `not-found.tsx` neu im selben Stil anlegen.

### Phase 7 – QA
- `pnpm check`, `pnpm test`, `pnpm build`.
- Sichtprüfung aller Seiten bei 375 / 768 / 1024 / 1440 px (Header-Umbruch, Hero-Grid, Kartenraster, Footer).
- Tastatur-Navigation & Fokus-Styles (Teal-Outline, eckig), Skip-Link, Dropdown.
- Kontrastprüfung aller Text/Hintergrund-Kombinationen (Buttons `#2E7D76`, Text auf Hero-Foto über dem Verlauf).
- Analytics-Events stichprobenartig in PostHog prüfen.
- `grep -rE "1A3A63|224B7A|0097A7|247C78|rounded-(lg|xl|2xl)|slate-"` als Abschlusscheck, dass keine Altlasten übrig sind.

---

## 4. Reihenfolge & Commits

Ein Commit pro Phase (0 → 7) auf `redesign`. Nach Phase 2 lohnt sich ein Vercel-Preview-Deploy zur Abstimmung mit dem Kunden, bevor die Unterseiten folgen.

| Phase | Dateien (Kern) | Aufwand |
|---|---|---|
| 0 Fundament | `globals.css`, `layout.tsx`, `layout-shell.tsx`, `components/site/*` | mittel |
| 1 Rahmen | `navigation.tsx`, `footer.tsx`, `consent-controls.tsx` | mittel |
| 2 Startseite | `home-page-content.tsx` | mittel |
| 3 Leistungsseiten | 4 × `page.tsx` + gemeinsames Layout | hoch |
| 4 Team/Kontakt/Projekte | 3 × `page.tsx` | mittel |
| 5 Rechtstexte | 3 × `page.tsx` | gering |
| 6 Metadaten | `opengraph-image.tsx`, `manifest.ts`, `seo.ts`, `global-error.tsx` | gering |
| 7 QA | — | mittel |

---

## 5. Umsetzungsstand

Alle Phasen 0–7 sind auf dem Branch `redesign` umgesetzt (ein Commit pro Phase).

Abweichungen vom Plan:
- **Button-Teal**: `#2B756E` statt `#2E7D76`. `#2E7D76` erreicht auf Off-White `#F4F4F2` nur 4,4 : 1, `#2B756E` schafft 4,9 : 1 (Weiß 5,4 : 1). Hover wird dunkler (`#22605A`) statt heller, damit auch der Hover-Zustand AA erfüllt.
- **Teal-Kachel „Bauen mit Zukunft.“** auf der Startseite ebenfalls in `#2B756E` statt `#409C94` (Mono-Label sonst unter 4,5 : 1).
- **Leistungsseiten**: zusätzliche Sektionen „Aus der Praxis“ (Fotogalerie) und „Weitere Leistungsbereiche“ (Querverweise).
- **Datenschutzerklärung**: Abschnitt 7 nennt jetzt die Schriften „Archivo“ und „IBM Plex Mono“ statt „Source Sans 3“.
- `motion` wird nicht mehr verwendet und ist aus den Abhängigkeiten entfernt.
- Neue 404-Seite im selben Stil.

QA-Ergebnis: `pnpm check`, `pnpm test` (10/10) und `pnpm build` erfolgreich. Alle 11 Seiten + 404 bei 375 / 768 / 1440 px ohne horizontales Überlaufen und ohne Konsolenfehler. Automatischer Kontrastcheck ohne Befund (Text über Fotos ausgenommen, dort sorgt der Verlauf für Lesbarkeit). Mobiles Menü, Tastaturreihenfolge und Leistungen-Dropdown per Tastatur geprüft.
