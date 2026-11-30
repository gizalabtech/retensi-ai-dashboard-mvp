"use client";

import { useEffect } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { PosId } from "@/data/data-sources";

export interface UploadedFile {
  id: string;
  name: string;
  size: number;
}

interface DataSourceState {
  connectedPos: PosId[];
  files: UploadedFile[];
  connect: (id: PosId) => void;
  disconnect: (id: PosId) => void;
  addFile: (file: UploadedFile) => void;
  removeFile: (id: string) => void;
}

/**
 * Simulasi status koneksi data (disimpan di browser) supaya alur bisa didemokan.
 * Tidak ada file atau kredensial yang dikirim; BE mengganti aksi ini dengan panggilan API.
 */
export const useDataSourceStore = create<DataSourceState>()(
  persist(
    (set) => ({
      connectedPos: [],
      files: [],
      connect: (id) =>
        set((s) => (s.connectedPos.includes(id) ? s : { connectedPos: [...s.connectedPos, id] })),
      disconnect: (id) => set((s) => ({ connectedPos: s.connectedPos.filter((p) => p !== id) })),
      addFile: (file) => set((s) => ({ files: [...s.files, file] })),
      removeFile: (id) => set((s) => ({ files: s.files.filter((f) => f.id !== id) })),
    }),
    { name: "retensi-data-source", skipHydration: true },
  ),
);

/** Memulihkan state dari localStorage setelah mount (hindari mismatch SSR). */
export function useHydrateDataSource() {
  useEffect(() => {
    void useDataSourceStore.persist.rehydrate();
  }, []);
}
