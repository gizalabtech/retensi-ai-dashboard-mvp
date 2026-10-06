"use client";

import { useLocale, useTranslations } from "next-intl";
import {
  IconAlertTriangle,
  IconCalendarTime,
  IconCash,
  IconCircleCheck,
  IconDatabase,
  IconHeartHandshake,
  IconPercentage,
  IconRepeat,
  IconSend,
  IconTrendingUp,
  IconUserCheck,
  IconUserOff,
  type Icon,
} from "@tabler/icons-react";
import { Card, CardContent } from "@/components/ui/card";
import type { Metric, OverviewV2Data } from "@/data/overview-v2";
import { Delta } from "@/components/features/overview/delta";
import { formatIDR, formatNumber, formatPercent } from "@/lib/format";
import { cn } from "@/lib/utils";

type Tone = "neutral" | "good" | "bad";

const CHIP_CLASS: Record<Tone, string> = {
  neutral: "bg-muted",
  good: "bg-good/10 text-good",
  bad: "bg-bad/10 text-bad",
};

interface MetricCardProps {
  icon: Icon;
  label: string;
  value: string;
  /** Perubahan vs rentang sebelumnya. "%" = persen, "pts" = poin persentase (untuk rasio). */
  delta: { value: number; unit: "%" | "pts"; upIsGood?: boolean };
  /** Baris kecil di bawah delta (satuan, persentase dari database, dst.). */
  sub?: string;
  hint?: string;
  tone?: Tone;
  /** Bila diisi (0-100), tampil bar proporsi di bawah angka. */
  bar?: { percent: number; className: string };
}

function MetricCard({
  icon: Icon,
  label,
  value,
  delta,
  sub,
  hint,
  tone = "neutral",
  bar,
}: MetricCardProps) {
  return (
    <Card>
      <CardContent className="flex h-full flex-col gap-3">
        {/* min-h menampung label 2 baris supaya angka sejajar antar kartu dalam satu baris */}
        <div className="flex min-h-12 items-center gap-2">
          <span
            className={cn(
              "flex size-9 shrink-0 items-center justify-center rounded-lg",
              CHIP_CLASS[tone],
            )}
          >
            <Icon className="size-5" aria-hidden />
          </span>
          <p className="font-medium leading-snug">{label}</p>
        </div>
        <div className="@container space-y-1">
          {/* Satu ukuran untuk semua kartu; mengecil bila kartu sempit supaya nominal Rupiah lengkap tidak meluap. */}
          <p className="text-xl font-semibold tracking-tight tabular-nums @[14rem]:text-2xl">
            {value}
          </p>
          <Delta value={delta.value} unit={delta.unit} upIsGood={delta.upIsGood} />
          {sub && <p className="text-sm text-muted-foreground tabular-nums">{sub}</p>}
        </div>
        {bar && (
          <div className="h-2 overflow-hidden rounded-full bg-muted" aria-hidden>
            <div
              className={cn("h-full rounded-full", bar.className)}
              style={{ width: `${Math.max(Math.min(bar.percent, 100), 2)}%` }}
            />
          </div>
        )}
        {hint && <p className="mt-auto text-sm text-muted-foreground">{hint}</p>}
      </CardContent>
    </Card>
  );
}

function Group({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="space-y-3">
      <h2 id={id} className="text-xl font-semibold">
        {title}
      </h2>
      <div className="grid gap-4 @xl/main:grid-cols-2 @4xl/main:grid-cols-4">{children}</div>
    </section>
  );
}

export function KpiGrid({ data }: { data: OverviewV2Data }) {
  const t = useTranslations("OverviewV2");
  const locale = useLocale() as "id" | "en";
  const num = (n: number) => formatNumber(n, locale);
  const pct = (n: number) => formatPercent(n, locale, 2);
  const full = (n: number) => formatIDR(n, locale);
  /** Jumlah/uang: delta dalam persen. Rasio: delta dalam poin persentase. */
  /** `upIsGood = false` untuk metrik churn: naik = merah, turun = hijau. */
  const byPercent = (m: Metric, upIsGood = true) => ({ value: m.delta, unit: "%" as const, upIsGood });
  const byPoints = (m: Metric, upIsGood = true) => ({ value: m.delta, unit: "pts" as const, upIsGood });

  const activeShare = (data.activeCustomer.value / data.totalDatabase.value) * 100;
  const churnShare = (data.churnCustomer.value / data.totalDatabase.value) * 100;

  return (
    <>
      <Group id="group-database" title={t("groupDatabase")}>
        <MetricCard
          icon={IconDatabase}
          label={t("totalDatabase")}
          value={num(data.totalDatabase.value)}
          delta={byPercent(data.totalDatabase)}
          sub={t("customersUnit")}
        />
        <MetricCard
          icon={IconUserCheck}
          tone="good"
          label={t("activeCustomer")}
          value={num(data.activeCustomer.value)}
          delta={byPercent(data.activeCustomer)}
          sub={t("shareOfDatabase", { percent: formatPercent(activeShare, locale) })}
          bar={{ percent: activeShare, className: "bg-chart-3" }}
        />
        <MetricCard
          icon={IconUserOff}
          label={t("churnCustomer")}
          value={num(data.churnCustomer.value)}
          delta={byPercent(data.churnCustomer, false)}
          sub={t("shareOfDatabase", { percent: formatPercent(churnShare, locale) })}
          bar={{ percent: churnShare, className: "bg-bad" }}
        />
        <MetricCard
          icon={IconHeartHandshake}
          label={t("clv")}
          value={full(data.clv.value)}
          delta={byPercent(data.clv)}
          sub={t("clvSub")}
        />
      </Group>

      <Group id="group-money" title={t("groupMoney")}>
        <MetricCard
          icon={IconTrendingUp}
          tone="good"
          label={t("potentialRetentionSales")}
          value={full(data.potentialRetentionSales.value)}
          delta={byPercent(data.potentialRetentionSales)}
          hint={t("potentialRetentionSalesHint")}
        />
        <MetricCard
          icon={IconCash}
          label={t("retentionSales")}
          value={full(data.retentionSales.value)}
          delta={byPercent(data.retentionSales)}
          hint={t("retentionSalesHint")}
        />
        <MetricCard
          icon={IconAlertTriangle}
          tone="bad"
          label={t("churnRisk")}
          value={full(data.churnRisk.value)}
          delta={byPercent(data.churnRisk, false)}
          hint={t("churnRiskHint")}
        />
        <MetricCard
          icon={IconPercentage}
          label={t("retentionRate")}
          value={pct(data.retentionRate.value)}
          delta={byPoints(data.retentionRate)}
        />
      </Group>

      <Group id="group-campaign" title={t("groupCampaign")}>
        <MetricCard
          icon={IconSend}
          label={t("totalCampaign")}
          value={num(data.totalCampaign.value)}
          delta={byPercent(data.totalCampaign)}
        />
        <MetricCard
          icon={IconCircleCheck}
          label={t("campaignSuccessRate")}
          value={pct(data.campaignSuccessRate.value)}
          delta={byPoints(data.campaignSuccessRate)}
          sub={t("campaignsSucceeded", {
            count: num(data.campaignsSucceeded),
            total: num(data.totalCampaign.value),
          })}
          hint={t("campaignSuccessRateHint")}
        />
        <MetricCard
          icon={IconRepeat}
          label={t("repeatOrderRate")}
          value={pct(data.repeatOrderRate.value)}
          delta={byPoints(data.repeatOrderRate)}
        />
        <MetricCard
          icon={IconCalendarTime}
          label={t("avgRepeatOrderPeriod")}
          value={num(data.avgRepeatOrderPeriod.value)}
          delta={byPercent(data.avgRepeatOrderPeriod)}
          sub={t("daysUnit")}
        />
      </Group>
    </>
  );
}
