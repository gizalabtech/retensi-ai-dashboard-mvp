"use client";

import { useEffect, useState } from "react";

interface Persisted {
  persist: { rehydrate: () => void | Promise<void> };
}

/** Memulihkan store dari localStorage setelah mount; true setelah selesai. */
export function useHydrated(...stores: Persisted[]) {
  const [ready, setReady] = useState(false);
  // Daftar store tetap untuk tiap pemanggil, jadi cukup disimpan sekali.
  const [list] = useState(stores);
  useEffect(() => {
    let alive = true;
    void Promise.all(list.map((s) => s.persist.rehydrate())).then(() => {
      if (alive) setReady(true);
    });
    return () => {
      alive = false;
    };
  }, [list]);
  return ready;
}
