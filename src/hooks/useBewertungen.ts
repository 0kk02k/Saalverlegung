import { useCallback, useEffect, useState } from "react";
import pb from "../lib/pocketbase";

export interface Bewertung {
  id: string;
  created: string;
  bewerter: string;
  bewerteter: string;
  wert: number;
  kommentar: string;
  expand?: {
    bewerter?: { id: string; name: string; rolle: string };
  };
}

export function useBewertungen(userId: string | undefined) {
  const [bewertungen, setBewertungen] = useState<Bewertung[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [eigene, setEigene] = useState<Bewertung | null>(null);

  const load = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    setError("");
    try {
      const res = await pb.collection("bewertungen").getList<Bewertung>(1, 100, {
        filter: `bewerteter = "${userId}"`,
        sort: "-created",
        expand: "bewerter",
        requestKey: null,
      });
      setBewertungen(res.items);
    } catch (err: unknown) {
      if (!(err as { isAbort?: boolean })?.isAbort) {
        setError("Bewertungen konnten nicht geladen werden.");
      }
    } finally {
      setLoading(false);
    }
  }, [userId]);

  const checkEigene = useCallback(async (bewerterId: string) => {
    if (!userId || !bewerterId) return;
    try {
      const res = await pb.collection("bewertungen").getList<Bewertung>(1, 1, {
        filter: `bewerter = "${bewerterId}" && bewerteter = "${userId}"`,
        requestKey: null,
      });
      setEigene(res.items[0] || null);
    } catch {
      setEigene(null);
    }
  }, [userId]);

  useEffect(() => {
    load();
  }, [load]);

  async function submit(bewerterId: string, wert: number, kommentar: string) {
    if (eigene) {
      await pb.collection("bewertungen").update(eigene.id, { wert, kommentar });
    } else {
      await pb.collection("bewertungen").create({
        bewerter: bewerterId,
        bewerteter: userId,
        wert,
        kommentar,
      });
    }
    await load();
    await updateReputation();
  }

  async function updateReputation() {
    if (!userId) return;
    const all = await pb.collection("bewertungen").getFullList<Bewertung>({
      filter: `bewerteter = "${userId}"`,
      requestKey: null,
    });
    const count = all.length;
    const avg = count > 0 ? all.reduce((sum, b) => sum + b.wert, 0) / count : 0;
    try {
      await pb.collection("users").update(userId, {
        reputation_score: Math.round(avg * 10) / 10,
        bewertungen_count: count,
      });
    } catch {
      // User kann ggf. nicht andere Profile updaten -- wird spaeter via Hook geloest
    }
  }

  return { bewertungen, loading, error, eigene, checkEigene, submit };
}
