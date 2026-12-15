import { Meta } from "@/seo/Meta";
import { META } from "@/seo/meta.config";
import { COMPANY, COMPANY_CITY_LINE, PHONE_HREF } from "@/config/contact";
import Navigation from "@/components/Navigation";
import TopDestinations from "@/components/TopDestinations";

function absoluteOg(path: string): string {
  return `https://chartertransparenz.de${path}`;
}

export function Datenschutz() {
  return (
    <>
      <Meta
        title={META.datenschutz.title}
        description={META.datenschutz.description}
        ogImage={absoluteOg(META.datenschutz.ogImage)}
        canonical={META.datenschutz.canonical()}
      />
      
      <div className="min-h-screen bg-gradient-to-br from-ocean-light/5 via-white to-sunset/5">
        <Navigation />
        
        <main className="container mx-auto px-4 py-24 max-w-4xl">
          <header className="text-center mb-12">
            <h1 className="text-4xl font-bold text-ocean-dark mb-4">
              Datenschutzerklärung
            </h1>
            <p className="text-lg text-muted-foreground">
              Transparente Informationen zum Schutz Ihrer personenbezogenen Daten
            </p>
          </header>

          <div className="bg-white rounded-xl shadow-lg p-8 space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-ocean-dark mb-4">
                1. Datenschutz auf einen Blick
              </h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-medium text-ocean-dark mb-3">
                    Allgemeine Hinweise
                  </h3>
                  <div className="prose prose-gray max-w-none space-y-4">
                    <p>
                      Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen.
                      Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
                      Ausführliche Informationen zum Thema Datenschutz entnehmen Sie unserer unter diesem Text aufgeführten Datenschutzerklärung.
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-medium text-ocean-dark mb-3">
                    Datenerfassung auf dieser Website
                  </h3>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-lg font-medium text-ocean-dark mb-2">
                        Wer ist verantwortlich für die Datenerfassung auf dieser Website?
                      </h4>
                      <p>Die Datenverarbeitung erfolgt durch den Websitebetreiber. Dessen Kontaktdaten finden Sie im Abschnitt „Hinweis zur Verantwortlichen Stelle".</p>
                    </div>

                    <div>
                      <h4 className="text-lg font-medium text-ocean-dark mb-2">
                        Wie erfassen wir Ihre Daten?
                      </h4>
                      <p>Ihre Daten werden dadurch erhoben, dass Sie uns diese mitteilen (z. B. Eingaben in ein Kontaktformular).</p>
                      <p>Andere Daten werden automatisch oder nach Ihrer Einwilligung beim Besuch der Website durch unsere IT-Systeme erfasst (z. B. Browser, Betriebssystem, Uhrzeit des Seitenaufrufs).</p>
                    </div>

                    <div>
                      <h4 className="text-lg font-medium text-ocean-dark mb-2">
                        Wofür nutzen wir Ihre Daten?
                      </h4>
                      <ul className="list-disc pl-6 space-y-1">
                        <li>Zur fehlerfreien Bereitstellung der Website</li>
                        <li>Zur Analyse des Nutzerverhaltens</li>
                        <li>Zur Vertragsabwicklung (Angebote, Bestellungen, Auftragsanfragen)</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-lg font-medium text-ocean-dark mb-2">
                        Welche Rechte haben Sie?
                      </h4>
                      <ul className="list-disc pl-6 space-y-1">
                        <li>Unentgeltliche Auskunft über Herkunft, Empfänger und Zweck Ihrer gespeicherten Daten</li>
                        <li>Berichtigung oder Löschung Ihrer Daten</li>
                        <li>Widerruf erteilter Einwilligungen</li>
                        <li>Einschränkung der Verarbeitung in bestimmten Fällen</li>
                        <li>Beschwerderecht bei der zuständigen Aufsichtsbehörde</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-lg font-medium text-ocean-dark mb-2">
                        Analyse-Tools und Tools von Drittanbietern
                      </h4>
                      <p>Beim Besuch dieser Website kann Ihr Surf-Verhalten statistisch ausgewertet werden – vor allem durch Analyseprogramme. Details hierzu finden Sie in dieser Datenschutzerklärung.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-ocean-dark mb-4">
                2. Hosting
              </h2>
              <div className="space-y-4">
                <p>Wir hosten die Inhalte unserer Website bei folgendem Anbieter:</p>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="font-medium">Netlify, Inc.</p>
                  <p>101 2nd Street, San Francisco, CA 94105, USA</p>
                </div>
                <p>Beim Aufruf der Website verarbeitet Netlify technisch notwendige Verbindungsdaten wie Ihre IP-Adresse, Datum und Uhrzeit, die aufgerufene Seite und Angaben zu Ihrem Browser. Ohne diese Daten kann die Website nicht ausgeliefert werden. Über Netlify laufen auch unsere Kontakt- und Anfrageformulare.</p>
                <p className="mt-2">Eine Übermittlung in die USA ist möglich. Netlify, Inc. ist nach eigenen Angaben nach dem EU-US Data Privacy Framework zertifiziert.</p>
                <p>
                  Datenschutzerklärung von Netlify:{" "}
                  <a
                    href="https://www.netlify.com/privacy/"
                    className="text-ocean-dark hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    https://www.netlify.com/privacy/
                  </a>
                </p>
                <p>Die Verwendung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt in einer sicheren und zuverlässigen Bereitstellung der Website.</p>

                <div>
                  <h3 className="text-xl font-medium text-ocean-dark mb-2">
                    Domain und E-Mail (IONOS)
                  </h3>
                  <p>Unsere Domain und unsere E-Mail-Postfächer werden von der IONOS SE, Elgendorfer Str. 57, 56410 Montabaur, bereitgestellt. Wenn Sie uns per E-Mail schreiben, wird Ihre Nachricht auf Servern von IONOS gespeichert. Wir haben mit IONOS einen Vertrag über Auftragsverarbeitung (AVV) abgeschlossen.</p>
                  <p>
                    Datenschutzerklärung von IONOS:{" "}
                    <a
                      href="https://www.ionos.de/terms-gtc/terms-privacy"
                      className="text-ocean-dark hover:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      https://www.ionos.de/terms-gtc/terms-privacy
                    </a>
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-ocean-dark mb-4">
                3. Allgemeine Hinweise und Pflichtinformationen
              </h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-medium text-ocean-dark mb-3">
                    Datenschutz
                  </h3>
                  <p>Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den gesetzlichen Datenschutzvorschriften.</p>
                  <p className="mt-2">Bitte beachten Sie: Die Datenübertragung im Internet (z. B. per E-Mail) kann Sicherheitslücken aufweisen.</p>
                </div>

                <div>
                  <h3 className="text-xl font-medium text-ocean-dark mb-3">
                    Hinweis zur verantwortlichen Stelle
                  </h3>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p>Verantwortlich für die Datenverarbeitung auf dieser Website ist:</p>
                    <div className="mt-2">
                      <p>{COMPANY.street}</p>
                      <p>{COMPANY_CITY_LINE}</p>
                      <p>Telefon: <a href={PHONE_HREF} className="hover:underline">{COMPANY.phoneDisplay}</a></p>
                      <p>E-Mail: info@chartertransparenz.de</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-medium text-ocean-dark mb-3">
                    Speicherdauer
                  </h3>
                  <p>Ihre personenbezogenen Daten verbleiben bei uns, bis der Zweck entfällt oder Sie deren Löschung verlangen. Gesetzliche Aufbewahrungsfristen bleiben unberührt.</p>
                </div>

                <div>
                  <h3 className="text-xl font-medium text-ocean-dark mb-3">
                    Ihre Rechte (Auszug)
                  </h3>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Widerruf einer Einwilligung jederzeit möglich</li>
                    <li>Widerspruchsrecht nach Art. 21 DSGVO gegen Datenverarbeitung oder Direktwerbung</li>
                    <li>Beschwerderecht bei der Aufsichtsbehörde</li>
                    <li>Recht auf Datenübertragbarkeit in maschinenlesbarem Format</li>
                    <li>Auskunft, Berichtigung, Löschung Ihrer Daten</li>
                    <li>Recht auf Einschränkung der Verarbeitung unter bestimmten Bedingungen</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-medium text-ocean-dark mb-3">
                    Sicherheit
                  </h3>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>SSL-/TLS-Verschlüsselung wird eingesetzt, erkennbar an „https://" und dem Schloss-Symbol im Browser</li>
                    <li>Schutz gegen Mitlesen durch Dritte</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-medium text-ocean-dark mb-3">
                    Widerspruch gegen Werbung
                  </h3>
                  <p>Der Nutzung von im Impressum veröffentlichten Daten zu Werbezwecken wird widersprochen.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-ocean-dark mb-4">
                4. Datenerfassung auf dieser Website
              </h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-medium text-ocean-dark mb-3">
                    Cookies
                  </h3>
                  <p>Cookies sind kleine Textdateien, die Ihr Browser speichert. Diese Website setzt ohne Ihre Einwilligung nur ein technisch notwendiges Cookie: „ct_consent“ speichert Ihre Auswahl im Cookie-Banner für 6 Monate.</p>
                  <p className="mt-2">Alle weiteren Cookies und Zugriffe auf Ihr Endgerät, etwa durch Google Analytics oder Google Maps, erfolgen nur nach Ihrer Einwilligung.</p>
                  <p className="mt-4">Rechtsgrundlage: für das technisch notwendige Cookie § 25 Abs. 2 Nr. 2 TDDDG und Art. 6 Abs. 1 lit. c und f DSGVO (Nachweis Ihrer Einwilligung); im Übrigen Ihre Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO i. V. m. § 25 Abs. 1 TDDDG.</p>
                </div>

                <div>
                  <h3 className="text-xl font-medium text-ocean-dark mb-3">
                    Einwilligungsverwaltung (CookieConsent)
                  </h3>
                  <p>Für die Abfrage und Speicherung Ihrer Einwilligung nutzen wir die Open-Source-Software CookieConsent. Sie wird direkt von unserem Server ausgeliefert; dabei werden keine Daten an Dritte übertragen. Ihre Auswahl wird ausschließlich in Ihrem Browser im Cookie „ct_consent“ gespeichert.</p>
                  <p className="mt-2">Sie können getrennt in Statistik (Google Analytics) und Karten (Google Maps) einwilligen. Ihre Auswahl können Sie jederzeit über den Link „Cookie-Einstellungen“ im Seitenfuß ändern oder mit Wirkung für die Zukunft widerrufen.</p>
                </div>

                <div>
                  <h3 className="text-xl font-medium text-ocean-dark mb-3">
                    Kontaktaufnahme
                  </h3>
                  <div className="space-y-4">
                    <p>Kontaktformular / E-Mail / Telefon / Fax</p>
                    <ul className="list-disc pl-6 space-y-1">
                      <li>Speicherung und Verarbeitung Ihrer Angaben zur Bearbeitung der Anfrage</li>
                      <li>Keine Weitergabe an Dritte ohne Ihre Einwilligung; ausgenommen sind die technischen Dienstleister, die in unserem Auftrag tätig sind (Netlify, Resend)</li>
                    </ul>
                    <p>Rechtsgrundlagen: Art. 6 Abs. 1 lit. b DSGVO (Vertrag), Art. 6 Abs. 1 lit. f DSGVO (Interesse), ggf. Art. 6 Abs. 1 lit. a DSGVO (Einwilligung)</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-medium text-ocean-dark mb-3">
                    E-Mail-Versand der Formulare (Resend)
                  </h3>
                  <p>Wenn Sie eines unserer Kontakt- oder Anfrageformulare absenden, werden Ihre Angaben (z. B. Name, E-Mail-Adresse, Telefonnummer, Reisewunsch und Nachricht) über Netlify an den E-Mail-Dienst Resend übergeben. Resend stellt die Nachricht an unser Postfach zu. Bei Charteranfragen erhalten Sie außerdem eine Bestätigung an die angegebene E-Mail-Adresse.</p>
                  <div className="bg-gray-50 p-4 rounded-lg mt-2">
                    <p className="font-medium">Plus Five Five, Inc. (Resend)</p>
                    <p>2261 Market Street #5039, San Francisco, CA 94114, USA</p>
                  </div>
                  <p className="mt-2">Resend verarbeitet und speichert die Daten in den USA. E-Mail- und Protokolldaten werden nach Angaben von Resend nach 30 Tagen gelöscht. Mit Resend besteht ein Vertrag über Auftragsverarbeitung, der die EU-Standardvertragsklauseln enthält. Resend ist nach eigenen Angaben außerdem nach dem EU-US Data Privacy Framework zertifiziert.</p>
                  <p className="mt-2">
                    Datenschutzerklärung von Resend:{" "}
                    <a
                      href="https://resend.com/legal/privacy-policy"
                      className="text-ocean-dark hover:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      https://resend.com/legal/privacy-policy
                    </a>
                  </p>
                  <p className="mt-2">Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit Ihre Anfrage auf einen Vertrag zielt, im Übrigen Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt in der zuverlässigen Zustellung und Bearbeitung Ihrer Anfrage.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-ocean-dark mb-4">
                5. Plugins und Tools
              </h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-medium text-ocean-dark mb-3">
                    Schriftarten
                  </h3>
                  <p>Die Schriftarten dieser Website liegen auf unserem eigenen Server. Beim Seitenaufruf wird keine Verbindung zu Google Fonts aufgebaut.</p>
                </div>

                <div>
                  <h3 className="text-xl font-medium text-ocean-dark mb-3">
                    Google Analytics
                  </h3>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Webanalysedienst der Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland</li>
                    <li>Wird nur geladen, wenn Sie unter „Statistik“ einwilligen; vorher findet keine Verbindung zu Google statt</li>
                    <li>Erfasst u. a. aufgerufene Seiten, Verweildauer, Gerät, Browser und ungefähren Standort; IP-Adressen werden von Google gekürzt</li>
                    <li>Setzt die Cookies „_ga“ und „_ga_…“ mit einer Speicherdauer von bis zu 2 Jahren</li>
                    <li>Werbe- und Remarketing-Funktionen sind deaktiviert</li>
                    <li>Eine Übermittlung in die USA ist möglich; Google LLC ist nach dem EU-US Data Privacy Framework zertifiziert</li>
                  </ul>
                  <p className="mt-2">Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO i. V. m. § 25 Abs. 1 TDDDG. Nach einem Widerruf werden die Google-Analytics-Cookies gelöscht und keine weiteren Daten gesendet.</p>
                  <p>
                    Datenschutzerklärung:{" "}
                    <a
                      href="https://policies.google.com/privacy?hl=de"
                      className="text-ocean-dark hover:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      https://policies.google.com/privacy?hl=de
                    </a>
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-medium text-ocean-dark mb-3">
                    Google Maps
                  </h3>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Kartendienst der Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland</li>
                    <li>Karten werden erst geladen, wenn Sie im Platzhalter auf „Google Maps laden“ klicken oder unter „Karten“ einwilligen; vorher findet keine Verbindung zu Google statt</li>
                    <li>Beim Laden werden u. a. Ihre IP-Adresse und die aufgerufene Seite an Google übertragen; Google kann Cookies setzen</li>
                    <li>Eine Übermittlung in die USA ist möglich; Google LLC ist nach dem EU-US Data Privacy Framework zertifiziert</li>
                  </ul>
                  <p className="mt-2">Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO i. V. m. § 25 Abs. 1 TDDDG</p>
                  <p>
                    Datenschutzerklärung:{" "}
                    <a 
                      href="https://policies.google.com/privacy?hl=de" 
                      className="text-ocean-dark hover:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      https://policies.google.com/privacy?hl=de
                    </a>
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-medium text-ocean-dark mb-3">
                    Yachtsuche (NauSYS)
                  </h3>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Die Yachtsuche ist ein Widget der Buchungsplattform NauSYS (widget.nausys.com)</li>
                    <li>Das Widget lädt seine Programmteile von widget.nausys.com sowie die Bibliothek jQuery von code.jquery.com; Ihre Suchanfrage wird an NauSYS übermittelt</li>
                    <li>Dabei werden technisch bedingt Ihre IP-Adresse und Browserdaten an diese Server übertragen</li>
                    <li>Es werden keine Cookies gesetzt und keine Daten in Ihrem Browser gespeichert</li>
                  </ul>
                  <p className="mt-2">Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt darin, Ihnen eine aktuelle Suche nach verfügbaren Charteryachten anzubieten.</p>
                </div>
              </div>
            </section>

            <div className="text-center pt-8 border-t border-gray-200">
              <p className="text-sm text-muted-foreground">
                Quelle: e-recht24.de
              </p>
            </div>
          </div>
        </main>
        
        <TopDestinations />
      </div>
    </>
  );
}