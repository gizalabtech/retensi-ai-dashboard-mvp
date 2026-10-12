import {
  IconChartPie,
  IconChartPieFilled,
  IconCompass,
  IconCompassFilled,
  IconHelpCircle,
  IconHelpCircleFilled,
  IconLayoutDashboard,
  IconLayoutDashboardFilled,
  IconReportAnalytics,
  IconReportAnalyticsFilled,
  IconSend,
  IconSendFilled,
  IconSettings,
  IconSettingsFilled,
  IconUser,
  IconUserFilled,
  type Icon,
} from "@tabler/icons-react";
import type { Permission } from "./access";

export interface NavItem {
  key: "overview" | "segments" | "customers" | "campaigns" | "journeys" | "journeys2" | "reports" | "help" | "settings";
  href: string;
  icon: Icon;
  /** Varian filled dipakai saat item aktif. */
  iconActive: Icon;
  /** Bila diisi dan akses terkunci paket, item tampil dengan ikon gembok. */
  gate?: Permission;
}

export const NAV_ITEMS: NavItem[] = [
  { key: "overview", href: "/overview", icon: IconLayoutDashboard, iconActive: IconLayoutDashboardFilled },
  { key: "journeys", href: "/journeys", icon: IconCompass, iconActive: IconCompassFilled },
  { key: "journeys2", href: "/customer-journey-2", icon: IconCompass, iconActive: IconCompassFilled },
  { key: "segments", href: "/segments", icon: IconChartPie, iconActive: IconChartPieFilled },
  { key: "customers", href: "/customers", icon: IconUser, iconActive: IconUserFilled },
  { key: "campaigns", href: "/campaigns", icon: IconSend, iconActive: IconSendFilled },
  { key: "reports", href: "/reports", icon: IconReportAnalytics, iconActive: IconReportAnalyticsFilled },
  { key: "help", href: "/help", icon: IconHelpCircle, iconActive: IconHelpCircleFilled },
  { key: "settings", href: "/settings", icon: IconSettings, iconActive: IconSettingsFilled },
];
