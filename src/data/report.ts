import { CAMPAIGN_GOALS, type Campaign, type CampaignGoal, type CampaignResult } from "@/data/campaigns";
import { REPORT_STATUSES } from "@/lib/campaign-machine";

/**
 * Data contoh Campaign Report. Semua rumus di sini sementara; definisi resmi (success rate,
 * retention cost, pembanding periode) ditentukan BE.
 */

/** Persentase perubahan contoh dibanding periode sebelumnya. */
export const SAMPLE_DELTA = { campaigns: 10, successRate: 4.2, sales: 12.4, cost: -1.4, transactions: 10 };

/** Data contoh mewakili 30 hari; periode lebih pendek diskalakan. */
const scale = (value: number, days: number) => Math.round((value * Math.min(days, 30)) / 30);

export type ReportCampaign = Campaign & { result: CampaignResult };

export function reportCampaigns(campaigns: Campaign[], days: number): ReportCampaign[] {
  return campaigns
    .filter((c): c is ReportCampaign => REPORT_STATUSES.includes(c.status) && c.result !== undefined)
    .map((c) => ({
      ...c,
      result: {
        ...c.result,
        revenue: scale(c.result.revenue, days),
        cost: scale(c.result.cost, days),
        transactions: scale(c.result.transactions, days),
      },
    }));
}

/** Sementara: porsi campaign yang penjualannya minimal 5× biayanya. */
const successRate = (rows: ReportCampaign[]) =>
  rows.length ? (rows.filter((c) => c.result.revenue >= c.result.cost * 5).length / rows.length) * 100 : 0;

function totals(rows: ReportCampaign[]) {
  return {
    count: rows.length,
    sales: rows.reduce((sum, c) => sum + c.result.revenue, 0),
    cost: rows.reduce((sum, c) => sum + c.result.cost, 0),
    successRate: successRate(rows),
  };
}

export function summarize(rows: ReportCampaign[]) {
  const ranked = [...rows].sort((a, b) => b.result.revenue - a.result.revenue);
  const top = ranked.slice(0, 3);
  // Campaign yang sudah masuk Top tidak diulang di daftar terendah.
  const least = ranked.slice(3).reverse().slice(0, 3);
  const byGoal = CAMPAIGN_GOALS.map((g) => ({
    goal: g.value as CampaignGoal,
    label: g.label,
    ...totals(rows.filter((c) => c.goal === g.value)),
  }));
  return { ...totals(rows), top, least, byGoal };
}

const FIRST = ["Aria", "Dika", "Sari", "Rizky", "Nina", "Fajar", "Lina", "Tari", "Bima", "Citra"];
const LAST = ["Pramudita", "Ramadhan", "Wulandari", "Aditya", "Setiawan", "Anggraini", "Melati", "Kurniawan"];

export type DeliveryStatus = "read" | "delivered" | "sent" | "failed";

/** Daftar penerima contoh (nomor fiktif) yang jumlah statusnya cocok dengan statistik pesan. */
export function sampleRecipients(campaign: ReportCampaign) {
  const stats = campaign.stats;
  if (!stats) return [];
  const statuses: DeliveryStatus[] = [
    ...Array<DeliveryStatus>(stats.read).fill("read"),
    ...Array<DeliveryStatus>(stats.delivered - stats.read).fill("delivered"),
    ...Array<DeliveryStatus>(stats.sent - stats.delivered).fill("sent"),
    ...Array<DeliveryStatus>(stats.failed).fill("failed"),
  ];
  return statuses.map((status, i) => ({
    id: `${campaign.id}-${i}`,
    name: `${FIRST[i % FIRST.length]} ${LAST[(i * 3) % LAST.length]}`,
    phone: `+62 812-0000-${String(2000 + i)}`,
    lastTransaction: `2026-09-${String(28 - (i % 27)).padStart(2, "0")}`,
    scheduled: "2026-10-01, 13:20",
    status,
  }));
}
