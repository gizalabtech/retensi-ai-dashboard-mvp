"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { isValidPhone, SAMPLE_TRANSACTIONS } from "@/data/transactions";

interface TransactionState {
  /** Perbaikan nomor telepon per id baris. */
  fixes: Record<string, string>;
  fixPhone: (id: string, phone: string) => void;
}

export const useTransactionStore = create<TransactionState>()(
  persist(
    (set) => ({
      fixes: {},
      fixPhone: (id, phone) => set((s) => ({ fixes: { ...s.fixes, [id]: phone.trim() } })),
    }),
    { name: "retensi-transactions", skipHydration: true },
  ),
);

export function splitTransactions(fixes: Record<string, string>) {
  const rows = SAMPLE_TRANSACTIONS.map((t) => (fixes[t.id] ? { ...t, phone: fixes[t.id] } : t));
  return {
    clean: rows.filter((t) => isValidPhone(t.phone)),
    dirty: rows.filter((t) => !isValidPhone(t.phone)),
    total: rows.length,
  };
}
