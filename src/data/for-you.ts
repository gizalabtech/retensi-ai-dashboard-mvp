// Katalog kartu "For you" di Overview (PRD D13 / 8.4.1). Kartu dipilih per bisnis aktif dari kondisi
// bisnis (dummy di sini); nanti kondisi ini datang dari data integrasi, campaign, dan pemakaian.

import type { Permission } from "@/lib/access";

export type ForYouCardId =
  | "connectBsp"
  | "tryJourney"
  | "setupLifecycle"
  | "inviteTeam"
  | "learnSegments";

export type ForYouIcon =
  | "whatsapp"
  | "compass"
  | "hourglass"
  | "users"
  | "book"
  | "send"
  | "sparkles"
  | "clock"
  | "mail"
  | "userPlus"
  | "chartPie"
  | "bulb";

export interface ForYouCard {
  id: ForYouCardId;
  href: string;
  /** Ikon besar di ilustrasi, dan dua ikon kecil di sekitarnya. */
  hero: ForYouIcon;
  chips: [ForYouIcon, ForYouIcon];
  /** Kartu sorotan (gradien hijau gelap, tombol putih): prioritas tertinggi. */
  highlight?: boolean;
  /** Hanya tampil untuk role yang punya izin ini (mis. Admin untuk integrasi). */
  requires?: Permission;
}

/** Urutan = prioritas: setup → fitur yang belum dicoba → edukasi. */
export const FOR_YOU_CARDS: ForYouCard[] = [
  { id: "connectBsp", href: "/settings/integrations", hero: "whatsapp", chips: ["send", "users"], highlight: true, requires: "integrations.manage" },
  { id: "tryJourney", href: "/journeys", hero: "compass", chips: ["sparkles", "users"] },
  // Halaman Product Lifecycle belum dibangun; sementara menuju Settings.
  { id: "setupLifecycle", href: "/settings", hero: "hourglass", chips: ["clock", "send"], requires: "business.manage" },
  { id: "inviteTeam", href: "/settings/members", hero: "users", chips: ["mail", "userPlus"], requires: "members.manage" },
  { id: "learnSegments", href: "/help", hero: "book", chips: ["chartPie", "bulb"] },
];

/** Kartu yang sudah selesai (kondisinya terpenuhi) per bisnis; kartu ini disembunyikan. */
export const FOR_YOU_DONE: Record<string, ForYouCardId[]> = {
  b_optik: [],
  b_glow: ["learnSegments"],
  b_senja: ["connectBsp", "inviteTeam"],
};
