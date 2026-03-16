import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useKommentare } from "../hooks/useKommentare";
import ReputationBadge from "./ReputationBadge";

interface KommentareProps {
  saalverlegungId: string;
  autorId: string; // ID of the author of the saalverlegung
}

export default function Kommentare({ saalverlegungId, autorId }: KommentareProps) {
  const { user } = useAuth();
  const { kommentare, loading, error, addKommentar } = useKommentare(saalverlegungId);
  const [text, setText] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const isAuthor = user?.id === autorId;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    setSubmitting(true);
    try {
      await addKommentar(text.trim());
      setText("");
    } catch (err) {
      alert("Fehler beim Senden des Kommentars.");
    } finally {
      setSubmitting(false);
    }
  }

  function formatDate(dateStr: string) {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return "";
    return d.toLocaleDateString("de-DE", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }) + " Uhr";
  }

  if (loading && kommentare.length === 0) {
    return <div className="mt-8 text-sm text-gray-500">Lade Kommentare...</div>;
  }

  return (
    <div className="mt-8">
      <h3 className="text-lg font-semibold text-[#1e3a5f] mb-4">Kommentare ({kommentare.length})</h3>
      
      {error && <div className="text-red-500 text-sm mb-4">{error}</div>}

      <div className="space-y-4 mb-6">
        {kommentare.map((kommentar) => (
          <div key={kommentar.id} className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <div 
                className="flex items-center gap-2 cursor-pointer group"
                onClick={() => window.location.href = `/profil/${kommentar.autor_id}`}
              >
                <span className="text-sm font-medium text-[#1e3a5f] group-hover:underline">
                  {kommentar.expand?.autor_id?.name ?? "Unbekannt"}
                </span>
                {kommentar.expand?.autor_id && (
                  <ReputationBadge 
                    score={kommentar.expand.autor_id.reputation_score ?? 0} 
                    count={kommentar.expand.autor_id.bewertungen_count ?? 0} 
                  />
                )}
              </div>
              <span className="text-xs text-gray-400">{formatDate(kommentar.created)}</span>
            </div>
            <p className="text-sm text-gray-700 whitespace-pre-wrap">{kommentar.text}</p>
          </div>
        ))}
        {kommentare.length === 0 && !loading && (
          <p className="text-sm text-gray-500 italic">Noch keine Kommentare vorhanden.</p>
        )}
      </div>

      {!isAuthor && user ? (
        <form onSubmit={handleSubmit} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <label htmlFor="kommentar-text" className="block text-sm font-medium text-gray-700 mb-2">
            Kommentar hinzufügen
          </label>
          <textarea
            id="kommentar-text"
            rows={3}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-[#1e3a5f] focus:ring-1 focus:ring-[#1e3a5f] focus:outline-none resize-none"
            placeholder="Schreibe einen Kommentar..."
            required
          />
          <div className="mt-3 flex justify-end">
            <button
              type="submit"
              disabled={submitting || !text.trim()}
              className="rounded bg-[#1e3a5f] px-4 py-2 text-sm font-medium text-white hover:bg-[#16304f] disabled:opacity-50 transition"
            >
              {submitting ? "Wird gesendet..." : "Senden"}
            </button>
          </div>
        </form>
      ) : isAuthor ? (
        <p className="text-sm text-gray-500 italic">Als Autor dieses Eintrags kannst du keine Kommentare hinterlassen.</p>
      ) : (
        <p className="text-sm text-gray-500 italic">Bitte melde dich an, um einen Kommentar zu hinterlassen.</p>
      )}
    </div>
  );
}