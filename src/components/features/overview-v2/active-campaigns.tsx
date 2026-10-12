"use client";

import { useLocale, useTranslations } from "next-intl";
import { IconChevronRight } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { ActiveCampaign, OverviewV2Data } from "@/data/overview-v2";
import { Link } from "@/i18n/navigation";
import { formatIDR, formatNumber, formatPercent } from "@/lib/format";

function CampaignRow({ campaign }: { campaign: ActiveCampaign }) {
  const t = useTranslations("OverviewV2");
  const locale = useLocale() as "id" | "en";
  const num = (n: number) => formatNumber(n, locale);
  const progress = Math.min((campaign.sent / campaign.audience) * 100, 100);
  const { result } = campaign;

  return (
    <li className="space-y-2">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-0.5">
          <p className="truncate text-xs font-medium">{campaign.name}</p>
          <span className="inline-flex rounded-full bg-muted px-2 py-0.5 text-2xs text-muted-foreground">
            {t(`activeGoal.${campaign.goal}`)}
          </span>
        </div>
        {/* Hasil sementara: Retention Sales untuk tujuan sales, metrik sendiri untuk non-sales (tidak dicampur). */}
        <div className="shrink-0 text-right">
          <p className="text-xs font-medium tabular-nums">
            {result.kind === "retentionSales"
              ? formatIDR(result.value, locale)
              : formatPercent(result.value, locale)}
          </p>
          <p className="text-2xs text-muted-foreground">{t(`activeResult.${result.kind}`)}</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="h-1 flex-1 overflow-hidden rounded-full bg-muted" aria-hidden>
          <div className="h-full rounded-full bg-primary" style={{ width: `${progress}%` }} />
        </div>
        <p className="shrink-0 text-2xs text-muted-foreground tabular-nums">
          {t("activeSent", { sent: num(campaign.sent), audience: num(campaign.audience) })}
        </p>
      </div>
    </li>
  );
}

/** Ringkasan campaign yang sedang berjalan; daftar lengkap ada di halaman Campaigns. */
export function ActiveCampaignsCard({ data }: { data: OverviewV2Data }) {
  const t = useTranslations("OverviewV2");
  const { total, items } = data.activeCampaigns;

  return (
    <Card className="rounded-[14px] @4xl/main:min-h-80.5">
      <CardHeader className="gap-0">
        <CardTitle className="flex items-center gap-2 text-xl font-semibold">
          {t("activeTitle")}
          {total > 0 && (
            <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium tabular-nums">
              {total}
            </span>
          )}
        </CardTitle>
        <CardAction>
          <Link
            href="/campaigns"
            className="flex items-center gap-0.5 rounded-md text-xs font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          >
            {t("activeViewAll")}
            <IconChevronRight className="size-4" aria-hidden />
          </Link>
        </CardAction>
      </CardHeader>
      <CardContent className="flex-1">
        {items.length > 0 ? (
          <ul className="space-y-4">
            {items.map((c) => (
              <CampaignRow key={c.id} campaign={c} />
            ))}
          </ul>
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 py-6 text-center">
            <p className="text-xs text-muted-foreground">{t("activeEmpty")}</p>
            <Button size="sm" asChild>
              <Link href="/campaigns">{t("nbaCreate")}</Link>
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
