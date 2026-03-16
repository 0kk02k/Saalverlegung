import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ImpressumPage() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-10">
        <Link to="/" className="mb-6 inline-block text-sm text-[#1e3a5f] hover:underline">
          ← Zurück
        </Link>

        <h1 className="mb-6 text-2xl font-bold text-gray-800">Impressum</h1>

        <div className="space-y-6 text-sm leading-relaxed text-gray-700">
          <section>
            <h2 className="mb-2 text-base font-semibold text-gray-800">Angaben gemäß § 5 DDG</h2>
            <p>
              [Vor- und Nachname / Firmenname]<br />
              [Straße und Hausnummer]<br />
              [PLZ] [Ort]
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-base font-semibold text-gray-800">Kontakt</h2>
            <p>
              E-Mail: [E-Mail-Adresse]<br />
              Telefon: [Telefonnummer] (optional)
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-base font-semibold text-gray-800">Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
            <p>
              [Vor- und Nachname]<br />
              [Straße und Hausnummer]<br />
              [PLZ] [Ort]
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-base font-semibold text-gray-800">Haftungsausschluss</h2>

            <h3 className="mb-1 mt-3 font-semibold text-gray-800">Haftung für Inhalte</h3>
            <p>
              Die Inhalte dieser Webseite wurden mit größtmöglicher Sorgfalt erstellt.
              Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir
              jedoch keine Gewähr übernehmen. Als Diensteanbieter sind wir gemäß § 7 Abs. 1
              DDG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen
              verantwortlich. Nach §§ 8 bis 10 DDG sind wir als Diensteanbieter jedoch
              nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu
              überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige
              Tätigkeit hinweisen.
            </p>

            <h3 className="mb-1 mt-3 font-semibold text-gray-800">Haftung für Links</h3>
            <p>
              Unser Angebot enthält Links zu externen Webseiten Dritter, auf deren Inhalte
              wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch
              keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der
              jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-base font-semibold text-gray-800">Urheberrecht</h2>
            <p>
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten
              unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung,
              Verbreitung und jede Art der Verwertung außerhalb der Grenzen des
              Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors
              bzw. Erstellers.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-base font-semibold text-gray-800">Streitschlichtung</h2>
            <p>
              Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung
              (OS) bereit:{" "}
              <a
                href="https://ec.europa.eu/consumers/odr/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1e3a5f] underline"
              >
                https://ec.europa.eu/consumers/odr/
              </a>
              . Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor
              einer Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
