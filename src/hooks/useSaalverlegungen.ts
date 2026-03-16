import { useCallback, useEffect, useState } from "react";
import pb from "../lib/pocketbase";

export interface Saalverlegung {
  id: string;
  created: string;
  gericht_name: string;
  gericht_id: string;
  autor: string;
  aktenzeichen: string;
  original_saal: string;
  neuer_saal: string;
  verhandlungsdatum: string;
  verhandlungszeit: string;
  grund: string;
  status: string;
  expand?: {
    autor?: { id: string; name: string; rolle: string; reputation_score: number; bewertungen_count: number };
  };
}

export interface SaalverlegungInput {
  gericht_name: string;
  gericht_id: string;
  autor: string;
  aktenzeichen: string;
  original_saal: string;
  neuer_saal: string;
  verhandlungsdatum: string;
  verhandlungszeit: string;
  grund: string;
  status: string;
}

export function useSaalverlegungen() {
  const [verlegungen, setVerlegungen] = useState<Saalverlegung[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await pb.collection("saalverlegung").getList<Saalverlegung>(1, 50, {
        sort: "-created",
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
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function create(data: SaalverlegungInput) {
    const record = await pb.collection("saalverlegung").create<Saalverlegung>(data, {
      expand: "autor",
    });
    setVerlegungen((prev) => [record, ...prev]);
    return record;
  }

  return { verlegungen, loading, error, reload: load, create };
}
