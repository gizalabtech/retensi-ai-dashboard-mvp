/**
 * Aturan perpindahan status campaign. BE adalah sumber kebenaran; tabel ini mendokumentasikan
 * alur yang dipakai UI sesuai desain.
 */
export const CAMPAIGN_STATUSES = [
  "draft",
  "metaReview",
  "rejected",
  "scheduled",
  "active",
  "paused",
  "completed",
  "archived",
] as const;
export type CampaignStatus = (typeof CAMPAIGN_STATUSES)[number];

export const PLAN_STATUSES: readonly CampaignStatus[] = ["scheduled", "active", "paused", "completed", "archived"];
export const REPORT_STATUSES: readonly CampaignStatus[] = ["active", "paused", "completed", "archived"];

const TRANSITIONS = {
  requestApproval: { from: ["draft", "rejected", "archived"], to: "metaReview" },
  /** Hanya role admin (reviewer). */
  reject: { from: ["draft"], to: "rejected" },
  /** Dua hasil review ini datang dari Meta lewat BE. */
  metaApprove: { from: ["metaReview"], to: "scheduled" },
  metaReject: { from: ["metaReview"], to: "rejected" },
  /** Dijalankan sistem saat jadwal tiba. */
  start: { from: ["scheduled"], to: "active" },
  pause: { from: ["active"], to: "paused" },
  resume: { from: ["paused"], to: "active" },
  stop: { from: ["active", "paused"], to: "completed" },
  archive: { from: ["completed"], to: "archived" },
  reactivate: { from: ["archived"], to: "scheduled" },
  saveAsDraft: { from: ["archived"], to: "draft" },
  requestRevision: { from: ["rejected"], to: "draft" },
  requestNewVersion: { from: ["paused"], to: "draft" },
} as const satisfies Record<string, { from: readonly CampaignStatus[]; to: CampaignStatus }>;

export type CampaignAction = keyof typeof TRANSITIONS;

/** Status tujuan, atau null bila aksi tidak berlaku dari status tersebut. */
export function nextStatus(status: CampaignStatus, action: CampaignAction): CampaignStatus | null {
  const rule = TRANSITIONS[action];
  return (rule.from as readonly CampaignStatus[]).includes(status) ? rule.to : null;
}

export const EDITABLE: readonly CampaignStatus[] = ["draft", "rejected", "archived"];
