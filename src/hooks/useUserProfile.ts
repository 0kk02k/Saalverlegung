import { useCallback, useEffect, useState } from "react";
import pb from "../lib/pocketbase";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  rolle: string;
  kanzlei: string;
  reputation_score: number;
  bewertungen_count: number;
  created: string;
}

export function useUserProfile(userId: string | undefined) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    setError("");
    try {
      const record = await pb.collection("users").getOne<UserProfile>(userId, { requestKey: null });
      setProfile(record);
    } catch {
      setError("Profil konnte nicht geladen werden.");
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    load();
  }, [load]);

  return { profile, loading, error, reload: load };
}
