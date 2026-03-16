import { useGerichte, type GerichtRecord } from "../hooks/useGerichte";
import { GERICHT_TYP_LABELS } from "../data/gerichte-seed";

interface GerichtSelectProps {
  value: string;
  onChange: (gerichtId: string, gericht: GerichtRecord | undefined) => void;
  required?: boolean;
  id?: string;
}

export default function GerichtSelect({ value, onChange, required, id = "gericht" }: GerichtSelectProps) {
  const { gerichte, loading } = useGerichte();

  const grouped = gerichte.reduce<Record<string, GerichtRecord[]>>((acc, g) => {
    const label = GERICHT_TYP_LABELS[g.typ] || g.typ;
    if (!acc[label]) acc[label] = [];
    acc[label].push(g);
    return acc;
  }, {});

  return (
    <select
      id={id}
      required={required}
      value={value}
      onChange={(e) => {
        const selected = gerichte.find((g) => g.gericht_id === e.target.value);
        onChange(e.target.value, selected);
      }}
      disabled={loading}
      className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#1e3a5f] focus:ring-1 focus:ring-[#1e3a5f] focus:outline-none disabled:opacity-50"
    >
      <option value="">{loading ? "Gerichte laden..." : "Gericht auswählen..."}</option>
      {Object.entries(grouped).map(([label, items]) => (
        <optgroup key={label} label={label}>
          {items.map((g) => (
            <option key={g.gericht_id} value={g.gericht_id}>
              {g.name} — {g.adresse}
            </option>
          ))}
        </optgroup>
      ))}
    </select>
  );
}
