"use client";

import { useLocale, useTranslations } from "next-intl";
import {
  IconAlertTriangle,
  IconCalendarTime,
  IconCash,
  IconCircleCheck,
  IconDatabase,
  IconHeartHandshake,
  IconRepeat,
  IconSend,
  IconTrendingUp,
  IconUserCheck,
  IconUserOff,
  IconUsers,
  type Icon,
} from "@tabler/icons-react";
import { Card } from "@/components/ui/card";
import type { Metric, OverviewV2Data } from "@/data/overview-v2";
import { Delta } from "@/components/features/overview/delta";
import { formatIDRTight, formatNumber, formatPercent } from "@/lib/format";
import { cn } from "@/lib/utils";
import { HelpHint } from "./help-hint";
import { SectionHeading } from "./section-heading";

interface MetricProps {
  icon: Icon;
  label: string;
  value: string;
  /** Perubahan vs rentang sebelumnya. "%" = persen, "pts" = poin persentase (untuk rasio). */
  delta: { value: number; unit: "%" | "pts"; upIsGood?: boolean };
  /** Penjelasan metrik, tampil sebagai tooltip pada ikon bantuan di samping label. */
  hint?: string;
}

/** Isi satu metrik: label berikon, lalu angka dengan perubahan di sebelah kanannya. */
function MetricBody({ icon: Icon, label, value, delta, hint }: MetricProps) {
  return (
    <>
      <div className="flex items-center gap-2">
        <Icon className="size-5 shrink-0" aria-hidden />
        <p className="text-xs font-medium">{label}</p>
        {hint && <HelpHint text={hint} className="-ml-1" />}
      </div>
      <div className="@container">
        {/* Satu ukuran untuk semua kartu; mengecil bila kartu sempit supaya nominal Rupiah lengkap tidak meluap. */}
        <div className="flex flex-wrap items-center gap-x-1">
          <p className="text-xl font-semibold tabular-nums @[15rem]:text-2xl">{value}</p>
          <Delta value={delta.value} unit={delta.unit} upIsGood={delta.upIsGood} icon={false} className="text-xs" />
        </div>
      </div>
    </>
  );
}

function MetricCard(props: MetricProps) {
  return (
    <Card className="gap-3 rounded-xl px-4">
      <MetricBody {...props} />
    </Card>
  );
}

/** Jumlah/uang: delta dalam persen. Rasio: delta dalam poin persentase. */
/** `upIsGood = false` untuk metrik churn: naik = merah, turun = hijau. */
const byPercent = (m: Metric, upIsGood = true) => ({ value: m.delta, unit: "%" as const, upIsGood });
const byPoints = (m: Metric, upIsGood = true) => ({ value: m.delta, unit: "pts" as const, upIsGood });

/**
 * Customers & Retention: database customer (snapshot) dan uang & retensi (ikut rentang).
 * `aside` tampil di kanan judul (mis. waktu sinkron terakhir).
 */
export function KpiGrid({ data, aside }: { data: OverviewV2Data; aside?: React.ReactNode }) {
  const t = useTranslations("OverviewV2");
  const locale = useLocale() as "id" | "en";
  const num = (n: number) => formatNumber(n, locale);
  const full = (n: number) => formatIDRTight(n, locale);

  return (
    <section aria-labelledby="group-customers" className="space-y-3">
      <SectionHeading id="group-customers" icon={IconUsers} title={t("groupCustomers")} aside={aside} />
      <div className="grid gap-3 @xl/main:grid-cols-2 @4xl/main:grid-cols-4">
        <MetricCard
          icon={IconDatabase}
          label={t("totalDatabase")}
          value={num(data.totalDatabase.value)}
          delta={byPercent(data.totalDatabase)}
        />
        <MetricCard
          icon={IconUserCheck}
          label={t("activeCustomer")}
          value={num(data.activeCustomer.value)}
          delta={byPercent(data.activeCustomer)}
        />
        <MetricCard
          icon={IconUserOff}
          label={t("churnCustomer")}
          value={num(data.churnCustomer.value)}
          delta={byPercent(data.churnCustomer, false)}
        />
        <MetricCard
          icon={IconHeartHandshake}
          label={t("clv")}
          value={full(data.clv.value)}
          delta={byPercent(data.clv)}
          hint={t("clvHint")}
        />
        <MetricCard
          icon={IconTrendingUp}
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
          label={t("churnRisk")}
          value={full(data.churnRisk.value)}
          delta={byPercent(data.churnRisk, false)}
          hint={t("churnRiskHint")}
        />
        <MetricCard
          icon={IconRepeat}
          label={t("retentionRate")}
          value={formatPercent(data.retentionRate.value, locale, 2)}
          delta={byPoints(data.retentionRate)}
          hint={t("retentionRateHint")}
        />
      </div>
    </section>
  );
}

/**
 * Empat metrik campaign & order dalam satu kartu, dipisah garis tipis. Di layar lebar tiap metrik
 * dibagi rata setinggi kolom kanan (Retention Sales dari campaign + Active Campaigns).
 */
export function CampaignMetricsCard({ data, className }: { data: OverviewV2Data; className?: string }) {
  const t = useTranslations("OverviewV2");
  const locale = useLocale() as "id" | "en";
  const num = (n: number) => formatNumber(n, locale);
  const pct = (n: number) => formatPercent(n, locale, 2);

  const metrics: MetricProps[] = [
    { icon: IconSend, label: t("totalCampaign"), value: num(data.totalCampaign.value), delta: byPercent(data.totalCampaign) },
    {
      icon: IconCircleCheck,
      label: t("campaignSuccessRate"),
      value: pct(data.campaignSuccessRate.value),
      delta: byPoints(data.campaignSuccessRate),
    },
    {
      icon: IconRepeat,
      label: t("repeatOrderRate"),
      value: pct(data.repeatOrderRate.value),
      delta: byPoints(data.repeatOrderRate),
    },
    {
      icon: IconCalendarTime,
      label: t("avgRepeatOrderPeriod"),
      value: t("daysValue", { count: num(data.avgRepeatOrderPeriod.value) }),
      delta: byPercent(data.avgRepeatOrderPeriod),
    },
  ];

  return (
    <Card className={cn("gap-0 rounded-2xl py-0", className)}>
      <ul className="flex flex-1 flex-col">
        {metrics.map((m) => (
          <li
            key={m.label}
            className="relative flex flex-1 flex-col justify-center gap-3 p-4 not-last:after:absolute not-last:after:inset-x-4 not-last:after:bottom-0 not-last:after:h-px not-last:after:bg-border"
          >
            <MetricBody {...m} />
          </li>
        ))}
      </ul>
    </Card>
  );
}
