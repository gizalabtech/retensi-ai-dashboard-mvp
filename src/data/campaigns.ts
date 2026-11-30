import type { CampaignStatus } from "@/lib/campaign-machine";
import type { RfmSegmentId } from "@/lib/rfm-segments";

export const CAMPAIGN_GOALS = [
  { value: "upSelling", label: "Up-Selling" },
  { value: "winBack", label: "Win-Back" },
  { value: "engagement", label: "Engagement" },
  { value: "repurchase", label: "Repurchase" },
  { value: "hardSelling", label: "Hard-Selling" },
] as const;
export type CampaignGoal = (typeof CAMPAIGN_GOALS)[number]["value"];
export const goalLabel = (goal: CampaignGoal) => CAMPAIGN_GOALS.find((g) => g.value === goal)!.label;

export interface MessageStats {
  total: number;
  sent: number;
  delivered: number;
  read: number;
  reply: number;
  failed: number;
}

export interface CampaignResult {
  transactions: number;
  revenue: number;
  cost: number;
  /** Persen. Rumusnya ditentukan BE. */
  retentionCost: number;
  retentionRate: number;
}

export interface Campaign {
  id: string;
  /** Nama customer profile yang ditargetkan. */
  profile: string;
  /** Nama campaign (kalimat tujuan). */
  objective: string;
  goal: CampaignGoal;
  segment: RfmSegmentId;
  customers: number;
  estimatedCost: number;
  /** Isi pesan WhatsApp (berbahasa Indonesia karena dikirim ke customer). */
  message: string;
  /** Dikirim H+n setelah transaksi. */
  sendAfterDays: number;
  /** Jam kirim, format 24 jam "HH:MM". */
  sendTime: string;
  status: CampaignStatus;
  rejection?: { by: "admin" | "meta"; reason?: string };
  /** Pesan sudah diedit setelah ditolak, sehingga bisa diajukan lagi. */
  editedAfterReject?: boolean;
  stats?: MessageStats;
  result?: CampaignResult;
}

const MESSAGE =
  "Halo {{CustomerName}}, terima kasih telah menjadi pelanggan setia kami! Kami memiliki penawaran khusus yang sayang untuk dilewatkan. Segera dapatkan produk terbaru kami dan rasakan pengalaman belanja yang lebih istimewa. Untuk info lebih lanjut, jangan ragu menghubungi kami.";

const OBJECTIVES = {
  interact: "Elevate customer interaction by 25% through tailored content and engaging outreach initiatives.",
  basket: "Introduce complementary products to current customers, targeting a 20% boost in average transaction value.",
  community: "Cultivate community involvement by organizing bi-weekly discussions that engage our audience.",
  points: "Strengthen customer loyalty by launching a points-based rewards program that encourages repeat purchases.",
  feedback: "Achieve a 30% increase in customer feedback through targeted post-purchase surveys.",
  comeback: "Bring inactive customers back with a time-limited welcome-back offer.",
} as const;

/** Statistik contoh yang konsisten: terkirim 96%, sampai 92%, dibaca 69%, dibalas 1,3%. */
export function sampleStats(total: number): MessageStats {
  const sent = Math.round(total * 0.96);
  return {
    total,
    sent,
    delivered: Math.round(total * 0.92),
    read: Math.round(total * 0.69),
    reply: Math.round(total * 0.013),
    failed: total - sent,
  };
}

function sampleResult(revenue: number, cost: number, transactions: number, retentionRate: number): CampaignResult {
  return { revenue, cost, transactions, retentionRate, retentionCost: Math.round((cost / revenue) * 1000) / 10 };
}

type Seed = [
  profile: string,
  objective: keyof typeof OBJECTIVES,
  goal: CampaignGoal,
  segment: RfmSegmentId,
  status: CampaignStatus,
  result?: [revenue: number, cost: number, transactions: number, retentionRate: number],
];

const SEEDS: Seed[] = [
  ["Trend Setters", "interact", "engagement", "champions", "draft"],
  ["Golden Generations", "interact", "engagement", "champions", "draft"],
  ["Young Professionals", "basket", "upSelling", "champions", "metaReview"],
  ["Busy Families", "basket", "upSelling", "champions", "scheduled"],
  ["Gadget Gurus", "community", "engagement", "loyal", "active", [33_500_000, 3_100_000, 121, 11.8]],
  ["Wellness Warriors", "community", "engagement", "loyal", "draft"],
  ["Sustainable Shoppers", "interact", "upSelling", "potentialLoyalist", "active", [24_900_000, 2_050_000, 96, 9.4]],
  ["Affluent Adventurers", "interact", "upSelling", "potentialLoyalist", "scheduled"],
  ["Budget Shoppers", "points", "repurchase", "newCustomers", "paused", [11_200_000, 1_350_000, 58, 6.1]],
  ["Fitness Fanatics", "feedback", "winBack", "newCustomers", "completed", [55_800_000, 3_200_000, 182, 13.3]],
  ["Cultural Adventurers", "feedback", "engagement", "promising", "active", [8_700_000, 980_000, 41, 5.2]],
  ["Passionate Participants", "points", "repurchase", "promising", "completed", [41_200_000, 2_800_000, 157, 12.6]],
  ["Cultural Seekers", "comeback", "winBack", "needsAttention", "active", [14_300_000, 1_900_000, 63, 7.0]],
  ["Cultural Explorers", "comeback", "winBack", "aboutToSleep", "completed", [1_200_000, 780_000, 9, 1.1]],
  ["Weekend Shoppers", "comeback", "hardSelling", "atRisk", "archived", [2_450_000, 910_000, 17, 1.8]],
  ["Wellness Seekers", "comeback", "hardSelling", "atRisk", "rejected"],
  ["Budget Hunters", "comeback", "engagement", "hibernating", "archived", [3_100_000, 870_000, 21, 2.0]],
  ["Health Enthusiasts", "points", "repurchase", "hibernating", "rejected"],
];

export const SAMPLE_CAMPAIGNS: Campaign[] = SEEDS.map(([profile, objective, goal, segment, status, result], i) => {
  const customers = 150 + (i % 5) * 75;
  return {
    id: `cmp-${i + 1}`,
    profile,
    objective: OBJECTIVES[objective],
    goal,
    segment,
    status,
    customers,
    estimatedCost: result ? result[1] : customers * 4_150,
    message: MESSAGE,
    sendAfterDays: 30,
    sendTime: "13:20",
    stats: result ? sampleStats(customers) : undefined,
    result: result ? sampleResult(...result) : undefined,
    rejection:
      status === "rejected"
        ? i % 2
          ? { by: "admin", reason: "The estimated cost is higher than the approved budget." }
          : { by: "meta" }
        : undefined,
  };
});
