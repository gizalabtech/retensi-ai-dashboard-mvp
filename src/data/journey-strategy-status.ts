// Status campaign per strategi di drawer segmen (Customer Journey 2) dan progres "running dari total"
// di daftar segmen. Dummy: diturunkan dari data yang sudah ada supaya konsisten dengan Overview
// (`activeCampaigns`) dan riwayat campaign (`journey-results.ts`). Nanti datang dari data campaign asli.

import type { SegmentResults } from "@/data/journey-results";
import type { SegmentStatV2 } from "@/data/overview-v2";

export type StrategyState = "notStarted" | "running" | "completed";

export interface StrategyStatus {
  state: StrategyState;
  /** Running: jumlah campaign berjalan. Completed: jumlah campaign selesai. */
  campaigns: number;
  /** Pesan terkirim dari campaign yang sedang berjalan (hanya untuk Running). */
  sent: number;
}

/** Campaign berjalan dari total campaign segmen ini (dibuat sampai saat ini). */
export function getCampaignProgress(stat: SegmentStatV2, results: SegmentResults) {
  return { running: stat.activeCampaigns, total: results.campaigns.length };
}

/**
 * Aturan dummy: strategi pertama sudah selesai, kedua sedang berjalan bila segmen punya campaign aktif
 * (kalau tidak, ikut selesai), ketiga belum dimulai. Strategi dijalankan satu per satu oleh user.
 */
export function getStrategyStatuses(
  stat: SegmentStatV2,
  results: SegmentResults,
  tacticCount: number,
): StrategyStatus[] {
  const runningSent = results.campaigns.find((c) => c.running)?.sent ?? 0;
  return Array.from({ length: tacticCount }, (_, i): StrategyStatus => {
    const done = results.strategies[i]?.campaigns ?? 1;
    if (i === tacticCount - 1) return { state: "notStarted", campaigns: 0, sent: 0 };
    if (i === 1 && stat.activeCampaigns > 0) return { state: "running", campaigns: stat.activeCampaigns, sent: runningSent };
    return { state: "completed", campaigns: done, sent: 0 };
  });
}
