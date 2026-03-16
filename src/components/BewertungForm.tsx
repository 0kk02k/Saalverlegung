import { useState } from "react";

interface BewertungFormProps {
  onSubmit: (wert: number, kommentar: string) => Promise<void>;
  initialWert?: number;
  initialKommentar?: string;
  isUpdate?: boolean;
}

export default function BewertungForm({ onSubmit, initialWert = 0, initialKommentar = "", isUpdate = false }: BewertungFormProps) {
  const [wert, setWert] = useState(initialWert);
  const [kommentar, setKommentar] = useState(initialKommentar);
  const [hover, setHover] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (wert < 1) {
      setError("Bitte eine Bewertung abgeben.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      await onSubmit(wert, kommentar.trim());
      if (!isUpdate) {
        setWert(0);
        setKommentar("");
      }
    } catch {
      setError("Fehler beim Speichern der Bewertung.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <div className="mb-1 text-xs font-medium text-gray-500">Bewertung</div>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setWert(star)}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
              className="text-2xl transition"
            >
              <span className={(hover || wert) >= star ? "text-yellow-400" : "text-gray-300"}>
                ★
              </span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <textarea
          value={kommentar}
          onChange={(e) => setKommentar(e.target.value)}
          placeholder="Optionaler Kommentar..."
          rows={2}
          className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#1e3a5f] focus:ring-1 focus:ring-[#1e3a5f] focus:outline-none"
        />
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={submitting || wert < 1}
        className="rounded bg-[#1e3a5f] px-4 py-1.5 text-sm font-medium text-white hover:bg-[#16304f] disabled:opacity-50"
      >
        {submitting ? "..." : isUpdate ? "Bewertung aktualisieren" : "Bewerten"}
      </button>
    </form>
  );
}
