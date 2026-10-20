"use client";

import { useLocale, useTranslations } from "next-intl";
import { IconBulb } from "@tabler/icons-react";
import { Delta } from "@/components/features/overview/delta";
import { Card } from "@/components/ui/card";
import type { OverviewV2Data, SegmentStatV2 } from "@/data/overview-v2";
import { formatNumber, formatPercent } from "@/lib/format";
import { isRiskSegment, SEGMENT_FILL } from "@/lib/segments";

/** Satu batang horizontal; lebarnya relatif terhadap nilai terbesar di chart. */
function Bar({ value, max, color, faded, label }: { value: number; max: number; color: string; faded?: boolean; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="h-2 flex-1">
        <div
          className="h-full rounded-r-full transition-[width] duration-500"
          style={{
            width: `${Math.max((value / max) * 100, 1)}%`,
            background: faded
              ? `repeating-linear-gradient(135deg, ${color} 0 3px, color-mix(in oklab, ${color} 35%, transparent) 3px 6px)`
              : color,
          }}
        />
      </div>
      <span className="w-9 shrink-0 text-right text-2xs text-muted-foreground tabular-nums">{label}</span>
    </div>
  );
}

/**
 * Tampilan bar: tiap segmen punya dua batang, porsi customer (penuh) vs kontribusi sales (arsir).
 * Selisih keduanya langsung menunjukkan segmen yang "lebih bernilai dari ukurannya" dan sebaliknya.
 */
export function SegmentBars({ data }: { data: OverviewV2Data }) {
  const t = useTranslations("OverviewV2");
  const locale = useLocale() as "id" | "en";

  const max = Math.max(...data.segments.flatMap((s) => [s.share, s.salesContribution]));
  // Segmen dengan lift tertinggi (kontribusi sales ÷ porsi customer) jadi insight di bawah chart.
  const top = data.segments.reduce<SegmentStatV2>(
    (best, s) => (s.salesContribution / s.share > best.salesContribution / best.share ? s : best),
    data.segments[0],
  );

  return (
    <Card className="h-full gap-4 rounded-xl px-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium">{t("barTitle")}</p>
          <p className="text-xs text-muted-foreground">{t("barCaption")}</p>
        </div>
        <div className="flex items-center gap-4 text-2xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span aria-hidden className="h-2.5 w-4 rounded-sm bg-foreground/70" />
            {t("barLegendShare")}
          </span>
          <span className="flex items-center gap-1.5">
            <span
              aria-hidden
              className="h-2.5 w-4 rounded-sm"
              style={{
                background:
                  "repeating-linear-gradient(135deg, var(--color-foreground) 0 3px, transparent 3px 6px)",
                opacity: 0.6,
              }}
            />
            {t("barLegendSales")}
          </span>
        </div>
      </div>

      <ul className="flex flex-col">
        {data.segments.map((s) => (
          <li
            key={s.id}
            className="grid grid-cols-[7.5rem_1fr_5.5rem] items-center gap-3 border-b border-dashed py-1.5 last:border-b-0 @2xl/main:grid-cols-[9rem_1fr_6.5rem] [&:nth-child(7)]:border-t [&:nth-child(7)]:border-solid"
          >
            <span className="truncate text-xs font-medium">{t(`segment.${s.id}`)}</span>
            <div className="space-y-0.5" aria-hidden>
              <Bar value={s.share} max={max} color={SEGMENT_FILL[s.id]} label={formatPercent(s.share, locale, 0)} />
              <Bar
                value={s.salesContribution}
                max={max}
                color={SEGMENT_FILL[s.id]}
                faded
                label={`${s.salesContribution}%`}
              />
            </div>
            <span className="sr-only">
              {t("barLegendShare")} {formatPercent(s.share, locale, 0)}, {t("barLegendSales")}{" "}
              {s.salesContribution}%
            </span>
            <div className="flex flex-col items-end">
              <span className="text-sm font-semibold tabular-nums">{formatNumber(s.customers, locale)}</span>
              <Delta value={s.delta} unit="%" upIsGood={!isRiskSegment(s.id)} icon={false} className="text-2xs" />
            </div>
          </li>
        ))}
      </ul>

      <p className="mt-auto flex items-start gap-2 rounded-lg bg-brand-tertiary-subtle px-3 py-2 text-xs">
        <IconBulb className="size-4 shrink-0 text-brand" aria-hidden />
        {t("barInsight", {
          segment: t(`segment.${top.id}`),
          share: formatPercent(top.share, locale, 0),
          sales: `${top.salesContribution}%`,
        })}
      </p>
    </Card>
  );
}
