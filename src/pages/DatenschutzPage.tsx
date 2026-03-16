import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function DatenschutzPage() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-10">
        <Link to="/" className="mb-6 inline-block text-sm text-[#1e3a5f] hover:underline">
          ← Zurück
        </Link>

        <h1 className="mb-6 text-2xl font-bold text-gray-800">Datenschutzerklärung</h1>

        <div className="space-y-6 text-sm leading-relaxed text-gray-700">
          <section>
            <h2 className="mb-2 text-base font-semibold text-gray-800">1. Verantwortlicher</h2>
            <p>
              Verantwortlich für die Datenverarbeitung auf dieser Webseite ist:
            </p>
            <p className="mt-2">
              [Vor- und Nachname / Firmenname]<br />
              [Straße und Hausnummer]<br />
              [PLZ] [Ort]<br />
              E-Mail: [E-Mail-Adresse]
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-base font-semibold text-gray-800">2. Erhebung und Speicherung personenbezogener Daten</h2>

            <h3 className="mb-1 mt-3 font-semibold text-gray-800">a) Bei der Registrierung</h3>
            <p>
              Bei der Erstellung eines Nutzerkontos werden folgende Daten erhoben:
            </p>
            <ul className="mt-2 list-inside list-disc space-y-1">
              <li>E-Mail-Adresse (Pflicht) — für die Anmeldung und Kontaktaufnahme</li>
              <li>Name (Pflicht) — zur Anzeige als Autor von Einträgen</li>
              <li>Passwort (Pflicht) — verschlüsselt gespeichert, für die Authentifizierung</li>
              <li>Rolle (optional) — z.B. Anwalt, Richter, Gerichtsbeschäftigter</li>
              <li>Kanzlei (optional) — zur Profilzuordnung</li>
            </ul>
            <p className="mt-2">
              Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (Vertragserfüllung — Bereitstellung des Nutzerkontos).
            </p>

            <h3 className="mb-1 mt-3 font-semibold text-gray-800">b) Beim Eintragen einer Saalverlegung</h3>
            <p>
              Folgende Daten werden gespeichert:
            </p>
            <ul className="mt-2 list-inside list-disc space-y-1">
              <li>Gericht (Pflicht)</li>
              <li>Bisheriger Saal (Pflicht)</li>
              <li>Neuer Saal (Pflicht)</li>
              <li>Aktenzeichen (optional)</li>
              <li>Verhandlungsdatum und -uhrzeit (optional)</li>
              <li>Grund der Verlegung (optional)</li>
              <li>Zuordnung zum Nutzer (Autor)</li>
            </ul>
            <p className="mt-2">
              Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (Vertragserfüllung — Kernfunktion des Dienstes).
            </p>

            <h3 className="mb-1 mt-3 font-semibold text-gray-800">c) Automatisch erhobene Daten</h3>
            <p>
              Beim Besuch der Webseite werden durch den Webserver automatisch folgende
              Daten in Log-Dateien erfasst:
            </p>
            <ul className="mt-2 list-inside list-disc space-y-1">
              <li>IP-Adresse des anfragenden Rechners</li>
              <li>Datum und Uhrzeit des Zugriffs</li>
              <li>Name und URL der abgerufenen Datei</li>
              <li>Übertragene Datenmenge</li>
              <li>Browser-Typ und -Version</li>
              <li>Betriebssystem</li>
            </ul>
            <p className="mt-2">
              Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse — Sicherstellung des Betriebs).
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-base font-semibold text-gray-800">3. Cookies</h2>
            <p>
              Diese Webseite verwendet ausschließlich technisch notwendige Cookies für die
              Authentifizierung (Session-Token). Es werden keine Tracking-, Analyse- oder
              Werbe-Cookies eingesetzt. Die Authentifizierungs-Daten werden im Local Storage
              des Browsers gespeichert und beim Abmelden gelöscht.
            </p>
            <p className="mt-2">
              Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse — Funktionalität der Anmeldung).
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-base font-semibold text-gray-800">4. Datenweitergabe an Dritte</h2>
            <p>
              Personenbezogene Daten werden nicht an Dritte weitergegeben, es sei denn:
            </p>
            <ul className="mt-2 list-inside list-disc space-y-1">
              <li>Sie haben ausdrücklich eingewilligt (Art. 6 Abs. 1 lit. a DSGVO)</li>
              <li>Es besteht eine gesetzliche Verpflichtung (Art. 6 Abs. 1 lit. c DSGVO)</li>
              <li>Die Weitergabe ist zur Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen erforderlich</li>
            </ul>

            <h3 className="mb-1 mt-3 font-semibold text-gray-800">Hosting</h3>
            <p>
              Das Frontend wird über Netlify (Netlify, Inc., 44 Montgomery Street, Suite 300,
              San Francisco, CA 94104, USA) gehostet. Netlify verarbeitet dabei
              Server-Log-Daten. Weitere Informationen:{" "}
              <a
                href="https://www.netlify.com/privacy/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1e3a5f] underline"
              >
                Netlify Privacy Policy
              </a>.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-base font-semibold text-gray-800">5. Speicherdauer</h2>
            <p>
              Personenbezogene Daten werden gelöscht, sobald der Zweck der Speicherung
              entfällt. Nutzerkonten und zugehörige Daten können jederzeit auf Anfrage
              gelöscht werden. Saalverlegungseinträge werden nach Ablauf des
              Verhandlungsdatums automatisch als „abgelaufen" markiert und nach
              [Zeitraum, z.B. 12 Monaten] gelöscht.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-base font-semibold text-gray-800">6. Ihre Rechte</h2>
            <p>
              Sie haben gegenüber dem Verantwortlichen folgende Rechte hinsichtlich Ihrer
              personenbezogenen Daten:
            </p>
            <ul className="mt-2 list-inside list-disc space-y-1">
              <li><strong>Auskunft</strong> (Art. 15 DSGVO) — über die verarbeiteten Daten</li>
              <li><strong>Berichtigung</strong> (Art. 16 DSGVO) — unrichtiger Daten</li>
              <li><strong>Löschung</strong> (Art. 17 DSGVO) — Recht auf Vergessenwerden</li>
              <li><strong>Einschränkung</strong> (Art. 18 DSGVO) — der Verarbeitung</li>
              <li><strong>Datenübertragbarkeit</strong> (Art. 20 DSGVO) — in maschinenlesbarem Format</li>
              <li><strong>Widerspruch</strong> (Art. 21 DSGVO) — gegen die Verarbeitung</li>
            </ul>
            <p className="mt-2">
              Zur Ausübung Ihrer Rechte wenden Sie sich bitte per E-Mail an [E-Mail-Adresse].
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-base font-semibold text-gray-800">7. Beschwerderecht</h2>
            <p>
              Sie haben das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu
              beschweren. Die zuständige Aufsichtsbehörde ist:
            </p>
            <p className="mt-2">
              Berliner Beauftragte für Datenschutz und Informationsfreiheit<br />
              Friedrichstr. 219<br />
              10969 Berlin<br />
              Telefon: 030 13889-0<br />
              E-Mail: mailbox@datenschutz-berlin.de<br />
              <a
                href="https://www.datenschutz-berlin.de"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1e3a5f] underline"
              >
                www.datenschutz-berlin.de
              </a>
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-base font-semibold text-gray-800">8. Änderung dieser Datenschutzerklärung</h2>
            <p>
              Wir behalten uns vor, diese Datenschutzerklärung anzupassen, damit sie stets
              den aktuellen rechtlichen Anforderungen entspricht oder um Änderungen unserer
              Leistungen umzusetzen. Für Ihren erneuten Besuch gilt die jeweils aktuelle
              Datenschutzerklärung.
            </p>
          </section>

          <p className="mt-8 text-xs text-gray-400">Stand: März 2026</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
