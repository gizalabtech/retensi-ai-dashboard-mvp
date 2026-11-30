/** Integrasi POS yang ditawarkan. Daftar dan ketersediaannya nanti berasal dari BE. */
export const POS_PROVIDERS = [
  { id: "hubspot", name: "HubSpot", available: true },
  { id: "moka", name: "Moka", available: true },
  { id: "mojoo", name: "Mojoo", available: false },
  { id: "odoo", name: "Odoo", available: false },
] as const;

export type PosId = (typeof POS_PROVIDERS)[number]["id"];

export const UPLOAD_EXTENSIONS = [".csv", ".xlsx", ".xls", ".tsv"] as const;
export const UPLOAD_MAX_BYTES = 50 * 1024 * 1024;
