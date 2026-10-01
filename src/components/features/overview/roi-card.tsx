"use client";

import { useLocale, useTranslations } from "next-intl";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PLAN_LIMITS, type OverviewData } from "@/data/overview";
import type { Plan } from "@/data/types";
import { formatCompactIDR, formatPercent } from "@/lib/format";

export function RoiCard({ data, plan }: { data: OverviewData; plan: Plan }) {
  const t = useTranslations("Overview");
  const tp = useTranslations("Plans");
  const locale = useLocale() as "id" | "en";

  // Biaya platform bulanan dihitung proporsional terhadap periode.
  const days = { "7d": 7, "30d": 30, "90d": 90 }[data.period];
  const platform = Math.round((PLAN_LIMITS[plan].monthlyFee * days) / 30);
  const cost = platform + data.campaignCost;
  const roi = ((data.campaignRevenue - cost) / cost) * 100;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">{t("roiTitle")}</CardTitle>
        <CardDescription>{t("roiDescription")}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm text-muted-foreground">{t("roiValue")}</p>
          <p className="text-4xl font-semibold tracking-tight">{formatPercent(roi, locale, 0)}</p>
        </div>
        <dl className="space-y-2 border-t pt-4">
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">{t("roiRevenue")}</dt>
            <dd className="font-medium tabular-nums">{formatCompactIDR(data.campaignRevenue, locale)}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">{t("roiPlatform", { plan: tp(plan) })}</dt>
            <dd className="tabular-nums">{formatCompactIDR(platform, locale)}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">{t("roiCampaign")}</dt>
            <dd className="tabular-nums">{formatCompactIDR(data.campaignCost, locale)}</dd>
          </div>
          <div className="flex justify-between gap-3 border-t pt-2">
            <dt className="font-medium">{t("roiCost")}</dt>
            <dd className="font-medium tabular-nums">{formatCompactIDR(cost, locale)}</dd>
          </div>
        </dl>
      </CardContent>
    </Card>
  );
}
