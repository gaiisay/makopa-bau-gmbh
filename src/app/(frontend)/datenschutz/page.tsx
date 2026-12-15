import type { Metadata } from "next";
import { PrivacySettingsButton } from "@/components/privacy/consent-controls";
import { Container } from "@/components/site/container";
import { PageHero } from "@/components/site/page-hero";
import { createMetadata, pageSeo } from "@/lib/seo";

export const metadata: Metadata = createMetadata(pageSeo.datenschutz);

export default function DatenschutzPage() {
  return (
    <main>
      <PageHero
        size="compact"
        eyebrow="Stand: 14. Dezember 2026"
        title="Datenschutzerklärung"
      />
      <Container className="py-16 md:py-24">
        <article className="legal-prose">
          <p>
            Hier erfahren Sie, welche personenbezogenen Daten beim Besuch
            unserer Website verarbeitet werden, wofür wir diese benötigen und
            welche Rechte Sie haben. Die Website ist auch ohne Einwilligung in
            Web-Analytics, Session-Replays oder Google Maps nutzbar.
          </p>
          <div className="border-teal bg-paper my-10 border-l-[3px] p-6">
            <p className="mb-4">
              Ihre Einwilligung können Sie jederzeit mit Wirkung für die Zukunft
              ändern oder widerrufen. Wählen Sie dazu „Alle ablehnen“ oder
              deaktivieren Sie einzelne Dienste und speichern Sie Ihre Auswahl.
            </p>
            <PrivacySettingsButton className="border-line-strong text-graphite hover:border-teal-dark border bg-white px-5 py-3 text-sm font-semibold transition-colors" />
          </div>
          <div className="space-y-10">
            <section aria-labelledby="verantwortlicher">
              <h2 id="verantwortlicher">1. Verantwortlicher und Kontakt</h2>
              <address className="leading-relaxed not-italic">
                Makopa Bau GmbH
                <br />
                Ringstraße 66
                <br />
                51371 Leverkusen, Deutschland
                <br />
                E-Mail: <a href="mailto:kontakt@makopa.de">kontakt@makopa.de</a>
                <br />
                Telefon: <a href="tel:+4922389356034">+49 (0) 2238 9356034</a>
              </address>
              <p className="mt-3">
                Bei Fragen zum Datenschutz oder zur Ausübung Ihrer Rechte wenden
                Sie sich bitte an diese Kontaktdaten.
              </p>
            </section>
            <section aria-labelledby="hosting" className="space-y-3">
              <h2 id="hosting">2. Bereitstellung der Website und Hosting</h2>
              <p>
                Wir hosten diese Website bei Vercel Inc., 440 N Barranca Avenue
                #4133, Covina, CA 91723, USA. Beim Abruf verarbeitet Vercel
                insbesondere die IP-Adresse, Zeitpunkt und Ziel der Anfrage,
                Browser- und Geräteinformationen, die verweisende Seite sowie
                technische Verbindungs- und Statusdaten. Dies ist erforderlich,
                um Inhalte auszuliefern, Fehler zu erkennen und Angriffe
                abzuwehren.
              </p>
              <p>
                Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser
                berechtigtes Interesse liegt im sicheren und zuverlässigen
                Betrieb unseres Internetangebots. Wir verwenden Vercel Pro ohne
                Observability Plus. Die in diesem Tarif verfügbaren Runtime-Logs
                werden nach Vercels Vorgaben einen Tag vorgehalten. Davon zu
                unterscheiden sind Daten, die Vercel für eigene Sicherheits-,
                Abrechnungs- oder gesetzliche Zwecke nach seinen
                Datenschutzhinweisen verarbeitet; für diese ist die
                Runtime-Log-Frist keine allgemeine Löschzusage.
              </p>
              <p>
                Vercel setzt ein weltweit verteiltes Auslieferungsnetz ein; eine
                Verarbeitung in den USA ist möglich. Informationen zur
                Auftragsverarbeitung und zu den Garantien für internationale
                Übermittlungen, insbesondere Standardvertragsklauseln und dem
                EU-US Data Privacy Framework, finden Sie im{" "}
                <a href="https://vercel.com/legal/dpa" rel="noreferrer">
                  Vercel Data Processing Addendum
                </a>{" "}
                und in den{" "}
                <a
                  href="https://vercel.com/legal/privacy-notice"
                  rel="noreferrer"
                >
                  Datenschutzhinweisen von Vercel
                </a>
                .
              </p>
              <h3>Mietkatalog und Produktbilder</h3>
              <p>
                Für den Mietkatalog ruft unser Server die veröffentlichten
                Angebote aus einer PostgreSQL-Datenbank bei Neon in der Region Frankfurt am Main ab. Die Produktbilder
                stellen wir über Vercel Blob bereit. Beim Abruf der Bilder
                verarbeitet Vercel die oben genannten Verbindungsdaten. Für die
                Suche und die Filter im Katalog ist kein Kundenkonto erforderlich.
                Ihr Browser filtert die geladenen Angebote direkt auf Ihrem Gerät.
                Wir speichern Ihre Suchbegriffe nicht in der Mietdatenbank.
              </p>
              <h3>Verwaltung der Mietangebote</h3>
              <p>
                Für berechtigte Mitarbeitende nutzen wir Payload CMS. Unser
                Datenbankdienstleister speichert dafür Kontodaten wie
                E-Mail-Adresse, Rolle, Passwortprüfwert und Sitzungsdaten sowie
                die Zuordnung von Änderungen zum bearbeitenden Konto.
                Diese Daten dienen der Zugangskontrolle und der
                Nachvollziehbarkeit von Änderungen (Art. 6 Abs. 1 lit. f DSGVO).
                Für die Anmeldung wird ein technisch erforderliches
                Sitzungscookie gesetzt (§ 25 Abs. 2 Nr. 2 TDDDG). Im
                Verwaltungsbereich sind Web-Analytics und Session-Replays
                deaktiviert.
              </p>
              <p>
                Wir benötigen die Kontodaten für die Dauer der
                Zugangsberechtigung. Die Änderungshistorie umfasst bis zu
                30 Versionen je Angebot. Bei der Pflege über Codex (OpenAI)
                werden die dort eingegebenen Anweisungen und die abgerufenen
                Artikel- und Bestandsdaten verarbeitet. Die Schnittstelle hat
                keinen Zugriff auf das Postfach für Mietanfragen. Der Besuch
                des Katalogs löst keine Anfrage an Codex aus.
              </p>
            </section>
            <section aria-labelledby="kontakt" className="space-y-3">
              <h2 id="kontakt">3. Kontakt und Mietanfragen</h2>
              <p>
                Wenn Sie uns kontaktieren, verarbeiten wir Ihre mitgeteilten
                Kontaktdaten, den Inhalt Ihrer Anfrage und gegebenenfalls
                weitere Angaben zu Ihrem Bauvorhaben. Die Verarbeitung dient der
                Bearbeitung und Beantwortung Ihrer Anfrage. E-Mail-Links öffnen Ihr E-Mail-Programm.
              </p>
              <h3>Mietanfragen</h3>
              <p>
                Das Anfrageformular übermittelt uns das gewählte Gerät oder
                Ihren Mietbedarf, Zeitraum, Menge, Abholung oder Lieferung,
                gegebenenfalls den Lieferort, Ihren Namen, Ihre E-Mail-Adresse,
                Telefonnummer und Ihre Nachricht. Wir benötigen diese Angaben,
                um die Verfügbarkeit zu prüfen und Ihnen ein Angebot zu machen.
                Wir senden die Anfrage über die IONOS SE an{" "}
                <a href="mailto:vermietung@makopa.de">vermietung@makopa.de</a>{" "}
                und eine Eingangsbestätigung an Ihre E-Mail-Adresse. Eine
                Reservierung erfolgt dadurch nicht. Für die Aufbewahrung der
                E-Mails gelten die unten genannten Kriterien. Weitere Informationen
                finden Sie in den{" "}
                <a href="https://www.ionos.de/terms-gtc/datenschutzerklaerung/" rel="noreferrer">
                  Datenschutzhinweisen von IONOS
                </a>.
              </p>
              <p>
                Die Formularinhalte werden nicht als Mietanfrage in der
                Datenbank gespeichert. Zum Schutz vor automatisiertem
                Massenversand verarbeiten wir auf Grundlage von Art. 6 Abs. 1
                lit. f DSGVO pseudonymisierte Kennungen aus IP- und
                E-Mail-Adresse sowie Anfragezähler. Die Zähler gelten für
                15 Minuten. Abgelaufene Einträge löschen wir beim nächsten
                Versandversuch. Das Formular ist von Sitzungsaufzeichnungen
                ausgeschlossen.
              </p>
              <p>
                Wenn berechtigte Personen ihr Passwort für die Verwaltung
                zurücksetzen lassen, verarbeitet der dafür eingesetzte
                E-Mail-Dienst die Empfängeradresse, den Rücksetzlink und die
                für den Versand erforderlichen Verbindungsdaten. Dies dient der
                Wiederherstellung des Kontozugangs (Art. 6 Abs. 1 lit. f DSGVO).
              </p>
              <h3>Rechtsgrundlagen und Speicherdauer für Anfragen</h3>
              <p>
                Bei Anfragen zu einem Vertrag oder vorvertraglichen Maßnahmen
                gilt Art. 6 Abs. 1 lit. b DSGVO. Sonstige Anfragen bearbeiten
                wir auf Grundlage unseres berechtigten Interesses an der
                Kommunikation mit Ihnen nach Art. 6 Abs. 1 lit. f DSGVO. Wir
                löschen die Daten, wenn Ihre Anfrage abschließend bearbeitet ist
                und keine Aufbewahrung für die Vertragsabwicklung, gesetzliche
                Pflichten oder die Geltendmachung beziehungsweise Abwehr von
                Ansprüchen mehr erforderlich ist. Gesetzlich aufzubewahrende
                Geschäftsunterlagen bleiben für die jeweils einschlägige Frist
                gespeichert.
              </p>
            </section>
            <section aria-labelledby="einwilligung" className="space-y-3">
              <h2 id="einwilligung">
                4. Einwilligungen und Speicherung auf Ihrem Gerät
              </h2>
              <p>
                Web-Analytics, Session-Replays und Google Maps sind
                standardmäßig ausgeschaltet und können getrennt freigegeben
                werden. Erst nach Ihrer Auswahl werden die jeweiligen Dienste
                geladen. Die Einwilligung ist freiwillig. Ablehnen und
                Widerrufen beeinträchtigen die übrigen Inhalte und
                Kontaktmöglichkeiten nicht.
              </p>
              <p>
                Ihre Auswahl, die Version der Einwilligung und der Zeitpunkt
                werden unter „makopa-privacy-v1“ im lokalen Speicher Ihres
                Browsers gespeichert. Die Auswahl gilt für 180 Tage; danach
                fragen wir erneut. Sie wird nur in diesem Browser gespeichert.
                Wenn Sie den Browserspeicher löschen oder einen anderen Browser
                verwenden, ist eine neue Auswahl erforderlich.
              </p>
              <p>
                Diese Speicherung ist erforderlich, um Ihre angeforderte
                Datenschutzauswahl umzusetzen (§ 25 Abs. 2 Nr. 2 TDDDG). Die
                Verarbeitung der Auswahl beruht auf Art. 6 Abs. 1 lit. c DSGVO
                in Verbindung mit unseren Pflichten zum Nachweis und zur
                Beachtung von Einwilligungen. Für optionale Speicherung
                beziehungsweise Zugriffe auf Ihr Gerät gilt § 25 Abs. 1 TDDDG;
                die anschließende Verarbeitung personenbezogener Daten erfolgt
                auf Grundlage von Art. 6 Abs. 1 lit. a DSGVO.
              </p>
              <p>
                Ein Widerruf beendet die zukünftige Erfassung. Die
                Rechtmäßigkeit der Verarbeitung bis zum Widerruf bleibt
                unberührt. Bereits übermittelte Daten werden durch die Änderung
                im Browser nicht automatisch vom Server gelöscht. Ein
                Löschbegehren können Sie an uns richten.
              </p>
            </section>
            <section aria-labelledby="posthog" className="space-y-4">
              <h2 id="posthog">
                5. PostHog: Web-Analytics und Session-Replays
              </h2>
              <p>
                Anbieter ist PostHog Inc., 2261 Market Street #4008, San
                Francisco, CA 94114, USA. Wir verwenden PostHog Cloud EU mit
                Datenhosting in Frankfurt am Main. Zweck ist, die Nutzung und
                Bedienbarkeit unserer Website zu verstehen und Fehler zu
                erkennen. Beide Funktionen werden nur mit Ihrer jeweiligen
                Einwilligung aktiviert.
              </p>
              <div>
                <h3>Web-Analytics</h3>
                <p>
                  Mit Ihrer Einwilligung erfassen wir besuchte Seiten und
                  Seitenwechsel, Besuchszeitpunkte und -dauer, Herkunftsseiten
                  und Kampagneninformationen, Browser, Betriebssystem, Gerätetyp
                  und Bildschirmgröße sowie Interaktionen, etwa Klicks auf
                  Kontaktmöglichkeiten, Leistungen oder den Broschüren-Download.
                  Technische Fehler auf der Fehlerseite können ebenfalls
                  übermittelt werden. Eine zufällige Browser- und
                  Sitzungskennung ordnet zusammengehörige Ereignisse zu. Wir
                  führen keine Zusammenführung mit Namen oder Kundenkonten durch
                  und legen keine identifizierten Personenprofile an.
                </p>
              </div>
              <div>
                <h3>Session-Replays</h3>
                <p>
                  Mit Ihrer gesonderten Einwilligung erfassen wir den Aufbau und
                  Veränderungen der angezeigten Seite, Mausbewegungen, Klicks
                  und Scrollverhalten. Daraus lässt sich der Besuch nachträglich
                  wiedergeben. Es handelt sich um eine Rekonstruktion der
                  Website, nicht um eine Aufnahme Ihres gesamten Bildschirms,
                  Ihrer Kamera oder Ihres Mikrofons. Öffentliche Seitentexte
                  sind in der Wiedergabe sichtbar. Eingabefelder, bearbeitbare
                  Textbereiche und als sensibel markierte Inhalte werden vor der
                  Übertragung maskiert. Eingebettete Karten und die
                  Einwilligungsoberfläche werden ausgeschlossen. Konsolenlogs
                  sowie Inhalte und Header von Netzwerkanfragen werden nicht
                  aufgezeichnet.
                </p>
              </div>
              <p>
                Nach Einwilligung speichert PostHog ein eigenes Cookie mit einer
                pseudonymen Kennung (Name beginnend mit „ph_“, Laufzeit bis zu
                180 Tage) und technische Sitzungsdaten im Sitzungsspeicher Ihres
                Browsers. Der Sitzungsspeicher endet mit dem Schließen des Tabs.
                Bei Widerruf werden die zu dieser Integration gehörenden
                Browserdaten entfernt. Die SDK-Erfassung der IP-Adresse ist
                abgeschaltet; beim Verbindungsaufbau ist Ihre IP-Adresse für
                PostHog dennoch technisch sichtbar.
              </p>
              <div>
                <h3>Speicherdauer und internationale Verarbeitung</h3>
                <p>
                  Wir verwenden den kostenlosen PostHog-Tarif. Für
                  Session-Replays ist eine Aufbewahrungsfrist von 30 Tagen
                  eingestellt. Für Events sind tariflich zwölf Monate
                  vorgesehen. Diese automatische Aufbewahrungsbegrenzung ist für
                  unser Projekt derzeit jedoch nicht aktiv. Events können
                  deshalb über zwölf Monate hinaus gespeichert bleiben, sofern
                  sie nicht gesondert gelöscht werden. Gezielte Löschungen
                  können über die Löschfunktionen des Dienstes veranlasst
                  werden. Die 180 Tage unserer Browser-Einwilligung sind von
                  diesen serverseitigen Fristen zu unterscheiden.
                </p>
              </div>
              <p>
                Trotz EU-Hosting können Zugriffe durch den US-Anbieter und
                dessen Unterauftragsverarbeiter außerhalb des Europäischen
                Wirtschaftsraums nicht vollständig ausgeschlossen werden.
                PostHog beschreibt hierfür unter anderem das EU-US Data Privacy
                Framework und Standardvertragsklauseln. Einzelheiten zu
                Empfängern und Garantien finden Sie in der{" "}
                <a href="https://posthog.com/privacy" rel="noreferrer">
                  Datenschutzerklärung
                </a>
                , den{" "}
                <a href="https://posthog.com/dpa" rel="noreferrer">
                  Bedingungen zur Auftragsverarbeitung
                </a>{" "}
                und der{" "}
                <a href="https://posthog.com/subprocessors" rel="noreferrer">
                  Liste der Unterauftragsverarbeiter
                </a>{" "}
                von PostHog.
              </p>
            </section>
            <section aria-labelledby="karten" className="space-y-3">
              <h2 id="karten">6. Google Maps und externe Links</h2>
              <p>
                Die Karte unseres Betriebshofs wird nur nach Ihrer Einwilligung
                in „Google Maps“ eingebunden. Anbieter für Nutzer im
                Europäischen Wirtschaftsraum ist Google Ireland Limited, Gordon
                House, Barrow Street, Dublin 4, Irland. Beim Laden erhält Google
                unter anderem IP-Adresse, Browser- und Geräteinformationen sowie
                Informationen über den Kartenaufruf. Google kann Cookies und
                ähnliche Technologien verwenden und Daten mit einem angemeldeten
                Google-Konto verknüpfen. Dabei ist auch eine Übermittlung an
                Google LLC in den USA möglich.
              </p>
              <p>
                Die Einbindung dient der Darstellung unseres Standorts.
                Rechtsgrundlagen sind Art. 6 Abs. 1 lit. a DSGVO und, soweit auf
                dem Endgerät gespeichert oder ausgelesen wird, § 25 Abs. 1
                TDDDG. Ohne Einwilligung bleibt die Adresse als Text sichtbar.
                Nach Widerruf wird die eingebettete Karte entfernt. Auf von
                Google bereits gespeicherte Daten und deren Löschung hat diese
                lokale Einstellung keinen unmittelbaren Einfluss.
              </p>
              <p>
                Die weitere Verarbeitung und Speicherdauer durch Google richten
                sich nach der{" "}
                <a
                  href="https://policies.google.com/privacy?hl=de"
                  rel="noreferrer"
                >
                  Google-Datenschutzerklärung
                </a>{" "}
                und Ihren Google-Einstellungen. Hinweise zu Garantien für
                Übermittlungen in Drittländer finden Sie in Googles{" "}
                <a
                  href="https://policies.google.com/privacy/frameworks?hl=de"
                  rel="noreferrer"
                >
                  Rahmenbedingungen für Datenübermittlungen
                </a>
                . Wenn Sie einen externen Link wie „Route planen“ anklicken,
                verlassen Sie unsere Website; ab dann gelten die
                Datenschutzbedingungen des jeweiligen Anbieters.
              </p>
            </section>
            <section aria-labelledby="schriften" className="space-y-3">
              <h2 id="schriften">7. Schriftarten und sichere Übertragung</h2>
              <p>
                Die verwendeten Schriftarten „Archivo“ und „IBM Plex Mono“
                werden zusammen mit der Website über unser Hosting
                ausgeliefert. Ihr Browser ruft dafür
                keine Google-Fonts-Server auf. Die öffentliche Website nutzt
                HTTPS, um die Übertragung zwischen Ihrem Browser und dem Server
                zu verschlüsseln.
              </p>
            </section>
            <section aria-labelledby="rechte" className="space-y-3">
              <h2 id="rechte">8. Ihre Rechte</h2>
              <p>
                Unter den gesetzlichen Voraussetzungen haben Sie Anspruch auf
                Auskunft über Ihre personenbezogenen Daten (Art. 15 DSGVO),
                Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der
                Verarbeitung (Art. 18) und Datenübertragbarkeit (Art. 20).
                Einwilligungen können Sie jederzeit mit Wirkung für die Zukunft
                widerrufen (Art. 7 Abs. 3).
              </p>
              <p>
                <strong>Widerspruchsrecht:</strong> Soweit wir Daten auf
                Grundlage von Art. 6 Abs. 1 lit. f DSGVO verarbeiten, können Sie
                aus Gründen, die sich aus Ihrer besonderen Situation ergeben,
                widersprechen (Art. 21 DSGVO). Gegen eine Verarbeitung für
                Direktwerbung können Sie jederzeit ohne Angabe von Gründen
                widersprechen.
              </p>
              <p>
                Sie können sich bei einer Datenschutzaufsichtsbehörde beschweren
                (Art. 77 DSGVO), insbesondere an Ihrem Aufenthaltsort,
                Arbeitsplatz oder am Ort des vermuteten Verstoßes. Für unseren
                Sitz ist die Landesbeauftragte für Datenschutz und
                Informationsfreiheit Nordrhein-Westfalen zuständig:
                Kavalleriestraße 2–4, 40213 Düsseldorf,{" "}
                <a href="https://www.ldi.nrw.de" rel="noreferrer">
                  www.ldi.nrw.de
                </a>
                .
              </p>
              <p>
                Die Bereitstellung von Daten für optionale Analysen und Karten
                ist weder gesetzlich noch vertraglich vorgeschrieben. Für eine
                Antwort auf eine Anfrage benötigen wir die dazu erforderlichen
                Kontakt- und Sachangaben. Eine automatisierte
                Entscheidungsfindung mit rechtlicher oder ähnlich erheblicher
                Wirkung im Sinne von Art. 22 DSGVO findet auf dieser Website
                nicht statt.
              </p>
            </section>
          </div>
        </article>
      </Container>
    </main>
  );
}
