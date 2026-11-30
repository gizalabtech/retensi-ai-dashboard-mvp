import type { Plan, Role } from "@/data/types";

export const PLAN_ORDER: Plan[] = ["starter", "pro", "enterprise"];
export const ROLES: Role[] = ["owner", "admin", "marketer", "analyst", "viewer"];

export function planAtLeast(plan: Plan, required: Plan) {
  return PLAN_ORDER.indexOf(plan) >= PLAN_ORDER.indexOf(required);
}

interface Rule {
  roles: readonly Role[];
  minPlan?: Plan;
}

const ALL: readonly Role[] = ROLES;
const CAMPAIGN_ROLES: readonly Role[] = ["owner", "admin", "marketer"];
const ADMINS: readonly Role[] = ["owner", "admin"];

/** Matriks akses = role × paket (docs/03 §3 dan docs/02 §4.3). */
export const RULES = {
  "data.view": { roles: ALL },
  "campaign.write": { roles: CAMPAIGN_ROLES },
  // Reviewer campaign adalah role admin.
  "campaign.reject": { roles: ["admin"] },
  "export": { roles: ["owner", "admin", "marketer", "analyst"] },
  "integrations.view": { roles: ALL },
  "integrations.manage": { roles: ADMINS },
  "members.manage": { roles: ADMINS },
  "plan.view": { roles: ADMINS },
  "plan.manage": { roles: ["owner"] },
  "business.manage": { roles: ADMINS },
  "business.delete": { roles: ["owner"] },
  // Fitur terkunci per paket
  "ai.generate": { roles: CAMPAIGN_ROLES, minPlan: "pro" },
  "ai.persona": { roles: CAMPAIGN_ROLES, minPlan: "pro" },
  "nextBestAction.view": { roles: ALL, minPlan: "pro" },
  "roi.view": { roles: ALL, minPlan: "pro" },
  "dualLayerReport.view": { roles: ALL, minPlan: "pro" },
  "customBi.view": { roles: ALL, minPlan: "enterprise" },
} as const satisfies Record<string, Rule>;

export type Permission = keyof typeof RULES;

export type AccessResult = "allowed" | "plan_locked" | "role_denied";

/** Paket menang atas role: fitur terkunci paket tampil sebagai upgrade, bukan "akses ditolak". */
export function access(role: Role, plan: Plan, permission: Permission): AccessResult {
  const rule: Rule = RULES[permission];
  if (rule.minPlan && !planAtLeast(plan, rule.minPlan)) return "plan_locked";
  return rule.roles.includes(role) ? "allowed" : "role_denied";
}

export function can(role: Role, plan: Plan, permission: Permission) {
  return access(role, plan, permission) === "allowed";
}
