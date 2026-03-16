import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SaalverlegungCard from "../components/SaalverlegungCard";
import { useAuth } from "../context/AuthContext";
import { useFilteredSaalverlegungen } from "../hooks/useFilteredSaalverlegungen";

export default function MeineEintraegePage() {
  const { user } = useAuth();
  const { verlegungen, loading, error } = useFilteredSaalverlegungen();

  const eigene = verlegungen.filter((v) => v.autor === user?.id);
  const aktive = eigene.filter((v) => v.status === "aktiv");
  const archiviert = eigene.filter((v) => v.status !== "aktiv");

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 p-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-800">Meine Einträge</h2>
          <Link
            to="/neu"
            className="rounded bg-[#1e3a5f] px-4 py-2 text-sm font-medium text-white hover:bg-[#16304f]"
          >
            + Neue Verlegung
          </Link>
        </div>

        {error && (
          <div className="mb-4 rounded border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
        )}

        {loading ? (
          <div className="py-12 text-center text-gray-400">Laden...</div>
        ) : eigene.length === 0 ? (
          <div className="rounded-lg border border-dashed border-gray-300 bg-white p-12 text-center">
            <p className="text-gray-400">Du hast noch keine Einträge erstellt.</p>
            <Link to="/neu" className="mt-3 inline-block text-sm font-medium text-[#1e3a5f] hover:underline">
              Erste Saalverlegung eintragen
            </Link>
          </div>
        ) : (
          <>
            {aktive.length > 0 && (
              <div className="space-y-4">
                {aktive.map((v) => (
                  <SaalverlegungCard key={v.id} verlegung={v} />
                ))}
              </div>
            )}

            {archiviert.length > 0 && (
              <>
                <div className="my-6 flex items-center gap-3">
                  <div className="h-px flex-1 bg-gray-200" />
                  <span className="text-xs text-gray-400">Archiviert / Aufgehoben</span>
                  <div className="h-px flex-1 bg-gray-200" />
                </div>
                <div className="space-y-4">
                  {archiviert.map((v) => (
                    <SaalverlegungCard key={v.id} verlegung={v} />
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
