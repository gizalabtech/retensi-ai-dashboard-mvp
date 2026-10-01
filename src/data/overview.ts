import type { Plan } from "./types";

export type Period = "7d" | "30d" | "90d";
export const PERIODS: Period[] = ["7d", "30d", "90d"];

export type SegmentId =
  | "champions"
  | "loyal"
  | "potentialLoyalist"
  | "recent"
  | "promising"
  | "needsAttention"
  | "aboutToSleep"
  | "atRisk"
  | "hibernating";

/** KPI dengan nilai periode ini, dan perubahan vs periode sebelumnya (persen atau poin persentase). */
export interface Kpi {
  value: number;
  /** Untuk nilai uang & CLV: % perubahan. Untuk rasio: selisih poin persentase. */
  delta: number;
}

export interface SegmentStat {
  id: SegmentId;
  customers: number;
  /** Nilai Rupiah 12 bulan terakhir seluruh customer di segmen ini. */
  value: number;
  /** Perubahan jumlah customer vs periode sebelumnya (%). */
  trend: number;
}

export interface TrendPoint {
  /** Label sumbu X sudah diformat (mis. "3 Mar"). */
  label: string;
  repeatOrder: number;
  crossSell: number;
  winback: number;
}

export type RecommendationKind = "winback" | "repeatOrder" | "crossSell" | "csat";

export interface Recommendation {
  id: string;
  kind: RecommendationKind;
  segment: SegmentId;
  customers: number;
  /** Potensi Rupiah bila aksi dijalankan. */
  potential: number;
}

export type CampaignStatus = "running" | "scheduled" | "paused" | "completed";

export interface CampaignSummary {
  id: string;
  name: string;
  goal: RecommendationKind;
  segment: SegmentId;
  status: CampaignStatus;
  sent: number;
  /** Persen dari terkirim. */
  readRate: number;
  replyRate: number;
  revenue: number;
}

export interface Usage {
  contacts: number;
  aiMessages: number;
}

export interface OverviewData {
  period: Period;
  /** Menit sejak sinkron terakhir. */
  syncedMinutesAgo: number;
  retentionSales: Kpi;
  /** Rincian Retention Sales per pilar, hasil periode ini. */
  pillars: { repeatOrder: number; crossSell: number; winback: number };
  clv: Kpi;
  repeatOrderRate: Kpi;
  retentionRate: Kpi;
  churnRate: Kpi;
  winbackRate: Kpi;
  totalCustomers: Kpi;
  potentialChurn: number;
  churnSales: number;
  potentialSales: number;
  segments: SegmentStat[];
  trend: TrendPoint[];
  recommendations: Recommendation[];
  campaigns: CampaignSummary[];
  usage: Usage;
  /** Retention Sales yang berasal dari campaign (untuk ROI). */
  campaignRevenue: number;
  campaignCost: number;
}

export interface OverviewRepository {
  get(businessId: string, period: Period, locale: "id" | "en"): OverviewData;
}

// ---------------------------------------------------------------------------
// Fixture. Basis: bisnis Pro "Optik Nusantara", 10.000 kontak, AOV ~Rp500.000
// (mengikuti contoh kalkulator di deck). Bisnis lain diskalakan.
// ---------------------------------------------------------------------------

const SCALE: Record<string, number> = {
  b_optik: 1,
  b_glow: 0.38,
  b_senja: 4.6,
};

const USAGE_BASE: Record<string, Usage> = {
  b_optik: { contacts: 10_000, aiMessages: 31_420 },
  b_glow: { contacts: 3_800, aiMessages: 0 },
  b_senja: { contacts: 46_000, aiMessages: 214_300 },
};

/** Jumlah customer dasar & rata-rata nilai 12 bulan (Rp) per segmen. */
const SEGMENT_BASE: Array<{ id: SegmentId; customers: number; avgValue: number; trend: number }> = [
  { id: "champions", customers: 620, avgValue: 2_000_000, trend: 4.2 },
  { id: "loyal", customers: 1240, avgValue: 1_200_000, trend: 2.8 },
  { id: "potentialLoyalist", customers: 980, avgValue: 800_000, trend: 6.1 },
  { id: "recent", customers: 1310, avgValue: 500_000, trend: 8.4 },
  { id: "promising", customers: 760, avgValue: 550_000, trend: -1.3 },
  { id: "needsAttention", customers: 1120, avgValue: 1_000_000, trend: 3.5 },
  { id: "aboutToSleep", customers: 1450, avgValue: 500_000, trend: 5.2 },
  { id: "atRisk", customers: 1280, avgValue: 900_000, trend: -2.7 },
  { id: "hibernating", customers: 1240, avgValue: 300_000, trend: 1.1 },
];

const PERIOD_DAYS: Record<Period, number> = { "7d": 7, "30d": 30, "90d": 90 };

/** Retention Sales 30 hari untuk bisnis basis. */
const RETENTION_SALES_30D = 248_600_000;

/** Nilai tiap periode berbeda sedikit supaya filter terasa hidup. */
const PERIOD_TUNING: Record<
  Period,
  { salesDelta: number; ror: number; rr: number; churn: number; winback: number; clv: number }
> = {
  "7d": { salesDelta: 4.6, ror: 31.8, rr: 67.1, churn: 12.4, winback: 6.2, clv: 1_790_000 },
  "30d": { salesDelta: 12.8, ror: 34.2, rr: 68.5, churn: 11.8, winback: 7.4, clv: 1_840_000 },
  "90d": { salesDelta: 18.3, ror: 36.9, rr: 70.2, churn: 10.9, winback: 8.8, clv: 1_930_000 },
};

const MONTHS: Record<"id" | "en", string[]> = {
  id: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
};

// Hari akhir periode (tetap, supaya data stabil antar render).
const END_DATE = new Date(Date.UTC(2026, 8, 30));

function bucketLabel(offsetDaysFromEnd: number, locale: "id" | "en") {
  const d = new Date(END_DATE.getTime() - offsetDaysFromEnd * 86_400_000);
  return `${d.getUTCDate()} ${MONTHS[locale][d.getUTCMonth()]}`;
}

/** Pseudo-acak deterministik 0..1 dari indeks. */
function wave(i: number, seed: number) {
  const x = Math.sin((i + 1) * 12.9898 + seed * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function buildTrend(
  period: Period,
  total: number,
  locale: "id" | "en",
): TrendPoint[] {
  const days = PERIOD_DAYS[period];
  const buckets = period === "7d" ? 7 : period === "30d" ? 6 : 12;
  const bucketDays = days / buckets;
  const weights = Array.from({ length: buckets }, (_, i) => 0.75 + wave(i, 1) * 0.5 + (i / buckets) * 0.25);
  const sum = weights.reduce((a, b) => a + b, 0);
  return weights.map((w, i) => {
    const bucketTotal = (total * w) / sum;
    const winShare = 0.09 + wave(i, 2) * 0.06;
    const crossShare = 0.24 + wave(i, 3) * 0.06;
    const offset = Math.round(days - (i + 1) * bucketDays);
    return {
      label: bucketLabel(offset, locale),
      repeatOrder: Math.round((bucketTotal * (1 - winShare - crossShare)) / 1000) * 1000,
      crossSell: Math.round((bucketTotal * crossShare) / 1000) * 1000,
      winback: Math.round((bucketTotal * winShare) / 1000) * 1000,
    };
  });
}

export const overviewRepository: OverviewRepository = {
  get(businessId, period, locale) {
    const scale = SCALE[businessId] ?? 1;
    const days = PERIOD_DAYS[period];
    const tune = PERIOD_TUNING[period];

    const retentionSales = Math.round((RETENTION_SALES_30D * scale * days) / 30 / 1000) * 1000;
    const segments: SegmentStat[] = SEGMENT_BASE.map((s) => {
      const customers = Math.round(s.customers * scale);
      return {
        id: s.id,
        customers,
        value: Math.round((customers * s.avgValue) / 1000) * 1000,
        trend: s.trend,
      };
    });
    const byId = Object.fromEntries(segments.map((s) => [s.id, s])) as Record<SegmentId, SegmentStat>;

    const pillars = {
      repeatOrder: Math.round(retentionSales * 0.64),
      crossSell: Math.round(retentionSales * 0.25),
      winback: Math.round(retentionSales * 0.11),
    };

    const totalCustomers = segments.reduce((a, s) => a + s.customers, 0);
    const campaignRevenue = Math.round(retentionSales * 0.39);
    const campaignMessages = Math.round(8_000 * scale * (days / 30));
    const campaignCost = campaignMessages * 600;

    return {
      period,
      syncedMinutesAgo: 12,
      retentionSales: { value: retentionSales, delta: tune.salesDelta },
      pillars,
      clv: { value: tune.clv, delta: 6.2 },
      repeatOrderRate: { value: tune.ror, delta: 2.1 },
      retentionRate: { value: tune.rr, delta: 1.4 },
      churnRate: { value: tune.churn, delta: -0.9 },
      winbackRate: { value: tune.winback, delta: 1.2 },
      totalCustomers: { value: totalCustomers, delta: 3.4 },
      // Zona bahaya: About to Sleep + At Risk.
      potentialChurn: byId.aboutToSleep.value + byId.atRisk.value,
      churnSales: Math.round(retentionSales * 0.56 / 1000) * 1000,
      potentialSales: Math.round(retentionSales * 2.1 / 1000) * 1000,
      segments,
      trend: buildTrend(period, retentionSales, locale),
      recommendations: [
        {
          id: "r1",
          kind: "winback",
          segment: "atRisk",
          customers: byId.atRisk.customers,
          potential: Math.round(byId.atRisk.value * 0.18 / 1000) * 1000,
        },
        {
          id: "r2",
          kind: "csat",
          segment: "needsAttention",
          customers: byId.needsAttention.customers,
          potential: Math.round(byId.needsAttention.value * 0.12 / 1000) * 1000,
        },
        {
          id: "r3",
          kind: "repeatOrder",
          segment: "promising",
          customers: byId.promising.customers,
          potential: Math.round(byId.promising.value * 0.3 / 1000) * 1000,
        },
      ],
      campaigns: [
        {
          id: "c1",
          name: "Reminder ganti lensa 12 bulan",
          goal: "repeatOrder",
          segment: "needsAttention",
          status: "running",
          sent: Math.round(2_140 * scale),
          readRate: 71.3,
          replyRate: 18.4,
          revenue: Math.round(46_800_000 * scale),
        },
        {
          id: "c2",
          name: "Cek mata tahunan gratis",
          goal: "winback",
          segment: "atRisk",
          status: "running",
          sent: Math.round(1_280 * scale),
          readRate: 64.9,
          replyRate: 12.1,
          revenue: Math.round(29_400_000 * scale),
        },
        {
          id: "c3",
          name: "Voucher gajian pembelian ke-2",
          goal: "repeatOrder",
          segment: "promising",
          status: "scheduled",
          sent: 0,
          readRate: 0,
          replyRate: 0,
          revenue: 0,
        },
        {
          id: "c4",
          name: "Survei kepuasan pembeli baru",
          goal: "csat",
          segment: "recent",
          status: "completed",
          sent: Math.round(1_310 * scale),
          readRate: 78.2,
          replyRate: 31.6,
          revenue: Math.round(8_900_000 * scale),
        },
      ],
      usage: USAGE_BASE[businessId] ?? USAGE_BASE.b_optik,
      campaignRevenue,
      campaignCost,
    };
  },
};

/** Batas per paket. `null` = tidak dibatasi / custom. */
export const PLAN_LIMITS: Record<Plan, { contacts: number | null; aiMessages: number | null; monthlyFee: number }> = {
  starter: { contacts: 10_000, aiMessages: 10_000, monthlyFee: 5_000_000 },
  pro: { contacts: 100_000, aiMessages: 100_000, monthlyFee: 10_000_000 },
  enterprise: { contacts: null, aiMessages: null, monthlyFee: 20_000_000 },
};
