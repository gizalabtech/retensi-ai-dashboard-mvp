"use client";

import { useId, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Delta } from "@/components/features/overview/delta";
import { MessageCard, PersonasCard, StrategyCard } from "@/components/features/journeys/segment-detail";
import { PersonaPerformance, StrategyResults } from "@/components/features/journeys/segment-results";
import { LockedSection } from "@/components/locked-section";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { getSegmentResults } from "@/data/journey-results";
import type { SegmentJourney } from "@/data/journeys";
import type { SegmentStatV2 } from "@/data/overview-v2";
import { planAtLeast } from "@/lib/access";
import { formatIDR, formatNumber, formatPercent } from "@/lib/format";
import { isRiskSegment, SEGMENT_ACCENT, SEGMENT_BADGE, SEGMENT_TINT } from "@/lib/segments";
import { cn } from "@/lib/utils";
import { useWorkspace } from "@/store/workspace";

type Tab = "strategy" | "results";
const TABS: Tab[] = ["strategy", "results"];

function Stat({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0 rounded-lg border bg-card px-3 py-2.5">
      <p className="truncate text-2xs text-muted-foreground">{label}</p>
      <div className="flex flex-wrap items-baseline gap-x-1.5">{children}</div>
    </div>
  );
}

function DrawerHeader({
  stat,
  index,
  total,
  journey,
}: {
  stat: SegmentStatV2;
  index: number;
  total: number;
  journey: SegmentJourney;
}) {
  const t = useTranslations("Journeys");
  const ts = useTranslations("OverviewV2.segment");
  const locale = useLocale() as "id" | "en";
  const risk = isRiskSegment(stat.id);

  return (
    <div className={cn("flex flex-col gap-4 border-b px-6 pt-5 pb-4 pr-14", SEGMENT_TINT[stat.id])}>
      <div className="flex flex-wrap items-center gap-3">
        <span aria-hidden className={cn("size-3.5 shrink-0 rounded-full", SEGMENT_ACCENT[stat.id])} />
        <SheetTitle className="text-2xl font-semibold">{ts(stat.id)}</SheetTitle>
        <span className="rounded-full bg-muted px-2 py-0.5 text-2xs text-muted-foreground">
          {t("segmentOf", { index: index + 1, total })}
        </span>
        <span className={cn("rounded-full px-2 py-0.5 text-2xs", SEGMENT_BADGE[stat.id])}>
          {risk ? t("churnGroup") : t("activeGroup")}
        </span>
      </div>
      <SheetDescription className="text-xs">{journey.definition}</SheetDescription>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Stat label={t("statCustomers")}>
          <span className="text-xl font-semibold tabular-nums">{formatNumber(stat.customers, locale)}</span>
          <Delta value={stat.delta} unit="%" upIsGood={!risk} className="text-2xs" />
        </Stat>
        <Stat label={t("statShare")}>
          <span className="text-xl font-semibold tabular-nums">{formatPercent(stat.share, locale, 0)}</span>
        </Stat>
        <Stat label={t("statAvgTrx")}>
          <span className="text-xl font-semibold tabular-nums">{formatIDR(stat.avgTrx, locale)}</span>
        </Stat>
        <Stat label={t("statSales")}>
          <span className="text-xl font-semibold tabular-nums">{stat.salesContribution}%</span>
        </Stat>
      </div>
    </div>
  );
}

/**
 * Drawer detail segmen: tab Strategy (strategi, persona AI, pesan campaign + Publish) dan
 * tab Results (performa persona, hasil strategi). Publish membuka wizard campaign di halaman baru.
 * Parent memberi `key` baru tiap drawer dibuka, supaya selalu mulai dari tab Strategy.
 */
export function SegmentDrawer({
  open,
  onClose,
  stat,
  index,
  total,
  journey,
}: {
  open: boolean;
  onClose: () => void;
  stat: SegmentStatV2;
  index: number;
  total: number;
  journey: SegmentJourney;
}) {
  const t = useTranslations("Journeys2");
  const { plan } = useWorkspace();
  const aiEnabled = planAtLeast(plan, "pro");
  const results = getSegmentResults(stat.id, journey);
  const [tab, setTab] = useState<Tab>("strategy");
  const baseId = useId();

  return (
    <Sheet open={open} onOpenChange={(next) => !next && onClose()}>
      <SheetContent className="w-full gap-0 p-0 data-[side=right]:sm:max-w-[960px]">
        <DrawerHeader stat={stat} index={index} total={total} journey={journey} />

        <div role="tablist" aria-label={t("tabsLabel")} className="flex gap-1 border-b px-6">
          {TABS.map((id) => {
            const on = tab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                id={`${baseId}-tab-${id}`}
                aria-selected={on}
                aria-controls={`${baseId}-panel-${id}`}
                onClick={() => setTab(id)}
                className={cn(
                  "-mb-px border-b-2 px-3 py-2.5 text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  on
                    ? "border-brand font-medium text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground",
                )}
              >
                {t(id === "strategy" ? "tabStrategy" : "tabResults")}
              </button>
            );
          })}
        </div>

        {/* Container bernama: layout dua kolom kartu mengikuti lebar drawer, bukan lebar halaman. */}
        <div className="@container/drawer min-h-0 flex-1 overflow-y-auto p-6">
          {tab === "strategy" ? (
            <div
              role="tabpanel"
              id={`${baseId}-panel-strategy`}
              aria-labelledby={`${baseId}-tab-strategy`}
              className="flex flex-col gap-3"
            >
              <div className="flex flex-col gap-3 @2xl/drawer:flex-row">
                <div className="flex min-w-0 flex-1 flex-col [&>section]:flex-1">
                  <StrategyCard journey={journey} customers={stat.customers} />
                </div>
                <div className="@2xl/drawer:w-[340px] @2xl/drawer:shrink-0">
                  <LockedSection requires="pro" className="h-full">
                    <PersonasCard personas={journey.personas} customers={stat.customers} />
                  </LockedSection>
                </div>
              </div>
              <MessageCard
                key={stat.id}
                segmentId={stat.id}
                journey={journey}
                customers={stat.customers}
                aiEnabled={aiEnabled}
              />
            </div>
          ) : (
            <div
              role="tabpanel"
              id={`${baseId}-panel-results`}
              aria-labelledby={`${baseId}-tab-results`}
              className="flex flex-col gap-3 @2xl/drawer:flex-row"
            >
              <div className="min-w-0 flex-1">
                <LockedSection requires="pro" className="h-full">
                  <PersonaPerformance results={results} journey={journey} />
                </LockedSection>
              </div>
              <StrategyResults results={results} journey={journey} inDrawer />
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
