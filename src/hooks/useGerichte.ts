import { useCallback, useEffect, useState } from "react";
import pb from "../lib/pocketbase";
import { GERICHTE as FALLBACK_GERICHTE, type Gericht } from "../data/gerichte-seed";

export interface GerichtRecord {
  id: string;
  gericht_id: string;
  name: string;
  typ: Gericht["typ"];
  adresse: string;
  plz: string;
  stadtteil: string;
  aktiv: boolean;
}

export function useGerichte() {
  const [gerichte, setGerichte] = useState<GerichtRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await pb.collection("gerichte").getList<GerichtRecord>(1, 100, {
        sort: "name",
        filter: 'aktiv = true',
        requestKey: null,
      });
      if (res.items.length > 0) {
        setGerichte(res.items);
      } else {
        setGerichte(fallbackToLocal());
      }
    } catch {
      setGerichte(fallbackToLocal());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { gerichte, loading };
}

function fallbackToLocal(): GerichtRecord[] {
  return FALLBACK_GERICHTE.map((g) => ({
    id: g.id,
    gericht_id: g.id,
    name: g.name,
    typ: g.typ,
    adresse: g.adresse,
    plz: g.plz,
    stadtteil: g.stadtteil,
    aktiv: true,
  }));
}
