"use client";

import { useLocale, useTranslations } from "next-intl";
import { IconLayoutDashboard } from "@tabler/icons-react";
import { Delta } from "@/components/features/overview/delta";
import { Card } from "@/components/ui/card";
import type { OverviewV2Data } from "@/data/overview-v2";
import { formatIDR, formatNumber, formatPercent } from "@/lib/format";
import { isRiskSegment, SEGMENT_ACCENT, SEGMENT_SHARE_PILL, SEGMENT_TINT } from "@/lib/segments";
import { cn } from "@/lib/utils";
import { HelpHint } from "./help-hint";
import { NextBestActions } from "./next-best-actions";
import { SectionHeading } from "./section-heading";

function StatRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 text-xs">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium tabular-nums">{value}</span>
    </div>
  );
}

/**
 * Customer Segmentation: 9 segmen RFM (3×3) dengan kartu Actions di kanannya. Di layar lebar keduanya
 * berbagi grid 4 kolom, jadi kolom Actions selebar satu kartu KPI di atasnya dan setinggi grid segmen.
 */
export function SegmentGrid({ data }: { data: OverviewV2Data }) {
  const t = useTranslations("OverviewV2");
  const locale = useLocale() as "id" | "en";

  return (
    <section aria-labelledby="rfm-heading" className="space-y-3">
      <SectionHeading id="rfm-heading" icon={IconLayoutDashboard} title={t("segmentsTitle")} />

      <div className="grid gap-3 @5xl/main:grid-cols-4">
        <ul className="grid gap-3 @2xl/main:grid-cols-2 @4xl/main:grid-cols-3 @5xl/main:col-span-3">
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
        <NextBestActions data={data} />
      </div>
    </section>
  );
}
