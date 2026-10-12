// Hasil campaign per segmen (dummy, 90 hari terakhir) untuk section Results dan Campaign history
// di halaman RFM Journey. Segmen Loyal ditulis manual; segmen lain dibangkitkan deterministik dari
// strategi dan persona di `journeys.ts` supaya tetap konsisten saat segmen berganti.

import type { JourneyGoal, SegmentJourney } from "@/data/journeys";
import type { SegmentIdV2 } from "@/data/overview-v2";

export interface PersonaResult {
  /** Index persona di `journey.personas`. */
  personaIndex: 0 | 1;
  campaigns: number;
  sent: number;
  /** Rupiah. */
  retentionSales: number;
  /** Persen. */
  replyRate: number;
  conversion: number;
  best?: boolean;
}

export interface StrategyResult {
  /** Index taktik di `journey.tactics`. */
  tacticIndex: number;
  campaigns: number;
  conversion: number;
  best?: boolean;
}

export interface CampaignRecord {
  name: string;
  /** ISO date. */
  date: string;
  running?: boolean;
  goal: JourneyGoal;
  personaIndex: 0 | 1;
  sent: number;
  /** Persen. */
  replied: number;
  retentionSales: number;
}

export interface SegmentResults {
  personas: [PersonaResult, PersonaResult];
  /** Kalimat insight dibangun di UI dari persona mana yang lebih unggul. */
  strategies: StrategyResult[];
  lastSentDaysAgo: number;
  avgConversion: number;
  campaigns: CampaignRecord[];
}

const LOYAL: SegmentResults = {
  personas: [
    { personaIndex: 0, campaigns: 3, sent: 5200, retentionSales: 142_600_000, replyRate: 24, conversion: 11.8, best: true },
    { personaIndex: 1, campaigns: 2, sent: 4100, retentionSales: 71_780_000, replyRate: 31, conversion: 8.2 },
  ],
  strategies: [
    { tacticIndex: 0, campaigns: 2, conversion: 12.9, best: true },
    { tacticIndex: 1, campaigns: 1, conversion: 10.4 },
    { tacticIndex: 2, campaigns: 2, conversion: 9.1 },
  ],
  lastSentDaysAgo: 5,
  avgConversion: 10.4,
  campaigns: [
    { name: "Loyal payday cross-sell", date: "2026-10-01", running: true, goal: "crossSell", personaIndex: 0, sent: 1920, replied: 22, retentionSales: 31_250_000 },
    { name: "Blue-Ray early access", date: "2026-09-12", goal: "upselling", personaIndex: 1, sent: 3100, replied: 29, retentionSales: 38_900_000 },
    { name: "Softlens + cleaner bundle", date: "2026-08-28", goal: "crossSell", personaIndex: 0, sent: 2000, replied: 26, retentionSales: 74_350_000 },
    { name: "Repeat order reminder", date: "2026-08-14", goal: "repeatOrder", personaIndex: 1, sent: 1000, replied: 34, retentionSales: 32_880_000 },
    { name: "Frame collection preview", date: "2026-07-30", goal: "crossSell", personaIndex: 0, sent: 1280, replied: 21, retentionSales: 37_000_000 },
  ],
};

const SEGMENT_INDEX: Record<SegmentIdV2, number> = {
  champion: 0,
  loyal: 1,
  potentialLoyalist: 2,
  newCustomer: 3,
  promising: 4,
  needAttention: 5,
  aboutToSleep: 6,
  atRisk: 7,
  hibernating: 8,
};

/** Pseudo-random 0..1 yang stabil untuk (segmen, slot) yang sama. */
function rand(seed: number, slot: number) {
  const x = Math.sin(seed * 97.13 + slot * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

const round1 = (n: number) => Math.round(n * 10) / 10;
const roundTo100k = (n: number) => Math.round(n / 100_000) * 100_000;

function generate(id: SegmentIdV2, journey: SegmentJourney): SegmentResults {
  const s = SEGMENT_INDEX[id] + 1;
  const r = (slot: number) => rand(s, slot);

  const personas = journey.personas.map((_, i) => {
    const campaigns = 1 + Math.floor(r(i * 5) * 3);
    const sent = Math.round((2400 + r(i * 5 + 1) * 3200) / 100) * 100;
    const conversion = round1(5 + r(i * 5 + 2) * 8);
    return {
      personaIndex: i as 0 | 1,
      campaigns,
      sent,
      retentionSales: roundTo100k(((sent * conversion) / 100) * (200_000 + r(i * 5 + 3) * 200_000)),
      replyRate: Math.round(18 + r(i * 5 + 4) * 16),
      conversion,
    };
  }) as [PersonaResult, PersonaResult];
  const bestPersona = personas[0].conversion >= personas[1].conversion ? 0 : 1;
  personas[bestPersona].best = true;

  const strategies = journey.tactics.map((_, i) => ({
    tacticIndex: i,
    campaigns: 1 + Math.floor(r(20 + i) * 2),
    conversion: round1(7 + r(30 + i) * 7),
  })) as StrategyResult[];
  const bestStrategy = strategies.reduce((b, c) => (c.conversion > b.conversion ? c : b));
  bestStrategy.best = true;

  const dates = ["2026-10-02", "2026-09-15", "2026-08-30", "2026-08-12"];
  const campaigns: CampaignRecord[] = dates.map((date, i) => {
    const sent = Math.round((900 + r(40 + i) * 2200) / 10) * 10;
    return {
      name: journey.tactics[i % journey.tactics.length].title,
      date,
      running: i === 0,
      goal: journey.goal,
      personaIndex: (i % 2) as 0 | 1,
      sent,
      replied: Math.round(18 + r(50 + i) * 16),
      retentionSales: roundTo100k(sent * (8_000 + r(60 + i) * 14_000)),
    };
  });

  return {
    personas,
    strategies,
    lastSentDaysAgo: 2 + Math.floor(r(70) * 12),
    avgConversion: round1(personas.reduce((a, p) => a + p.conversion, 0) / 2),
    campaigns,
  };
}

export function getSegmentResults(id: SegmentIdV2, journey: SegmentJourney): SegmentResults {
  return id === "loyal" ? LOYAL : generate(id, journey);
}
