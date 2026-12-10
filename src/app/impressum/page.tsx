import { Container } from "@/components/site/container";
import { PageHero } from "@/components/site/page-hero";

export default function ImpressumPage() {
  return (
    <main>
      <PageHero size="compact" eyebrow="Rechtliches" title="Impressum" />
      <Container className="py-16 md:py-24">
        <article className="legal-prose">
          <div className="space-y-10">
            {/* Angaben gemäß § 5 DDG */}
            <section>
              <h2>Angaben gemäß § 5 DDG</h2>
              <div className="space-y-1">
                <p>
                  <strong>Makopa Bau GmbH</strong>
                </p>
                <p>Ringstraße 66</p>
                <p>51371 Leverkusen</p>
              </div>
            </section>

            {/* Vertreten durch */}
            <section>
              <h2>Vertreten durch</h2>
              <div className="space-y-1">
                <p>
                  <strong>Geschäftsführer:</strong> Marc Berger, Johannes Bruns
                </p>
              </div>
            </section>

            {/* Kontakt */}
            <section>
              <h2>Kontakt</h2>
              <div className="space-y-1">
                <p>
                  Telefon: <a href="tel:+4922389356034">+49 (0) 2238 9356034</a>
                </p>
                <p>
                  E-Mail:{" "}
                  <a href="mailto:kontakt@makopa.de">kontakt@makopa.de</a>
                </p>
              </div>
            </section>

            {/* Registereintrag */}
            <section>
              <h2>Registereintrag</h2>
              <div className="space-y-1">
                <p>Eintragung im Handelsregister</p>
                <p>
                  <strong>Registergericht:</strong> Amtsgericht Köln
                </p>
                <p>
                  <strong>Handelsregisternummer:</strong> HRB 103782
                </p>
              </div>
            </section>

            {/* Umsatzsteuer */}
            <section>
              <h2>Umsatzsteuer</h2>
              <div className="space-y-1">
                <p>
                  <strong>Steuer-Nr.:</strong> 203/5765/1787
                </p>
                <p>
                  <strong>
                    Umsatzsteuer-Identifikationsnummer gemäß § 27 a
                    Umsatzsteuergesetz:
                  </strong>{" "}
                  DE336459536
                </p>
              </div>
            </section>

            {/* Haftungsausschluss */}
            <section>
              <h2>Haftung für Inhalte</h2>
              <p>
                Als Diensteanbieter sind wir gemäß § 7 Abs. 1 DDG für eigene
                Inhalte auf diesen Seiten nach den allgemeinen Gesetzen
                verantwortlich. Nach §§ 8 bis 10 DDG sind wir als
                Diensteanbieter jedoch nicht verpflichtet, übermittelte oder
                gespeicherte fremde Informationen zu überwachen oder nach
                Umständen zu forschen, die auf eine rechtswidrige Tätigkeit
                hinweisen. Verpflichtungen zur Entfernung oder Sperrung der
                Nutzung von Informationen nach den allgemeinen Gesetzen bleiben
                hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst
                ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung
                möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen
                werden wir diese Inhalte umgehend entfernen.
              </p>
            </section>

            <section>
              <h2>Haftung für Links</h2>
              <p>
                Unser Angebot enthält Links zu externen Websites Dritter, auf
                deren Inhalte wir keinen Einfluss haben. Deshalb können wir für
                diese fremden Inhalte auch keine Gewähr übernehmen. Für die
                Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter
                oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten
                wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße
                überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der
                Verlinkung nicht erkennbar. Eine permanente inhaltliche
                Kontrolle der verlinkten Seiten ist jedoch ohne konkrete
                Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei
                Bekanntwerden von Rechtsverletzungen werden wir derartige Links
                umgehend entfernen.
              </p>
            </section>

            <section>
              <h2>Urheberrecht</h2>
              <p>
                Die durch die Seitenbetreiber erstellten Inhalte und Werke auf
                diesen Seiten unterliegen dem deutschen Urheberrecht. Die
                Vervielfältigung, Bearbeitung, Verbreitung und jede Art der
                Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der
                schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
                Downloads und Kopien dieser Seite sind nur für den privaten,
                nicht kommerziellen Gebrauch gestattet. Soweit die Inhalte auf
                dieser Seite nicht vom Betreiber erstellt wurden, werden die
                Urheberrechte Dritter beachtet. Insbesondere werden Inhalte
                Dritter als solche gekennzeichnet. Sollten Sie trotzdem auf eine
                Urheberrechtsverletzung aufmerksam werden, bitten wir um einen
                entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen
                werden wir derartige Inhalte umgehend entfernen.
              </p>
            </section>
          </div>
        </article>
      </Container>
    </main>
  );
}
