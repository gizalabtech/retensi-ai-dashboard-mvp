import type { GeneralInfo, LifecycleProduct, OnboardingData, TargetCustomer } from "@/data/onboarding";
import { promoErrors, tierErrors } from "@/data/tiering";

export const SETUP_STEPS = [
  "general",
  "targetCustomer",
  "productLifecycle",
  "connectData",
  "reviewData",
  "tieringMatrix",
  "promoGovernance",
  "review",
] as const;

export type SetupStepKey = (typeof SETUP_STEPS)[number];

export const STEP_ROUTES: Record<SetupStepKey, string> = {
  general: "/setup/general-information",
  targetCustomer: "/setup/target-customer",
  productLifecycle: "/setup/product-lifecycle",
  connectData: "/setup/connect-data",
  reviewData: "/setup/review-data",
  tieringMatrix: "/setup/tiering-matrix",
  promoGovernance: "/setup/promo-governance",
  review: "/setup/review",
};

const filled = (value: string) => value.trim().length > 0;
const isWholeNumber = (value: string) => /^\d+$/.test(value.trim());

/* Setiap fungsi mengembalikan daftar field yang belum valid; daftar kosong berarti lengkap. */

export function generalErrors(g: GeneralInfo): string[] {
  return [
    !filled(g.brandName) && "brandName",
    !filled(g.industry) && "industry",
    !filled(g.posPlatform) && "posPlatform",
    !filled(g.bspProvider) && "bspProvider",
    !isWholeNumber(g.totalContacts) && "totalContacts",
  ].filter((v): v is string => Boolean(v));
}

/**
 * Baris yang seluruhnya kosong diabaikan, tetapi minimal satu baris harus terisi.
 * Baris yang terisi sebagian ditandai pada field yang masih kosong.
 */
function rowErrors<T extends { id: string }>(rows: T[], fields: { key: keyof T & string; valid: (v: string) => boolean }[]) {
  const used = rows.filter((row) => fields.some((f) => filled(String(row[f.key]))));
  const checked = used.length > 0 ? used : rows.slice(0, 1);
  return checked.flatMap((row) =>
    fields.filter((f) => !f.valid(String(row[f.key]))).map((f) => `${row.id}.${f.key}`),
  );
}

export function targetCustomerErrors(t: TargetCustomer): string[] {
  return [
    ...(filled(t.demographics) ? [] : ["demographics"]),
    ...rowErrors(t.profiles, [
      { key: "name", valid: filled },
      { key: "chatStyle", valid: filled },
    ]),
  ];
}

export function productErrors(products: LifecycleProduct[]): string[] {
  return rowErrors(products, [
    { key: "product", valid: filled },
    { key: "cycleDays", valid: (v) => isWholeNumber(v) && Number(v) > 0 },
    { key: "action", valid: filled },
  ]);
}

export function isStepValid(step: SetupStepKey, data: OnboardingData, hasDataSource: boolean) {
  switch (step) {
    case "general":
      return generalErrors(data.general).length === 0;
    case "targetCustomer":
      return targetCustomerErrors(data.targetCustomer).length === 0;
    case "productLifecycle":
      return productErrors(data.products).length === 0;
    case "connectData":
    case "reviewData":
      return hasDataSource;
    case "tieringMatrix":
      return tierErrors(data.tiers).length === 0;
    case "promoGovernance":
      return promoErrors(data.promo).length === 0;
    case "review":
      return true;
  }
}
