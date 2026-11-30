"use client";

import { useTranslations } from "next-intl";
import {
  IconAlertTriangle,
  IconCalendarTime,
  IconCash,
  IconCircleCheck,
  IconHeartHandshake,
  IconRepeat,
  IconSend,
  IconTrendingUp,
  IconUserCheck,
  IconUserOff,
  IconUsers,
  type Icon,
} from "@tabler/icons-react";
import type { CommandCenterData } from "@/data/command-center";
import { formatNumber, formatPercent } from "@/lib/format";
import { cn } from "@/lib/utils";

interface Kpi {
  key: string;
  icon: Icon;
  value: string;
  /** Warna angka sesuai desain; default navy. */
  tone?: "good" | "bad";
}

const TONE = { good: "text-[#1b9946]", bad: "text-[#dd2e32]" } as const;

export function KpiGrid({ data }: { data: CommandCenterData }) {
  const t = useTranslations("CommandCenter");
  const num = (n: number) => formatNumber(n, "en");

  const items: Kpi[] = [
    { key: "totalCustomers", icon: IconUsers, value: num(data.totalCustomers) },
    { key: "activeCustomers", icon: IconUserCheck, value: num(data.activeCustomers) },
    { key: "churnCustomers", icon: IconUserOff, value: num(data.churnCustomers) },
    { key: "clv", icon: IconHeartHandshake, value: num(data.customerLifetimeValue) },
    { key: "potentialRetentionSales", icon: IconTrendingUp, value: num(data.potentialRetentionSales) },
    { key: "retentionSales", icon: IconCash, value: num(data.retentionSales), tone: "bad" },
    { key: "churnRisk", icon: IconAlertTriangle, value: num(data.churnRisk), tone: "good" },
    { key: "retentionRate", icon: IconRepeat, value: formatPercent(data.retentionRate, "en") },
    { key: "totalCampaigns", icon: IconSend, value: num(data.totalCampaigns) },
    { key: "campaignSuccessRate", icon: IconCircleCheck, value: formatPercent(data.campaignSuccessRate, "en") },
    { key: "repeatOrderRate", icon: IconCircleCheck, value: formatPercent(data.repeatOrderRate, "en", 2), tone: "good" },
    { key: "repeatOrderPeriod", icon: IconCalendarTime, value: num(data.avgRepeatOrderDays) },
  ];

  return (
    <dl className="grid gap-3 @xl/main:grid-cols-2 @4xl/main:grid-cols-4">
      {items.map(({ key, icon: Icon, value, tone }) => (
        <div key={key} className="rounded-lg border border-line bg-background p-5 shadow-sm">
          <dt className="flex items-start justify-between gap-2 text-2xs font-semibold tracking-wide text-subtle uppercase">
            {t(key as "totalCustomers")}
            <Icon className="size-4 shrink-0" aria-hidden />
          </dt>
          <dd className={cn("pt-3 text-2xl font-bold tabular-nums", tone ? TONE[tone] : "text-heading")}>
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
