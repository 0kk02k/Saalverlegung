import { useCallback, useEffect, useState } from "react";
import pb from "../lib/pocketbase";
import type { Saalverlegung } from "./useSaalverlegungen";

export function useCalendarVerlegungen(
  year: number,
  month: number,
  filterOptions?: { gerichtId?: string; status?: string; suche?: string }
) {
  const [entries, setEntries] = useState<Map<string, number>>(new Map());
  const [loading, setLoading] = useState(true);

  // Use JSON.stringify to ensure dependencies are stable when passing object as prop
  const filterStr = JSON.stringify(filterOptions);

  const load = useCallback(async () => {
    setLoading(true);
    const startDate = `${year}-${String(month).padStart(2, "0")}-01`;
    const lastDay = new Date(year, month, 0).getDate();
    const endDate = `${year}-${String(month).padStart(2, "0")}-${String(lastDay).padStart(2, "0")}`;

    const conditions: string[] = [];
    conditions.push(`verhandlungsdatum >= "${startDate}"`);
    conditions.push(`verhandlungsdatum <= "${endDate}"`);

    const parsedOptions = filterStr ? JSON.parse(filterStr) : {};
    
    if (parsedOptions.gerichtId) {
      conditions.push(`gericht_id = "${parsedOptions.gerichtId}"`);
    }
    if (parsedOptions.status) {
      conditions.push(`status = "${parsedOptions.status}"`);
    }
    if (parsedOptions.suche) {
      const q = parsedOptions.suche.replace(/"/g, '\\"');
      conditions.push(`(aktenzeichen ~ "${q}" || gericht_name ~ "${q}" || original_saal ~ "${q}" || neuer_saal ~ "${q}" || grund ~ "${q}")`);
    }

    try {
      const res = await pb.collection("saalverlegung").getList<Saalverlegung>(1, 200, {
        filter: conditions.join(" && "),
        fields: "id,verhandlungsdatum",
        requestKey: null,
      });

      const map = new Map<string, number>();
      for (const item of res.items) {
        if (item.verhandlungsdatum) {
          const count = map.get(item.verhandlungsdatum) || 0;
          map.set(item.verhandlungsdatum, count + 1);
        }
      }
      setEntries(map);
    } catch (err: unknown) {
      if (!(err as { isAbort?: boolean })?.isAbort) {
        setEntries(new Map());
      }
    } finally {
      setLoading(false);
    }
  }, [year, month, filterStr]);

  useEffect(() => {
    load();
  }, [load]);

  return { entries, loading };
}
