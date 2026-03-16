import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import pb from "../lib/pocketbase";
import { useAuth } from "../context/AuthContext";
import type { Saalverlegung } from "../hooks/useSaalverlegungen";
import Kommentare from "../components/Kommentare";

const STATUS_STYLES: Record<string, string> = {
  aktiv: "border-green-200 bg-green-50 text-green-700",
  aufgehoben: "border-gray-200 bg-gray-50 text-gray-500",
  abgelaufen: "border-red-200 bg-red-50 text-red-600",
};

const STATUS_LABELS: Record<string, string> = {
  aktiv: "Aktiv",
  aufgehoben: "Aufgehoben",
  abgelaufen: "Abgelaufen",
};

function formatDate(dateStr: string) {
  if (!dateStr) return "—";
  const [y, m, d] = dateStr.split("-");
  return `${d}.${m}.${y}`;
}

export default function SaalverlegungDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [verlegung, setVerlegung] = useState<Saalverlegung | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    pb.collection("saalverlegung")
      .getOne<Saalverlegung>(id, { expand: "autor", requestKey: null })
      .then(setVerlegung)
      .catch((err) => {
        if (!(err as { isAbort?: boolean })?.isAbort) {
          setError("Saalverlegung nicht gefunden.");
        }
      })
      .finally(() => setLoading(false));
  }, [id]);

  const isAutor = user && verlegung && verlegung.autor === user.id;

  async function handleStatusChange(newStatus: string) {
    if (!verlegung) return;
    setUpdating(true);
    try {
      const updated = await pb.collection("saalverlegung").update<Saalverlegung>(verlegung.id, {
        status: newStatus,
      }, { expand: "autor" });
      setVerlegung(updated);
    } catch {
      setError("Fehler beim Aktualisieren.");
    } finally {
      setUpdating(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col bg-gray-50">
        <Navbar />
        <main className="mx-auto w-full max-w-3xl flex-1 p-6">
          <div className="py-12 text-center text-gray-400">Laden...</div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !verlegung) {
    return (
      <div className="flex min-h-screen flex-col bg-gray-50">
        <Navbar />
        <main className="mx-auto w-full max-w-3xl flex-1 p-6">
          <div className="rounded border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error || "Nicht gefunden."}
          </div>
          <Link to="/" className="mt-4 inline-block text-sm text-[#1e3a5f] hover:underline">
            Zurück zur Übersicht
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const statusStyle = STATUS_STYLES[verlegung.status] ?? STATUS_STYLES.aktiv;
  const statusLabel = STATUS_LABELS[verlegung.status] ?? verlegung.status;

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 p-6">
        <Link to="/" className="mb-4 inline-block text-sm text-[#1e3a5f] hover:underline">
          ← Zurück zur Übersicht
        </Link>

        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm mb-6">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold text-[#1e3a5f]">{verlegung.gericht_name}</h2>
              {verlegung.aktenzeichen && (
                <p className="mt-1 text-sm text-gray-500">Az. {verlegung.aktenzeichen}</p>
              )}
            </div>
            <span className={`shrink-0 rounded-full border px-3 py-1 text-sm font-medium ${statusStyle}`}>
              {statusLabel}
            </span>
          </div>

          <div className="mb-6 flex items-center gap-4">
            <div className="flex-1 rounded-lg bg-gray-50 px-4 py-3 text-center">
              <div className="text-xs text-gray-400">Bisheriger Saal</div>
              <div className="text-lg font-semibold text-gray-700">{verlegung.original_saal}</div>
            </div>
            <svg className="h-5 w-5 shrink-0 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
            <div className="flex-1 rounded-lg bg-[#1e3a5f]/5 px-4 py-3 text-center">
              <div className="text-xs text-gray-400">Neuer Saal</div>
              <div className="text-lg font-semibold text-[#1e3a5f]">{verlegung.neuer_saal}</div>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-xs text-gray-400">Verhandlungsdatum</dt>
              <dd className="font-medium text-gray-700">
                {formatDate(verlegung.verhandlungsdatum)}
                {verlegung.verhandlungszeit && ` um ${verlegung.verhandlungszeit} Uhr`}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-gray-400">Eingetragen von</dt>
              <dd className="font-medium text-gray-700">
                {verlegung.expand?.autor?.name ?? "Unbekannt"}
                {verlegung.expand?.autor?.rolle && (
                  <span className="ml-1 text-xs text-gray-400">({verlegung.expand.autor.rolle})</span>
                )}
              </dd>
            </div>
          </dl>

          {verlegung.grund && (
            <div className="mt-4 rounded bg-gray-50 px-4 py-3">
              <div className="text-xs text-gray-400">Grund</div>
              <p className="mt-1 text-sm text-gray-700">{verlegung.grund}</p>
            </div>
          )}

          {isAutor && verlegung.status === "aktiv" && (
            <div className="mt-6 flex gap-3 border-t border-gray-100 pt-4">
              <Link
                to={`/bearbeiten/${verlegung.id}`}
                className="rounded bg-[#1e3a5f] px-4 py-2 text-sm font-medium text-white hover:bg-[#16304f]"
              >
                Bearbeiten
              </Link>
              <button
                type="button"
                disabled={updating}
                onClick={() => handleStatusChange("aufgehoben")}
                className="rounded border border-gray-300 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-50"
              >
                {updating ? "..." : "Aufheben"}
              </button>
            </div>
          )}
        </div>
        
        {id && <Kommentare saalverlegungId={id} autorId={verlegung.autor} />}
      </main>
      <Footer />
    </div>
  );
}
