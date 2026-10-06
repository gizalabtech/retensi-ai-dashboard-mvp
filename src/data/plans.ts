import type { Plan } from "./types";

export interface Usage {
  contacts: number;
  aiMessages: number;
}

/** Batas per paket. `null` = tidak dibatasi / custom. */
export const PLAN_LIMITS: Record<Plan, { contacts: number | null; aiMessages: number | null; monthlyFee: number }> = {
  starter: { contacts: 10_000, aiMessages: 10_000, monthlyFee: 5_000_000 },
  pro: { contacts: 100_000, aiMessages: 100_000, monthlyFee: 10_000_000 },
  enterprise: { contacts: null, aiMessages: null, monthlyFee: 20_000_000 },
};
