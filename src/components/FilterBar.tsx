import { useGerichte } from "../hooks/useGerichte";
import { GERICHT_TYP_LABELS } from "../data/gerichte-seed";
import type { FilterOptions } from "../hooks/useFilteredSaalverlegungen";

interface FilterBarProps {
  filter: FilterOptions;
  onChange: (partial: Partial<FilterOptions>) => void;
  onReset: () => void;
}

export default function FilterBar({ filter, onChange, onReset }: FilterBarProps) {
  const { gerichte } = useGerichte();

  const grouped = gerichte.reduce<Record<string, typeof gerichte>>((acc, g) => {
    const label = GERICHT_TYP_LABELS[g.typ] || g.typ;
    if (!acc[label]) acc[label] = [];
    acc[label].push(g);
    return acc;
  }, {});

  const hasActiveFilter = filter.gerichtId || filter.status || filter.datumVon || filter.datumBis || filter.suche;

  return (
    <div className="mb-6 rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <div className="mb-3">
        <input
          type="text"
          placeholder="Suche nach Aktenzeichen, Gericht, Saal, Grund..."
          value={filter.suche}
          onChange={(e) => onChange({ suche: e.target.value })}
          className="w-full rounded border border-gray-300 px-3 py-1.5 text-sm focus:border-[#1e3a5f] focus:ring-1 focus:ring-[#1e3a5f] focus:outline-none"
        />
      </div>
      <div className="flex flex-wrap items-end gap-4">
        <div className="min-w-[200px] flex-1">
          <label htmlFor="filter-gericht" className="mb-1 block text-xs font-medium text-gray-500">
            Gericht
          </label>
          <select
            id="filter-gericht"
            value={filter.gerichtId}
            onChange={(e) => onChange({ gerichtId: e.target.value })}
            className="w-full rounded border border-gray-300 px-3 py-1.5 text-sm focus:border-[#1e3a5f] focus:ring-1 focus:ring-[#1e3a5f] focus:outline-none"
          >
            <option value="">Alle Gerichte</option>
            {Object.entries(grouped).map(([label, items]) => (
              <optgroup key={label} label={label}>
                {items.map((g) => (
                  <option key={g.gericht_id} value={g.gericht_id}>
                    {g.name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>

        <div className="min-w-[120px]">
          <label htmlFor="filter-status" className="mb-1 block text-xs font-medium text-gray-500">
            Status
          </label>
          <select
            id="filter-status"
            value={filter.status}
            onChange={(e) => onChange({ status: e.target.value })}
            className="w-full rounded border border-gray-300 px-3 py-1.5 text-sm focus:border-[#1e3a5f] focus:ring-1 focus:ring-[#1e3a5f] focus:outline-none"
          >
            <option value="">Alle</option>
            <option value="aktiv">Aktiv</option>
            <option value="aufgehoben">Aufgehoben</option>
            <option value="abgelaufen">Abgelaufen</option>
          </select>
        </div>

        <div className="min-w-[140px]">
          <label htmlFor="filter-datum-von" className="mb-1 block text-xs font-medium text-gray-500">
            Datum von
          </label>
          <input
            id="filter-datum-von"
            type="date"
            value={filter.datumVon}
            onChange={(e) => onChange({ datumVon: e.target.value })}
            className="w-full rounded border border-gray-300 px-3 py-1.5 text-sm focus:border-[#1e3a5f] focus:ring-1 focus:ring-[#1e3a5f] focus:outline-none"
          />
        </div>

        <div className="min-w-[140px]">
          <label htmlFor="filter-datum-bis" className="mb-1 block text-xs font-medium text-gray-500">
            Datum bis
          </label>
          <input
            id="filter-datum-bis"
            type="date"
            value={filter.datumBis}
            onChange={(e) => onChange({ datumBis: e.target.value })}
            className="w-full rounded border border-gray-300 px-3 py-1.5 text-sm focus:border-[#1e3a5f] focus:ring-1 focus:ring-[#1e3a5f] focus:outline-none"
          />
        </div>

        {hasActiveFilter && (
          <button
            type="button"
            onClick={onReset}
            className="rounded border border-gray-300 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50"
          >
            Filter zurücksetzen
          </button>
        )}
      </div>
    </div>
  );
}
