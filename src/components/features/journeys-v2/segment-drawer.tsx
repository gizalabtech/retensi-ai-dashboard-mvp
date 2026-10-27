"use client";

import { useLocale, useTranslations } from "next-intl";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import type { SegmentJourney } from "@/data/journeys";
import type { RecommendationV2, SegmentStatV2 } from "@/data/overview-v2";
import { formatIDR, formatNumber, formatPercent } from "@/lib/format";
import { SEGMENT_ACCENT, SEGMENT_TINT } from "@/lib/segments";
import { cn } from "@/lib/utils";
import { StrategyReview } from "./strategy-review";

function Stat({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0 rounded-lg border bg-card px-3 py-2.5">
      <p className="truncate text-xs text-muted-foreground">{label}</p>
      <div className="flex flex-wrap items-center gap-x-1.5 text-xl font-semibold tabular-nums">{children}</div>
    </div>
  );
}

function DrawerHeader({ stat, journey }: { stat: SegmentStatV2; journey: SegmentJourney }) {
  const t = useTranslations("Journeys");
  const ts = useTranslations("OverviewV2.segment");
  const locale = useLocale() as "id" | "en";

  return (
    <div className={cn("flex flex-col gap-4 px-6 pt-12 pb-6", SEGMENT_TINT[stat.id])}>
      <div className="flex items-center gap-3">
        <span aria-hidden className={cn("size-3.5 shrink-0 rounded-full", SEGMENT_ACCENT[stat.id])} />
        <SheetTitle className="text-2xl leading-8 font-semibold">{ts(stat.id)}</SheetTitle>
      </div>
      <SheetDescription className="text-xs">{journey.definition}</SheetDescription>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <Stat label={t("statCustomers")}>
          <span>{formatNumber(stat.customers, locale)}</span>
          <span className="rounded-full bg-border px-2.5 py-0.5 text-xs font-medium">
            <span className="sr-only">{t("statShare")}: </span>
            {formatPercent(stat.share, locale, 0)}
          </span>
        </Stat>
        <Stat label={t("statAvgTrx")}>{formatIDR(stat.avgTrx, locale)}</Stat>
        <Stat label={t("statSales")}>{stat.salesContribution}%</Stat>
      </div>
    </div>
  );
}

/**
 * Drawer detail segmen (960px): header segmen dengan tiga statistik, lalu review pesan campaign per profil
 * dan ringkasan campaign (StrategyReview). Parent me-remount drawer tiap dibuka supaya mulai dari profil
 * pertama; draf yang tersimpan hidup di luar drawer. Dipakai di Customer Journey dan di kartu Actions Overview.
 */
export function SegmentDrawer({
  open,
  onClose,
  stat,
  journey,
  recommendation,
}: {
  open: boolean;
  onClose: () => void;
  stat: SegmentStatV2;
  journey: SegmentJourney;
  recommendation?: RecommendationV2;
}) {
  return (
    <Sheet open={open} onOpenChange={(next) => !next && onClose()}>
      <SheetContent className="@container/drawer w-full gap-0 p-0 data-[side=right]:sm:max-w-[960px]">
        <DrawerHeader stat={stat} journey={journey} />
        <StrategyReview key={stat.id} stat={stat} journey={journey} recommendation={recommendation} />
      </SheetContent>
    </Sheet>
  );
}
