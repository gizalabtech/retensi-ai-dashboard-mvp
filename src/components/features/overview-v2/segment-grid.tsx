"use client";

import { useSyncExternalStore } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  IconChartBarPopular,
  IconChartDonut,
  IconLayoutDashboard,
  IconLayoutGrid,
  type Icon,
} from "@tabler/icons-react";
import { Delta } from "@/components/features/overview/delta";
import { Card } from "@/components/ui/card";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { OverviewV2Data } from "@/data/overview-v2";
import { formatIDR, formatNumber, formatPercent } from "@/lib/format";
import { isRiskSegment, SEGMENT_ACCENT, SEGMENT_SHARE_PILL, SEGMENT_TINT } from "@/lib/segments";
import { cn } from "@/lib/utils";
import { HelpHint } from "./help-hint";
import { NextBestActions } from "./next-best-actions";
import { SectionHeading } from "./section-heading";
import { SegmentBars } from "./segment-bars";
import { SegmentDonut } from "./segment-donut";

type SegmentView = "grid" | "donut" | "bar";

const VIEWS: { id: SegmentView; icon: Icon; label: "viewGrid" | "viewDonut" | "viewBar" }[] = [
  { id: "grid", icon: IconLayoutGrid, label: "viewGrid" },
  { id: "donut", icon: IconChartDonut, label: "viewDonut" },
  { id: "bar", icon: IconChartBarPopular, label: "viewBar" },
];

// Pilihan view disimpan di localStorage supaya bertahan antar kunjungan; server selalu merender grid.
const VIEW_KEY = "retensi-segment-view";
const viewListeners = new Set<() => void>();

function readView(): SegmentView {
  const v = localStorage.getItem(VIEW_KEY);
  return v === "donut" || v === "bar" ? v : "grid";
}

function useSegmentView() {
  const view = useSyncExternalStore(
    (cb) => {
      viewListeners.add(cb);
      return () => viewListeners.delete(cb);
    },
    readView,
    () => "grid" as const,
  );
  const setView = (next: SegmentView) => {
    localStorage.setItem(VIEW_KEY, next);
    viewListeners.forEach((cb) => cb());
  };
  return [view, setView] as const;
}

function StatRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 text-xs">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium tabular-nums">{value}</span>
    </div>
  );
}

function SegmentCards({ data }: { data: OverviewV2Data }) {
  const t = useTranslations("OverviewV2");
  const locale = useLocale() as "id" | "en";

  return (
    <ul className="grid gap-3 @2xl/main:grid-cols-2 @4xl/main:grid-cols-3">
      {data.segments.map((s) => {
        const risk = isRiskSegment(s.id);
        return (
          <li key={s.id}>
            <Card className={cn("h-full gap-3 rounded-xl px-4", SEGMENT_TINT[s.id])}>
              <div className="flex items-center gap-2">
                <span aria-hidden className={cn("size-3 shrink-0 rounded-full", SEGMENT_ACCENT[s.id])} />
                <p className="text-xs font-medium">{t(`segment.${s.id}`)}</p>
                <span
                  className={cn(
                    "rounded-full px-2.5 py-0.5 text-2xs font-medium tabular-nums",
                    SEGMENT_SHARE_PILL[s.id],
                  )}
                >
                  <span className="sr-only">{t("shareOfDatabaseLabel")} </span>
                  {formatPercent(s.share, locale, 0)}
                </span>
                <HelpHint text={t("segmentShareHint")} className="-ml-1" />
              </div>

              <div className="flex flex-wrap items-center gap-x-1">
                <p className="text-2xl font-semibold tabular-nums">
                  {formatNumber(s.customers, locale)}
                  <span className="sr-only"> {t("customersUnit")}</span>
                </p>
                {/* Segmen berisiko: jumlah customer naik = buruk (merah), turun = baik (hijau). */}
                <Delta value={s.delta} unit="%" upIsGood={!risk} icon={false} className="text-xs" />
              </div>

              <div className="mt-auto space-y-1 border-t pt-3">
                <StatRow label={t("avgTrx")} value={formatIDR(s.avgTrx, locale)} />
                <StatRow label={t("salesContribution")} value={`${s.salesContribution}%`} />
              </div>
            </Card>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Customer Segmentation: 9 segmen RFM dengan kartu Actions di kanannya. User bisa memilih tampilan
 * grid kartu (3×3), donut (komposisi database), atau bar (porsi customer vs kontribusi sales).
 * Di layar lebar area segmen dan Actions berbagi grid 4 kolom, jadi kolom Actions selebar satu kartu KPI.
 */
export function SegmentGrid({ data }: { data: OverviewV2Data }) {
  const t = useTranslations("OverviewV2");
  const [view, setView] = useSegmentView();

  return (
    <section aria-labelledby="rfm-heading" className="space-y-3">
      <SectionHeading
        id="rfm-heading"
        icon={IconLayoutDashboard}
        title={t("segmentsTitle")}
        aside={
          <ToggleGroup
            type="single"
            variant="outline"
            spacing={2}
            value={view}
            aria-label={t("segmentViewLabel")}
            onValueChange={(next) => {
              if (next) setView(next as SegmentView);
            }}
          >
            {VIEWS.map(({ id, icon: ViewIcon, label }) => (
              <ToggleGroupItem
                key={id}
                value={id}
                aria-label={t(label)}
                className="h-9 gap-1.5 rounded-lg bg-card px-3 text-xs font-medium shadow-xs data-[state=on]:bg-muted"
              >
                <ViewIcon className="size-4" aria-hidden />
                <span className="hidden @2xl/main:inline">{t(label)}</span>
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        }
      />

      <div className="grid gap-3 @5xl/main:grid-cols-4">
        <div className="@5xl/main:col-span-3">
          {view === "grid" && <SegmentCards data={data} />}
          {view === "donut" && <SegmentDonut data={data} />}
          {view === "bar" && <SegmentBars data={data} />}
        </div>
        <NextBestActions data={data} />
      </div>
    </section>
  );
}
