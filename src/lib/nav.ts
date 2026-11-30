import { IconDatabase, IconLayoutDashboard, IconSend, type Icon } from "@tabler/icons-react";

export type NavLinkKey =
  | "campaignList"
  | "campaignPlan"
  | "campaignReport"
  | "dataTransactions"
  | "tieringMatrix"
  | "companyProfile";

export interface NavLink {
  key: NavLinkKey;
  href: string;
}

export type NavItem =
  | { key: "dashboard"; icon: Icon; href: string }
  | { key: "campaign" | "dataManagement"; icon: Icon; children: NavLink[] };

export const NAV_ITEMS: NavItem[] = [
  { key: "dashboard", href: "/overview", icon: IconLayoutDashboard },
  {
    key: "campaign",
    icon: IconSend,
    children: [
      { key: "campaignList", href: "/campaigns" },
      { key: "campaignPlan", href: "/campaigns/plan" },
      { key: "campaignReport", href: "/campaigns/report" },
    ],
  },
  {
    key: "dataManagement",
    icon: IconDatabase,
    children: [
      { key: "dataTransactions", href: "/data/transactions" },
      { key: "tieringMatrix", href: "/data/tiering-matrix" },
      { key: "companyProfile", href: "/data/company-profile" },
    ],
  },
];
