// Fixture untuk halaman Overview baru (layout dari sheet "Dashboard").
// Terpisah dari `overview.ts` supaya Overview lama tidak tersentuh.

import type { Usage } from "@/data/plans";
import { daysBetween, DUMMY_TODAY, type DateRange } from "@/lib/date-range";

export type SegmentIdV2 =
  | "champion"
  | "loyal"
  | "potentialLoyalist"
  | "newCustomer"
  | "promising"
  | "needAttention"
  | "aboutToSleep"
  | "atRisk"
  | "hibernating";

/**
 * Nilai metrik dan perubahannya dibanding rentang sebelumnya (panjang sama).
 * Satuan delta: persen untuk jumlah/uang, poin persentase untuk rasio (ditandai di komentar tiap field).
 */
export interface Metric {
  value: number;
  delta: number;
}

export interface SegmentStatV2 {
  id: SegmentIdV2;
  customers: number;
  /** Perubahan jumlah customer vs rentang sebelumnya (%). */
  delta: number;
  /** Persen dari total database. */
  share: number;
  /** Rata-rata nilai transaksi (Rp). */
  avgTrx: number;
  /** Kontribusi ke total sales (%). Seluruh segmen berjumlah 100. */
  salesContribution: number;
  /** Jumlah campaign yang sedang berjalan untuk segmen ini. Totalnya sama dengan Active Campaigns di Overview. */
  activeCampaigns: number;
}

export type RecommendationKindV2 = "winback" | "repeatOrder" | "csat";

export interface RecommendationV2 {
  id: string;
  kind: RecommendationKindV2;
  segment: SegmentIdV2;
  customers: number;
  /** Rp. Jumlah customer × rata-rata transaksi segmen (angka fakta, bukan prediksi hasil). */
  segmentValue: number;
}

export interface OverviewV2Data {
  /** Waktu sinkron terakhir (ISO 8601). */
  syncedAt: string;
  // Kondisi database pada akhir rentang (snapshot).
  totalDatabase: Metric;
  activeCustomer: Metric;
  churnCustomer: Metric;
  /** Rp. Lifetime, rata-rata per customer. */
  clv: Metric;
  // Mengikuti rentang waktu.
  /** Rp */
  potentialRetentionSales: Metric;
  /** Rp */
  retentionSales: Metric;
  /** Rp */
  churnRisk: Metric;
  /** Persen = Active Customer ÷ Total Database; delta dalam poin. */
  retentionRate: Metric;
  totalCampaign: Metric;
  /** Jumlah campaign (dari `totalCampaign`) yang mencapai target Retention Sales-nya. */
  campaignsSucceeded: number;
  /** Persen = campaignsSucceeded ÷ totalCampaign; delta dalam poin. */
  campaignSuccessRate: Metric;
  /** Persen; delta dalam poin. */
  repeatOrderRate: Metric;
  /** Hari */
  avgRepeatOrderPeriod: Metric;
  /** Rp. Retention Sales yang berasal dari campaign (bagian dari `retentionSales`). */
  campaignRetentionSales: Metric;
  /** Persen dari total Retention Sales yang berasal dari campaign. */
  campaignShare: number;
  /** Pemakaian kuota paket. `contacts` = jumlah customer di database. */
  /** Campaign yang sedang berjalan (status `running`). */
  activeCampaigns: ActiveCampaigns;
  segments: SegmentStatV2[];
  /** Rekomendasi aksi (Next best action), berdasarkan kondisi segmen saat ini. */
  recommendations: RecommendationV2[];
}

export type ActiveCampaignGoal = "winback" | "repeatOrder" | "crossSell" | "csat";

/** Hasil sementara: tujuan sales diukur dari Retention Sales, non-sales dari metriknya sendiri. */
export type ActiveCampaignResult =
  | { kind: "retentionSales"; value: number }
  | { kind: "responseRate"; value: number };

export interface ActiveCampaign {
  id: string;
  name: string;
  goal: ActiveCampaignGoal;
  /** Jumlah pesan terkirim sejauh ini. */
  sent: number;
  /** Ukuran audiens (target pesan). */
  audience: number;
  result: ActiveCampaignResult;
}

export interface ActiveCampaigns {
  /** Jumlah semua campaign yang sedang berjalan (daftar `items` hanya yang teratas). */
  total: number;
  items: ActiveCampaign[];
}

export interface OverviewV2Repository {
  get(businessId: string, range: DateRange): OverviewV2Data;
}

/**
 * Urutan sama dengan grid 3x3 di sheet. Enam segmen pertama dihitung sebagai
 * Active Customer, tiga terakhir (baris merah) sebagai Churn Customer.
 * Jumlah customer total 100.000 dan kontribusi sales total 100%.
 */
const SEGMENT_BASE: Array<{
  id: SegmentIdV2;
  customers: number;
  avgTrx: number;
  salesContribution: number;
  activeCampaigns: number;
}> = [
  { id: "champion", customers: 10_000, avgTrx: 2_744_000, salesContribution: 28, activeCampaigns: 1 },
  { id: "loyal", customers: 14_000, avgTrx: 1_540_000, salesContribution: 22, activeCampaigns: 1 },
  { id: "potentialLoyalist", customers: 11_000, avgTrx: 980_000, salesContribution: 11, activeCampaigns: 1 },
  { id: "newCustomer", customers: 15_000, avgTrx: 457_000, salesContribution: 7, activeCampaigns: 0 },
  { id: "promising", customers: 10_000, avgTrx: 490_000, salesContribution: 5, activeCampaigns: 0 },
  { id: "needAttention", customers: 10_000, avgTrx: 882_000, salesContribution: 9, activeCampaigns: 1 },
  { id: "aboutToSleep", customers: 9_000, avgTrx: 762_000, salesContribution: 7, activeCampaigns: 0 },
  { id: "atRisk", customers: 10_000, avgTrx: 686_000, salesContribution: 7, activeCampaigns: 1 },
  { id: "hibernating", customers: 11_000, avgTrx: 356_000, salesContribution: 4, activeCampaigns: 0 },
];

const ACTIVE_COUNT = 6;

/** Skala terhadap bisnis basis (100.000 customer). */
const SCALE: Record<string, number> = {
  b_optik: 1,
  b_glow: 0.08,
  b_senja: 3.2,
};

/** Angka sheet dianggap nilai untuk rentang 30 hari; rentang lain diskalakan. */
const BASE_DAYS = 30;
/** Rentang >1 tahun tidak menambah skala lagi (supaya custom range tidak ngawur). */
const MAX_SCALE_DAYS = 365;

/** Pesan AI terpakai per bisnis (bulan berjalan). Starter tidak punya AI Engine. */
const AI_MESSAGES_USED: Record<string, number> = {
  b_optik: 31_420,
  b_glow: 0,
  b_senja: 214_300,
};

/** 48 dari 104 campaign mencapai target pada rentang 30 hari (46,15%). */
const SUCCESS_RATE_BASE = (48 / 104) * 100;

/** Porsi Retention Sales yang berasal dari campaign (dummy). */
const CAMPAIGN_SHARE = 39;

const roundThousand = (n: number) => Math.round(n / 1000) * 1000;

/** Pseudo-acak deterministik 0..1 dari string (FNV-1a). */
function seeded(key: string) {
  let h = 2166136261;
  for (let i = 0; i < key.length; i++) {
    h ^= key.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 10_000) / 10_000;
}

/** Delta dummy: besarnya antara `min` dan `max`, arah naik/turun bergantian (condong naik). */
function makeDelta(seed: string, min: number, max: number) {
  const magnitude = min + seeded(`${seed}:m`) * (max - min);
  const sign = seeded(`${seed}:s`) < 0.6 ? 1 : -1;
  return Math.round(sign * magnitude * 10) / 10;
}

/** Tiga aksi teratas: winback untuk At Risk, repeat order untuk Promising, survei untuk Need Attention. */
function recommendationsFor(segments: SegmentStatV2[]): RecommendationV2[] {
  const byId = Object.fromEntries(segments.map((s) => [s.id, s])) as Record<SegmentIdV2, SegmentStatV2>;
  const make = (id: string, kind: RecommendationKindV2, segment: SegmentIdV2): RecommendationV2 => ({
    id,
    kind,
    segment,
    customers: byId[segment].customers,
    segmentValue: roundThousand(byId[segment].customers * byId[segment].avgTrx),
  });
  return [
    make("r1", "winback", "atRisk"),
    make("r2", "repeatOrder", "promising"),
    make("r3", "csat", "needAttention"),
  ];
}

/** Tiga campaign berjalan teratas (dummy), audiens diskalakan sesuai ukuran bisnis. */
function activeCampaignsFor(scale: number, total: number): ActiveCampaigns {
  const n = (v: number) => Math.max(1, Math.round(v * scale));
  return {
    total,
    items: [
      {
        id: "c_winback_oct",
        name: "Winback At Risk Oktober",
        goal: "winback",
        sent: n(1_840),
        audience: n(2_000),
        result: { kind: "retentionSales", value: roundThousand(48_600_000 * scale) },
      },
      {
        id: "c_repeat_softlens",
        name: "Repeat order softlens harian",
        goal: "repeatOrder",
        sent: n(3_200),
        audience: n(3_200),
        result: { kind: "retentionSales", value: roundThousand(72_150_000 * scale) },
      },
      {
        id: "c_csat_attention",
        name: "Survei kepuasan Need Attention",
        goal: "csat",
        sent: n(2_100),
        audience: n(3_500),
        result: { kind: "retentionSales", value: roundThousand(31_325_000 * scale) },
      },
    ],
  };
}

/**
 * Pemakaian kuota paket per bisnis (ditampilkan di kartu paket sidebar).
 * Kontak CDP terpakai = Total Database (jumlah customer saat ini).
 */
export const usageRepository = {
  get(businessId: string): Usage {
    const scale = SCALE[businessId] ?? 1;
    const contacts = SEGMENT_BASE.reduce((sum, s) => sum + Math.round(s.customers * scale), 0);
    return { contacts, aiMessages: AI_MESSAGES_USED[businessId] ?? 0 };
  },
};

export const overviewV2Repository: OverviewV2Repository = {
  get(businessId, range) {
    const scale = SCALE[businessId] ?? 1;
    const days = daysBetween(range.from, range.to);
    const periodScale = (Math.min(days, MAX_SCALE_DAYS) / BASE_DAYS) * scale;
    const key = `${businessId}|${range.from}|${range.to}`;
    const d = (metric: string, min: number, max: number) => makeDelta(`${key}|${metric}`, min, max);
    /** Rasio ikut berubah tipis antar rentang, kecuali rentang 30 hari yang memakai angka sheet persis. */
    const rate = (metric: string, base: number) =>
      days === BASE_DAYS
        ? base
        : Math.round((base + (seeded(`${key}|${metric}:v`) - 0.5) * 4) * 100) / 100;

    const counts = SEGMENT_BASE.map((s) => Math.round(s.customers * scale));
    const totalDatabase = counts.reduce((a, b) => a + b, 0);
    const activeCustomer = counts.slice(0, ACTIVE_COUNT).reduce((a, b) => a + b, 0);

    const segments: SegmentStatV2[] = SEGMENT_BASE.map((s, i) => ({
      id: s.id,
      customers: counts[i],
      delta: d(`segment:${s.id}`, 0.3, 4.5),
      share: (counts[i] / totalDatabase) * 100,
      avgTrx: s.avgTrx,
      salesContribution: s.salesContribution,
      activeCampaigns: s.activeCampaigns,
    }));

    const retentionSales = roundThousand(2_355_000_000 * periodScale);

    // Success Rate dihitung dari jumlah campaign yang bulat, supaya angkanya konsisten dengan Total Campaign.
    const totalCampaign = Math.max(1, Math.round(104 * periodScale));
    const rawSuccess =
      days === BASE_DAYS
        ? SUCCESS_RATE_BASE
        : SUCCESS_RATE_BASE + (seeded(`${key}|campaignSuccessRate:v`) - 0.5) * 16;
    const campaignsSucceeded = Math.min(totalCampaign, Math.round((totalCampaign * rawSuccess) / 100));

    return {
      syncedAt: `${DUMMY_TODAY}T09:12:00+07:00`,
      totalDatabase: { value: totalDatabase, delta: d("totalDatabase", 0.2, 1.8) },
      activeCustomer: { value: activeCustomer, delta: d("activeCustomer", 0.3, 2.6) },
      churnCustomer: { value: totalDatabase - activeCustomer, delta: d("churnCustomer", 0.4, 3.4) },
      clv: { value: 980_000, delta: d("clv", 0.5, 4.2) },
      potentialRetentionSales: {
        value: roundThousand(5_500_000_000 * periodScale),
        delta: d("potentialRetentionSales", 1.2, 9.5),
      },
      retentionSales: {
        value: retentionSales,
        delta: d("retentionSales", 2.1, 16.8),
      },
      churnRisk: {
        value: roundThousand(2_954_000_000 * periodScale),
        delta: d("churnRisk", 1.5, 12.4),
      },
      retentionRate: {
        value: Math.round((activeCustomer / totalDatabase) * 10_000) / 100,
        delta: d("retentionRate", 0.2, 2.4),
      },
      totalCampaign: {
        value: totalCampaign,
        delta: d("totalCampaign", 2.0, 18.0),
      },
      campaignsSucceeded,
      campaignSuccessRate: {
        value: Math.round((campaignsSucceeded / totalCampaign) * 10_000) / 100,
        delta: d("campaignSuccessRate", 0.3, 3.8),
      },
      repeatOrderRate: {
        value: rate("repeatOrderRate", 35.56),
        delta: d("repeatOrderRate", 0.3, 3.1),
      },
      avgRepeatOrderPeriod: {
        value: 24,
        delta: d("avgRepeatOrderPeriod", 0.5, 5.5),
      },
      campaignRetentionSales: {
        value: roundThousand((retentionSales * CAMPAIGN_SHARE) / 100),
        delta: d("campaignRetentionSales", 2.0, 14.0),
      },
      campaignShare: CAMPAIGN_SHARE,
      // Total mengikuti jumlah per segmen (kolom Active campaigns di Customer Journey).
      activeCampaigns: activeCampaignsFor(
        scale,
        segments.reduce((sum, seg) => sum + seg.activeCampaigns, 0),
      ),
      segments,
      recommendations: recommendationsFor(segments),
    };
  },
};
