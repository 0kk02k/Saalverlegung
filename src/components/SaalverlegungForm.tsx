import { useState, useEffect, type FormEvent } from "react";
import GerichtSelect from "./GerichtSelect";
import type { GerichtRecord } from "../hooks/useGerichte";

interface FormData {
  gericht_name: string;
  gericht_id: string;
  aktenzeichen: string;
  original_saal: string;
  neuer_saal: string;
  verhandlungsdatum: string;
  verhandlungszeit: string;
  grund: string;
}

interface SaalverlegungFormProps {
  onSubmit: (data: FormData) => Promise<void>;
  submitting: boolean;
  defaultValues?: FormData;
}

export default function SaalverlegungForm({ onSubmit, submitting, defaultValues }: SaalverlegungFormProps) {
  const [gerichtId, setGerichtId] = useState(defaultValues?.gericht_id ?? "");
  const [gerichtName, setGerichtName] = useState(defaultValues?.gericht_name ?? "");
  const [aktenzeichen, setAktenzeichen] = useState(defaultValues?.aktenzeichen ?? "");
  const [originalSaal, setOriginalSaal] = useState(defaultValues?.original_saal ?? "");
  const [neuerSaal, setNeuerSaal] = useState(defaultValues?.neuer_saal ?? "");
  const [datum, setDatum] = useState(defaultValues?.verhandlungsdatum ?? "");
  const [zeit, setZeit] = useState(defaultValues?.verhandlungszeit ?? "");
  const [grund, setGrund] = useState(defaultValues?.grund ?? "");
  const [error, setError] = useState("");

  function handleGerichtChange(id: string, gericht: GerichtRecord | undefined) {
    setGerichtId(id);
    setGerichtName(gericht?.name || "");
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (!gerichtId || !gerichtName) {
      setError("Bitte ein Gericht auswählen.");
      return;
    }

    try {
      await onSubmit({
        gericht_name: gerichtName,
        gericht_id: gerichtId,
        aktenzeichen: aktenzeichen.trim(),
        original_saal: originalSaal.trim(),
        neuer_saal: neuerSaal.trim(),
        verhandlungsdatum: datum,
        verhandlungszeit: zeit,
        grund: grund.trim(),
      });
    } catch (err: unknown) {
      const pbErr = err as { data?: { message?: string; data?: Record<string, { message?: string }> } };
      let message = "Fehler beim Speichern.";
      if (pbErr?.data?.data) {
        const fieldErrors = Object.entries(pbErr.data.data)
          .map(([field, info]) => `${field}: ${info.message}`)
          .join(", ");
        message = fieldErrors || pbErr.data.message || message;
      } else if (pbErr?.data?.message) {
        message = pbErr.data.message;
      } else if (err instanceof Error) {
        message = err.message;
      }
      setError(message);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="rounded border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div>
        <label htmlFor="gericht" className="mb-1 block text-sm font-medium text-gray-700">
          Gericht *
        </label>
        <GerichtSelect
          value={gerichtId}
          onChange={handleGerichtChange}
          required
        />
      </div>

      <div>
        <label htmlFor="aktenzeichen" className="mb-1 block text-sm font-medium text-gray-700">
          Aktenzeichen
        </label>
        <input
          id="aktenzeichen"
          type="text"
          value={aktenzeichen}
          onChange={(e) => setAktenzeichen(e.target.value)}
          className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#1e3a5f] focus:ring-1 focus:ring-[#1e3a5f] focus:outline-none"
          placeholder="z.B. 123 Cs 456/25"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="datum" className="mb-1 block text-sm font-medium text-gray-700">
            Verhandlungsdatum
          </label>
          <input
            id="datum"
            type="date"
            value={datum}
            onChange={(e) => setDatum(e.target.value)}
            className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#1e3a5f] focus:ring-1 focus:ring-[#1e3a5f] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="zeit" className="mb-1 block text-sm font-medium text-gray-700">
            Uhrzeit
          </label>
          <input
            id="zeit"
            type="time"
            value={zeit}
            onChange={(e) => setZeit(e.target.value)}
            className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#1e3a5f] focus:ring-1 focus:ring-[#1e3a5f] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="original_saal" className="mb-1 block text-sm font-medium text-gray-700">
            Bisheriger Saal *
          </label>
          <input
            id="original_saal"
            type="text"
            required
            value={originalSaal}
            onChange={(e) => setOriginalSaal(e.target.value)}
            className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#1e3a5f] focus:ring-1 focus:ring-[#1e3a5f] focus:outline-none"
            placeholder="z.B. Saal 101"
          />
        </div>
        <div>
          <label htmlFor="neuer_saal" className="mb-1 block text-sm font-medium text-gray-700">
            Neuer Saal *
          </label>
          <input
            id="neuer_saal"
            type="text"
            required
            value={neuerSaal}
            onChange={(e) => setNeuerSaal(e.target.value)}
            className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#1e3a5f] focus:ring-1 focus:ring-[#1e3a5f] focus:outline-none"
            placeholder="z.B. Saal 205"
          />
        </div>
      </div>

      <div>
        <label htmlFor="grund" className="mb-1 block text-sm font-medium text-gray-700">
          Grund (optional)
        </label>
        <textarea
          id="grund"
          value={grund}
          onChange={(e) => setGrund(e.target.value)}
          rows={3}
          className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#1e3a5f] focus:ring-1 focus:ring-[#1e3a5f] focus:outline-none"
          placeholder="z.B. Sanierungsarbeiten, Technikprobleme..."
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded bg-[#1e3a5f] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#16304f] disabled:opacity-50"
      >
        {submitting ? "Wird gespeichert..." : "Saalverlegung eintragen"}
      </button>
    </form>
  );
}
