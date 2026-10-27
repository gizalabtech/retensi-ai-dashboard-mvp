"use client";

import { useLocale, useTranslations } from "next-intl";
import { IconCash, IconSend, IconUsers, type Icon } from "@tabler/icons-react";
import { Card } from "@/components/ui/card";
import type { OverviewV2Data } from "@/data/overview-v2";
import { formatIDR, formatNumber } from "@/lib/format";

function SummaryCard({ icon: Icon, label, value, hint }: { icon: Icon; label: string; value: string; hint: string }) {
  return (
    <Card className="gap-3 rounded-xl px-4">
      <div className="flex items-center gap-2">
        <Icon className="size-5 shrink-0" aria-hidden />
        <p className="text-sm font-medium">{label}</p>
      </div>
      <div className="@container flex flex-col gap-3">
        <p className="text-xl font-semibold tabular-nums @[15rem]:text-2xl">{value}</p>
        <p className="text-xs font-medium text-muted-foreground">{hint}</p>
      </div>
    </Card>
  );
}

/**
 * Ringkasan di atas daftar segmen: total customer, total sales, dan campaign yang sedang berjalan di
 * semua segmen. Angka sama dengan Overview (30 hari terakhir), jadi daftar di bawahnya tinggal dirinci per segmen.
 */
export function SummaryCards({ data }: { data: OverviewV2Data }) {
  const t = useTranslations("Journeys2");
  const locale = useLocale() as "id" | "en";
  const segmentsWithCampaigns = data.segments.filter((s) => s.activeCampaigns > 0).length;

  return (
    <section aria-label={t("summaryLabel")} className="grid gap-4 sm:grid-cols-3">
      <SummaryCard
        icon={IconUsers}
        label={t("summaryCustomers")}
        value={formatNumber(data.totalDatabase.value, locale)}
        hint={t("summaryCustomersHint", { count: data.segments.length })}
      />
      <SummaryCard
        icon={IconCash}
        label={t("summarySales")}
        value={formatIDR(data.retentionSales.value, locale)}
        hint={t("summarySalesHint")}
      />
      <SummaryCard
        icon={IconSend}
        label={t("summaryCampaigns")}
        value={formatNumber(data.activeCampaigns.total, locale)}
        hint={t("summaryCampaignsHint", { count: segmentsWithCampaigns })}
      />
    </section>
  );
}
