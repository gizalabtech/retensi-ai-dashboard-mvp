"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { SAMPLE_CAMPAIGNS, sampleStats, type Campaign } from "@/data/campaigns";
import { nextStatus, type CampaignAction } from "@/lib/campaign-machine";

interface CampaignState {
  campaigns: Campaign[];
  apply: (id: string, action: CampaignAction, reason?: string) => void;
  saveMessage: (id: string, patch: Pick<Campaign, "message" | "sendAfterDays" | "sendTime">) => void;
  remove: (id: string) => void;
  reset: () => void;
}

/** Efek samping tiap aksi di data contoh. */
function transition(c: Campaign, action: CampaignAction, reason?: string): Campaign {
  const status = nextStatus(c.status, action);
  if (!status) return c;
  const next: Campaign = { ...c, status, editedAfterReject: false };
  if (action === "reject") next.rejection = { by: "admin", reason };
  else if (action === "metaReject") next.rejection = { by: "meta" };
  else next.rejection = undefined;
  if (action === "start") {
    next.stats = sampleStats(c.customers);
    next.result = { revenue: 0, cost: c.estimatedCost, transactions: 0, retentionCost: 0, retentionRate: 0 };
  }
  // Versi baru atau jadwal ulang dimulai tanpa statistik lama.
  if (status === "draft" || status === "metaReview" || action === "reactivate") {
    next.stats = undefined;
    next.result = undefined;
  }
  return next;
}

/** Simulasi di browser; BE menggantinya dengan panggilan API. */
export const useCampaignStore = create<CampaignState>()(
  persist(
    (set) => ({
      campaigns: SAMPLE_CAMPAIGNS,
      apply: (id, action, reason) =>
        set((s) => ({ campaigns: s.campaigns.map((c) => (c.id === id ? transition(c, action, reason) : c)) })),
      saveMessage: (id, patch) =>
        set((s) => ({
          campaigns: s.campaigns.map((c) =>
            c.id === id ? { ...c, ...patch, editedAfterReject: c.status === "rejected" } : c,
          ),
        })),
      remove: (id) => set((s) => ({ campaigns: s.campaigns.filter((c) => c.id !== id) })),
      reset: () => set({ campaigns: SAMPLE_CAMPAIGNS }),
    }),
    { name: "retensi-campaigns", skipHydration: true },
  ),
);
