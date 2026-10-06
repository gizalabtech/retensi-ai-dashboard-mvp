"use client";

import { useLocale, useTranslations } from "next-intl";
import { Delta } from "@/components/features/overview/delta";
import { QuotaCard } from "@/components/features/overview/quota-card";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { OverviewV2Data } from "@/data/overview-v2";
import type { Plan } from "@/data/types";
import { formatIDR, formatPercent } from "@/lib/format";
import { NextBestActions } from "./next-best-actions";

/**
 * Pola "stat card" shadcn: label di `CardDescription`, angka di `CardTitle`, perubahan di
 * `CardAction`, rincian di `CardFooter`. Hanya angka penjualan, tanpa biaya dan tanpa ROI
 * (ROI ada di Reports, khusus Pro+).
 */
function CampaignSalesCard({ data }: { data: OverviewV2Data }) {
  const t = useTranslations("OverviewV2");
  const locale = useLocale() as "id" | "en";

  return (
    <Card>
      <CardHeader>
        <CardDescription>{t("campaignSalesTitle")}</CardDescription>
        <CardTitle className="text-3xl font-semibold tabular-nums">
          {formatIDR(data.campaignRetentionSales.value, locale)}
        </CardTitle>
        <CardAction>
          <Delta value={data.campaignRetentionSales.delta} unit="%" />
        </CardAction>
      </CardHeader>
      <CardFooter className="mt-auto flex-col items-stretch gap-2">
        <div className="flex items-center justify-between gap-3">
          <span className="text-muted-foreground">{t("campaignSalesShare")}</span>
          <span className="font-medium tabular-nums">
            {formatPercent(data.campaignShare, locale, 0)}
          </span>
        </div>
        <Progress value={data.campaignShare} aria-label={t("campaignSalesShare")} />
      </CardFooter>
    </Card>
  );
}

/**
 * Bento tiga kartu. Susunan mengikuti lebar area konten (container query `@container/main`
 * di halaman), bukan lebar layar, jadi tetap rapi saat sidebar dibuka/ditutup.
 *
 * - Lebar (≥ @4xl): Rekomendasi aksi tinggi di kiri; Retention Sales dari campaign dan Plan
 *   quota bertumpuk di kanan. Tinggi kedua sisi hampir sama, sisa ruang dibagi rata oleh grid.
 * - Sempit: ketiganya menumpuk satu kolom (Retention Sales, Rekomendasi aksi, Plan quota).
 */
export function BentoSection({ data, plan }: { data: OverviewV2Data; plan: Plan }) {
  const t = useTranslations("OverviewV2");

  return (
    <section aria-label={t("groupPlan")} className="grid gap-4 @4xl/main:grid-cols-12">
      <div className="*:h-full @4xl/main:col-span-5 @4xl/main:col-start-8 @4xl/main:row-start-1">
        <CampaignSalesCard data={data} />
      </div>
      <div className="*:h-full @4xl/main:col-span-7 @4xl/main:col-start-1 @4xl/main:row-span-2 @4xl/main:row-start-1">
        <NextBestActions data={data} />
      </div>
      <div className="*:h-full @4xl/main:col-span-5 @4xl/main:col-start-8 @4xl/main:row-start-2">
        <QuotaCard usage={data.usage} plan={plan} />
      </div>
    </section>
  );
}
