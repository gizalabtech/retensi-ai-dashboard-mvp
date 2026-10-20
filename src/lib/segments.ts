import type { SegmentIdV2 } from "@/data/overview-v2";

/** Urutan 9 segmen RFM (grid 3×3 dan rail Journeys). Enam pertama = Active, tiga terakhir = Churn. */
export const SEGMENT_ORDER: SegmentIdV2[] = [
  "champion",
  "loyal",
  "potentialLoyalist",
  "newCustomer",
  "promising",
  "needAttention",
  "aboutToSleep",
  "atRisk",
  "hibernating",
];

/** Segmen churn: jumlah customer naik = buruk (warna perubahan dibalik). */
export const RISK_SEGMENTS: SegmentIdV2[] = ["aboutToSleep", "atRisk", "hibernating"];

export const isRiskSegment = (id: SegmentIdV2) => RISK_SEGMENTS.includes(id);

/** Warna aksen per segmen: hijau (sehat) → biru (baru) → oranye (perlu perhatian) → merah (berisiko). */
export const SEGMENT_ACCENT: Record<SegmentIdV2, string> = {
  champion: "bg-green-600",
  loyal: "bg-green-500",
  potentialLoyalist: "bg-green-400",
  newCustomer: "bg-blue-500",
  promising: "bg-orange-400",
  needAttention: "bg-orange-500",
  aboutToSleep: "bg-red-400",
  atRisk: "bg-red-500",
  hibernating: "bg-red-700",
};

/** Latar kartu: rona tipis sesuai kelompok warna segmen. */
export const SEGMENT_TINT: Record<SegmentIdV2, string> = {
  champion: "bg-green-500/4",
  loyal: "bg-green-500/4",
  potentialLoyalist: "bg-green-500/4",
  newCustomer: "bg-blue-500/4",
  promising: "bg-orange-400/4",
  needAttention: "bg-orange-400/4",
  aboutToSleep: "bg-red-600/4",
  atRisk: "bg-red-600/4",
  hibernating: "bg-red-600/4",
};

/** Badge kelompok (Active/Churn group): rona 12% dari warna kelompok segmen. */
export const SEGMENT_BADGE: Record<SegmentIdV2, string> = {
  champion: "bg-green-500/12",
  loyal: "bg-green-500/12",
  potentialLoyalist: "bg-green-500/12",
  newCustomer: "bg-blue-500/12",
  promising: "bg-orange-500/12",
  needAttention: "bg-orange-500/12",
  aboutToSleep: "bg-red-600/12",
  atRisk: "bg-red-600/12",
  hibernating: "bg-red-600/12",
};

/** Pill porsi database di kartu segmen Overview: lime brand untuk hijau/biru, rona kelompok untuk sisanya. */
export const SEGMENT_SHARE_PILL: Record<SegmentIdV2, string> = {
  champion: "bg-brand-tertiary-subtle",
  loyal: "bg-brand-tertiary-subtle",
  potentialLoyalist: "bg-brand-tertiary-subtle",
  newCustomer: "bg-brand-tertiary-subtle",
  promising: "bg-orange-400/12",
  needAttention: "bg-orange-400/12",
  aboutToSleep: "bg-red-600/12",
  atRisk: "bg-red-600/12",
  hibernating: "bg-red-600/12",
};

/** Warna isi chart (donut/bar) per segmen: variabel tema Tailwind yang sama dengan `SEGMENT_ACCENT`. */
export const SEGMENT_FILL: Record<SegmentIdV2, string> = {
  champion: "var(--color-green-600)",
  loyal: "var(--color-green-500)",
  potentialLoyalist: "var(--color-green-400)",
  newCustomer: "var(--color-blue-500)",
  promising: "var(--color-orange-400)",
  needAttention: "var(--color-orange-500)",
  aboutToSleep: "var(--color-red-400)",
  atRisk: "var(--color-red-500)",
  hibernating: "var(--color-red-700)",
};
