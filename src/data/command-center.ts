import { CHURN_SEGMENTS, RFM_SEGMENTS, type RfmSegmentId } from "@/lib/rfm-segments";

/**
 * Lapisan data Command Center. Saat ini mock; BE cukup mengganti implementasi
 * `commandCenterRepository` tanpa menyentuh komponen.
 */
export interface SegmentStat {
  id: RfmSegmentId;
  customers: number;
  /** Porsi dari total customer, 0–100. */
  customerShare: number;
  /** Porsi dari total penjualan, 0–100. */
  salesContribution: number;
  /** Rata-rata revenue per customer, dalam Rupiah. */
  avgRevenue: number;
  /** Rata-rata hari sejak transaksi terakhir. */
  recencyDays: number;
}

export interface CommandCenterData {
  totalCustomers: number;
  activeCustomers: number;
  churnCustomers: number;
  customerLifetimeValue: number;
  potentialRetentionSales: number;
  retentionSales: number;
  churnRisk: number;
  /** Persen, 0–100. */
  retentionRate: number;
  totalCampaigns: number;
  /** Persen, 0–100. */
  campaignSuccessRate: number;
  /** Persen, 0–100. */
  repeatOrderRate: number;
  avgRepeatOrderDays: number;
  segments: SegmentStat[];
}

export interface CommandCenterRepository {
  get(businessId: string): CommandCenterData;
}

/** [jumlah customer, rata-rata revenue, recency (hari)] per segmen. */
const SAMPLE: Record<RfmSegmentId, [number, number, number]> = {
  champions: [52, 2_400_000, 8],
  loyal: [61, 1_600_000, 18],
  potentialLoyalist: [38, 1_100_000, 24],
  newCustomers: [45, 600_000, 6],
  promising: [40, 700_000, 35],
  needsAttention: [47, 750_000, 52],
  aboutToSleep: [52, 600_000, 78],
  atRisk: [49, 550_000, 120],
  hibernating: [44, 150_000, 210],
};

function buildSample(): CommandCenterData {
  const rows = RFM_SEGMENTS.map(({ id }) => {
    const [customers, avgRevenue, recencyDays] = SAMPLE[id];
    return { id, customers, avgRevenue, recencyDays };
  });
  const totalCustomers = rows.reduce((sum, r) => sum + r.customers, 0);
  const totalSales = rows.reduce((sum, r) => sum + r.customers * r.avgRevenue, 0);
  const churnCustomers = rows
    .filter((r) => CHURN_SEGMENTS.includes(r.id))
    .reduce((sum, r) => sum + r.customers, 0);

  return {
    totalCustomers,
    activeCustomers: totalCustomers - churnCustomers,
    churnCustomers,
    // Angka di bawah mengikuti desain Figma.
    customerLifetimeValue: 980_000,
    potentialRetentionSales: 0,
    retentionSales: 0,
    churnRisk: 0,
    retentionRate: 0,
    totalCampaigns: 0,
    campaignSuccessRate: 0,
    repeatOrderRate: 35.56,
    avgRepeatOrderDays: 235,
    segments: rows.map((r) => ({
      ...r,
      customerShare: (r.customers / totalCustomers) * 100,
      salesContribution: ((r.customers * r.avgRevenue) / totalSales) * 100,
    })),
  };
}

const sample = buildSample();

export const commandCenterRepository: CommandCenterRepository = {
  get: () => sample,
};
