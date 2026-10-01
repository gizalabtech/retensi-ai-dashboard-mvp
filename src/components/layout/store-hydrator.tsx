"use client";

import { useEffect } from "react";
import { useWorkspaceStore } from "@/store/workspace";

/** Memulihkan state workspace dari localStorage setelah mount (hindari mismatch SSR). */
export function StoreHydrator() {
  useEffect(() => {
    void useWorkspaceStore.persist.rehydrate();
  }, []);
  return null;
}
