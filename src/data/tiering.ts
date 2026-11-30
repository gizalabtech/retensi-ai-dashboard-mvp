import type { RfmSegmentId } from "@/lib/rfm-segments";

/** Aturan tiering RFM dan batas promo. Perhitungan segmen dilakukan BE memakai aturan ini. */
export type Comparator = "less" | "more";

export interface TierRule {
  score: 1 | 2 | 3 | 4 | 5;
  description: string;
  recencyDays: string;
  recencyOp: Comparator;
  frequency: string;
  frequencyOp: Comparator;
  monetary: string;
  monetaryOp: Comparator;
}

export type PromoLimits = Record<RfmSegmentId, string>;

const rule = (
  score: TierRule["score"],
  description: string,
  recencyDays: string,
  frequency: string,
  monetary: string,
  recencyOp: Comparator = "less",
): TierRule => ({
  score,
  description,
  recencyDays,
  recencyOp,
  frequency,
  frequencyOp: "more",
  monetary,
  monetaryOp: "more",
});

export const SUGGESTED_TIERS: TierRule[] = [
  rule(5, "Most loyal customers who buy often and spend a lot.", "30", "5", "1000000"),
  rule(4, "Loyal customers who shop regularly.", "60", "3", "500000"),
  rule(3, "Newer customers with potential to become loyal.", "90", "2", "250000"),
  rule(2, "Customers who have just made their first purchase.", "180", "1", "100000"),
  rule(1, "Customers who rarely buy and need attention.", "180", "1", "0", "more"),
];

export const SUGGESTED_PROMO: PromoLimits = {
  champions: "0",
  loyal: "5",
  potentialLoyalist: "15",
  newCustomers: "20",
  promising: "25",
  needsAttention: "30",
  aboutToSleep: "35",
  atRisk: "40",
  hibernating: "50",
};

/** Contoh [jumlah transaksi, penjualan] per segmen untuk tabel Promo governance. */
export const SEGMENT_SALES: Record<RfmSegmentId, [number, number]> = {
  champions: [520, 124_800_000],
  loyal: [488, 97_600_000],
  potentialLoyalist: [152, 41_800_000],
  newCustomers: [52, 27_000_000],
  promising: [88, 28_000_000],
  needsAttention: [96, 35_250_000],
  aboutToSleep: [78, 31_200_000],
  atRisk: [66, 26_950_000],
  hibernating: [48, 6_600_000],
};

const whole = (v: string) => /^\d+$/.test(v);

export const tierErrors = (tiers: TierRule[]) =>
  tiers.flatMap((t) =>
    (["recencyDays", "frequency", "monetary"] as const)
      .filter((k) => !whole(t[k]))
      .map((k) => `${t.score}.${k}`),
  );

export const promoErrors = (promo: PromoLimits) =>
  Object.entries(promo)
    .filter(([, v]) => !whole(v) || Number(v) > 100)
    .map(([k]) => k);
