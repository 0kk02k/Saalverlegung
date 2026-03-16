import type { Bewertung } from "../hooks/useBewertungen";

interface BewertungenListeProps {
  bewertungen: Bewertung[];
  loading: boolean;
}

function formatDate(dateStr: string) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" });
}

export default function BewertungenListe({ bewertungen, loading }: BewertungenListeProps) {
  if (loading) return <p className="text-sm text-gray-400">Laden...</p>;
  if (bewertungen.length === 0) return <p className="text-sm text-gray-400">Noch keine Bewertungen.</p>;

  return (
    <div className="space-y-3">
      {bewertungen.map((b) => (
        <div key={b.id} className="rounded-lg border border-gray-100 bg-gray-50 px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700">
                {b.expand?.bewerter?.name ?? "Anonym"}
              </span>
              {b.expand?.bewerter?.rolle && (
                <span className="text-xs text-gray-400">({b.expand.bewerter.rolle})</span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-yellow-500">
                {"★".repeat(b.wert)}{"☆".repeat(5 - b.wert)}
              </span>
              <span className="text-xs text-gray-400">{formatDate(b.created)}</span>
            </div>
          </div>
          {b.kommentar && (
            <p className="mt-1.5 text-sm text-gray-600">{b.kommentar}</p>
          )}
        </div>
      ))}
    </div>
  );
}
