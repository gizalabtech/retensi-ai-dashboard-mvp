"use client";

import { useLocale, useTranslations } from "next-intl";
import { IconClipboard } from "@tabler/icons-react";
import { Delta } from "@/components/features/overview/delta";
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { OverviewV2Data } from "@/data/overview-v2";
import { formatIDR, formatPercent } from "@/lib/format";
import { ActiveCampaignsCard } from "./active-campaigns";
import { HelpHint } from "./help-hint";
import { CampaignMetricsCard } from "./kpi-grid";
import { SectionHeading } from "./section-heading";

/**
 * Pola "stat card" shadcn: label di `CardDescription`, angka + perubahan sebaris, porsi dari total di
 * `CardContent`. Hanya angka penjualan, tanpa biaya dan tanpa ROI (ROI ada di Reports, khusus Pro+).
 */
function CampaignSalesCard({ data }: { data: OverviewV2Data }) {
  const t = useTranslations("OverviewV2");
  const locale = useLocale() as "id" | "en";

  return (
    <Card className="rounded-[14px]">
      <CardHeader className="gap-0">
        <CardDescription className="flex items-center gap-1 text-xs">
          {t("campaignSalesTitle")}
          <HelpHint text={t("campaignSalesHint")} />
        </CardDescription>
        <div className="flex flex-wrap items-center gap-x-1">
          <p className="text-2xl font-semibold tabular-nums">{formatIDR(data.campaignRetentionSales.value, locale)}</p>
          <Delta value={data.campaignRetentionSales.delta} unit="%" icon={false} className="text-xs" />
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex items-center justify-between gap-3 text-xs">
          <span className="text-muted-foreground">{t("campaignSalesShare")}</span>
          <span className="font-medium tabular-nums">{formatPercent(data.campaignShare, locale, 0)}</span>
        </div>
        <Progress value={data.campaignShare} aria-label={t("campaignSalesShare")} />
      </CardContent>
    </Card>
  );
}

/**
 * Campaigns and Sales. Susunan mengikuti lebar area konten (container query `@container/main`),
 * bukan lebar layar, jadi tetap rapi saat sidebar dibuka/ditutup.
 *
 * - Lebar (≥ @4xl): kartu 4 metrik campaign (300px) di kiri, setinggi kolom kanan yang berisi
 *   Retention Sales dari campaign dan Active Campaigns.
 * - Sempit: semuanya menumpuk satu kolom.
 */
export function BentoSection({ data }: { data: OverviewV2Data }) {
  const t = useTranslations("OverviewV2");

  return (
    <section aria-labelledby="group-campaign" className="space-y-3">
      <SectionHeading id="group-campaign" icon={IconClipboard} title={t("groupCampaign")} />
      <div className="grid gap-3 @4xl/main:grid-cols-[300px_minmax(0,1fr)]">
        <CampaignMetricsCard data={data} />
        <div className="flex min-w-0 flex-col gap-3">
          <CampaignSalesCard data={data} />
          <div className="flex-1 *:h-full">
            <ActiveCampaignsCard data={data} />
          </div>
        </div>
      </div>
    </section>
  );
}
