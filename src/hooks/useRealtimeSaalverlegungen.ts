import { useEffect, useRef, useState } from "react";
import pb from "../lib/pocketbase";
import type { Saalverlegung } from "./useSaalverlegungen";

export interface RealtimeEvent {
  action: "create" | "update" | "delete";
  record: Saalverlegung;
}

export function useRealtimeSaalverlegungen(onEvent: (event: RealtimeEvent) => void) {
  const [connected, setConnected] = useState(false);
  const callbackRef = useRef(onEvent);
  callbackRef.current = onEvent;

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;

    pb.collection("saalverlegung").subscribe<Saalverlegung>("*", (e) => {
      callbackRef.current({ action: e.action as RealtimeEvent["action"], record: e.record });
    }).then((unsub) => {
      unsubscribe = unsub;
      setConnected(true);
    }).catch(() => {
      setConnected(false);
    });

    return () => {
      if (unsubscribe) unsubscribe();
      else pb.collection("saalverlegung").unsubscribe("*").catch(() => {});
      setConnected(false);
    };
  }, []);

  return { connected };
}
