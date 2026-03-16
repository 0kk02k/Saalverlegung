import { useState, useEffect, useCallback } from "react";
import pb from "../lib/pocketbase";

export interface Kommentar {
  id: string;
  created: string;
  saalverlegung_id: string;
  autor_id: string;
  text: string;
  expand?: {
    autor_id?: { id: string; name: string; rolle: string; reputation_score: number; bewertungen_count: number };
  };
}

export function useKommentare(saalverlegungId: string | undefined) {
  const [kommentare, setKommentare] = useState<Kommentar[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    if (!saalverlegungId) return;
    setLoading(true);
    setError("");
    try {
      const res = await pb.collection("kommentare").getList<Kommentar>(1, 50, {
        filter: `saalverlegung_id = "${saalverlegungId}"`,
        sort: "created",
        expand: "autor_id",
        requestKey: null,
      });
      setKommentare(res.items);
    } catch (err: unknown) {
      if (!(err as { isAbort?: boolean })?.isAbort) {
        setError("Fehler beim Laden der Kommentare.");
      }
    } finally {
      setLoading(false);
    }
  }, [saalverlegungId]);

  useEffect(() => {
    load();

    let isSubscribed = true;
    pb.collection("kommentare").subscribe<Kommentar>("*", (e) => {
      if (e.record.saalverlegung_id === saalverlegungId && e.action === "create" && isSubscribed) {
        pb.collection("kommentare").getOne<Kommentar>(e.record.id, { expand: "autor_id", requestKey: null })
          .then((rec) => {
            setKommentare((prev) => {
              if (prev.find(p => p.id === rec.id)) return prev;
              return [...prev, rec];
            });
          })
          .catch(() => {}); // ignore errors for expanding single real-time record
      }
    }).catch(() => {});

    return () => {
      isSubscribed = false;
      pb.collection("kommentare").unsubscribe("*");
    };
  }, [saalverlegungId, load]);

  const addKommentar = async (text: string) => {
    if (!pb.authStore.record?.id) throw new Error("Nicht eingeloggt");
    const record = await pb.collection("kommentare").create<Kommentar>({
      saalverlegung_id: saalverlegungId,
      autor_id: pb.authStore.record.id,
      text,
    });
    return record;
  };

  return { kommentare, loading, error, addKommentar };
}