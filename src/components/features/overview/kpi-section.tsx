"use client";

import { useLocale, useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";
import type { OverviewData } from "@/data/overview";
import {
  formatCompactIDR,
  formatIDR,
  formatNumber,
  formatPercent,
} from "@/lib/format";
import { Delta } from "./delta";

function PillarRow({
  color,
  label,
  amount,
}: {
  color: string;
  label: string;
  amount: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="flex items-center gap-2 text-muted-foreground">
        <span
          aria-hidden
          className="size-2.5 rounded-full"
          style={{ backgroundColor: color }}
        />
        {label}
      </span>
      <span className="font-medium tabular-nums">{amount}</span>
    </div>
  );
}

function KpiTile({
  label,
  value,
  children,
}: {
  label: string;
  value: string;
  children: React.ReactNode;
}) {
  return (
    <Card>
      <CardContent className="space-y-2">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="text-2xl font-semibold tracking-tight">{value}</p>
        <div>{children}</div>
      </CardContent>
    </Card>
  );
}

export function KpiSection({ data }: { data: OverviewData }) {
  const t = useTranslations("Overview");
  const locale = useLocale() as "id" | "en";
  const { retentionSales, pillars } = data;

  return (
    <section
      aria-label="KPI"
      className="grid gap-4 lg:grid-cols-12"
    >
      <Card className="lg:col-span-5">
        <CardContent className="flex h-full flex-col gap-5">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">{t("retentionSales")}</p>
            <p className="text-5xl font-semibold tracking-tight">
              {formatCompactIDR(retentionSales.value, locale)}
            </p>
            <p className="text-sm text-muted-foreground">
              {formatIDR(retentionSales.value, locale)}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <Delta value={retentionSales.delta} unit="%" />
            <span className="text-sm text-muted-foreground">{t("vsPrevious")}</span>
          </div>
          <div className="mt-auto space-y-2 border-t pt-4">
            <PillarRow
              color="var(--chart-1)"
              label={t("pillarRepeat")}
              amount={formatCompactIDR(pillars.repeatOrder, locale)}
            />
            <PillarRow
              color="var(--chart-2)"
              label={t("pillarCross")}
              amount={formatCompactIDR(pillars.crossSell, locale)}
            />
            <PillarRow
              color="var(--chart-3)"
              label={t("pillarWinback")}
              amount={formatCompactIDR(pillars.winback, locale)}
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 lg:col-span-7">
        <KpiTile label={t("clv")} value={formatCompactIDR(data.clv.value, locale)}>
          <Delta value={data.clv.delta} unit="%" />
        </KpiTile>
        <KpiTile label={t("ror")} value={formatPercent(data.repeatOrderRate.value, locale)}>
          <Delta value={data.repeatOrderRate.delta} unit="pts" />
        </KpiTile>
        <KpiTile label={t("rr")} value={formatPercent(data.retentionRate.value, locale)}>
          <Delta value={data.retentionRate.delta} unit="pts" />
        </KpiTile>
        <KpiTile label={t("churn")} value={formatPercent(data.churnRate.value, locale)}>
          <Delta value={data.churnRate.delta} unit="pts" upIsGood={false} />
        </KpiTile>
        <KpiTile label={t("winbackRate")} value={formatPercent(data.winbackRate.value, locale)}>
          <Delta value={data.winbackRate.delta} unit="pts" />
        </KpiTile>
        <KpiTile
          label={t("totalCustomers")}
          value={formatNumber(data.totalCustomers.value, locale)}
        >
          <Delta value={data.totalCustomers.delta} unit="%" />
        </KpiTile>
      </div>
    </section>
  );
}
