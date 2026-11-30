import { SUGGESTED_PROMO, SUGGESTED_TIERS, type PromoLimits, type TierRule } from "./tiering";

/** Bentuk data onboarding; ini yang nantinya dikirim ke BE. */
export interface GeneralInfo {
  brandName: string;
  industry: string;
  posPlatform: string;
  bspProvider: string;
  /** Disimpan sebagai teks supaya input boleh dikosongkan saat diketik. */
  totalContacts: string;
  customFields: { id: string; name: string }[];
}

export interface ConsumerProfile {
  id: string;
  name: string;
  chatStyle: string;
}

export interface TargetCustomer {
  demographics: string;
  profiles: ConsumerProfile[];
}

export interface LifecycleProduct {
  id: string;
  product: string;
  cycleDays: string;
  action: string;
}

export interface OnboardingData {
  general: GeneralInfo;
  targetCustomer: TargetCustomer;
  products: LifecycleProduct[];
  tiers: TierRule[];
  promo: PromoLimits;
}

export const EMPTY_ONBOARDING: OnboardingData = {
  general: {
    brandName: "",
    industry: "",
    posPlatform: "",
    bspProvider: "",
    totalContacts: "0",
    customFields: [{ id: "field-1", name: "" }],
  },
  targetCustomer: {
    demographics: "",
    profiles: [{ id: "profile-1", name: "", chatStyle: "" }],
  },
  products: [{ id: "product-1", product: "", cycleDays: "", action: "" }],
  // Terisi saran awal; langkahnya baru dianggap selesai setelah user menekan Next.
  tiers: SUGGESTED_TIERS,
  promo: SUGGESTED_PROMO,
};

/** Opsi contoh: desain tidak memuat daftar pilihannya. Daftar resmi nanti dari BE. */
export const INDUSTRY_OPTIONS = [
  "Beauty & personal care",
  "Fashion & apparel",
  "Financial services agent",
  "Food & beverage",
  "Health & wellness",
  "Optical & eyewear",
  "Retail",
  "Other",
] as const;

export const POS_PLATFORM_OPTIONS = ["Moka POS", "Majoo", "Odoo", "Shopify", "Tokopedia", "Shopee", "Other"] as const;

export const BSP_OPTIONS = ["Meta Cloud API", "Qiscus", "Qontak", "Twilio", "Other"] as const;
