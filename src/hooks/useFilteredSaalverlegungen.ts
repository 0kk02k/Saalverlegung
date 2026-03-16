import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import pb from "../lib/pocketbase";
import type { Saalverlegung } from "./useSaalverlegungen";

export interface FilterOptions {
  gerichtId: string;
  status: string;
  datumVon: string;
  datumBis: string;
  suche: string;
}

const EMPTY_FILTER: FilterOptions = {
  gerichtId: "",
  status: "",
  datumVon: "",
  datumBis: "",
  suche: "",
};

export function useFilteredSaalverlegungen() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [verlegungen, setVerlegungen] = useState<Saalverlegung[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const filter: FilterOptions = {
    gerichtId: searchParams.get("gericht") || "",
    status: searchParams.get("status") || "",
    datumVon: searchParams.get("von") || "",
    datumBis: searchParams.get("bis") || "",
    suche: searchParams.get("q") || "",
  };

  const load = useCallback(async () => {
    setLoading(true);
    setError("");

    const conditions: string[] = [];
    if (filter.gerichtId) conditions.push(`gericht_id = "${filter.gerichtId}"`);
    if (filter.status) conditions.push(`status = "${filter.status}"`);
    if (filter.datumVon) conditions.push(`verhandlungsdatum >= "${filter.datumVon}"`);
    if (filter.datumBis) conditions.push(`verhandlungsdatum <= "${filter.datumBis}"`);
    if (filter.suche) {
      const q = filter.suche.replace(/"/g, '\\"');
      conditions.push(`(aktenzeichen ~ "${q}" || gericht_name ~ "${q}" || original_saal ~ "${q}" || neuer_saal ~ "${q}" || grund ~ "${q}")`);
    }

    try {
      const res = await pb.collection("saalverlegung").getList<Saalverlegung>(1, 50, {
        filter: conditions.length > 0 ? conditions.join(" && ") : undefined,
        sort: "verhandlungsdatum,-created",
        expand: "autor",
        requestKey: null,
      });
      setVerlegungen(res.items);
    } catch (err: unknown) {
      if ((err as { isAbort?: boolean })?.isAbort) return;
      const message = err instanceof Error ? err.message : "Fehler beim Laden.";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [filter.gerichtId, filter.status, filter.datumVon, filter.datumBis, filter.suche]);

  useEffect(() => {
    load();
  }, [load]);

  function updateFilter(partial: Partial<FilterOptions>) {
    const next = { ...filter, ...partial };
    const params = new URLSearchParams();
    if (next.gerichtId) params.set("gericht", next.gerichtId);
    if (next.status) params.set("status", next.status);
    if (next.datumVon) params.set("von", next.datumVon);
    if (next.datumBis) params.set("bis", next.datumBis);
    if (next.suche) params.set("q", next.suche);
    setSearchParams(params, { replace: true });
  }

  function resetFilter() {
    setSearchParams({}, { replace: true });
  }

  return { verlegungen, loading, error, filter, updateFilter, resetFilter, reload: load };
}
