"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Cell, Pie, PieChart } from "recharts";
import { Delta } from "@/components/features/overview/delta";
import { Card } from "@/components/ui/card";
import { ChartContainer, type ChartConfig } from "@/components/ui/chart";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { OverviewV2Data, SegmentIdV2 } from "@/data/overview-v2";
import { formatIDR, formatNumber, formatPercent } from "@/lib/format";
import { isRiskSegment, RISK_SEGMENTS, SEGMENT_ACCENT, SEGMENT_FILL } from "@/lib/segments";
import { cn } from "@/lib/utils";

type DonutMetric = "customers" | "sales";

/**
 * Tampilan donut: komposisi 9 segmen, bisa berdasarkan jumlah customer atau kontribusi sales.
 * Hover/fokus di irisan atau baris legenda menyorot segmen yang sama dan mengisi label tengah.
 */
export function SegmentDonut({ data }: { data: OverviewV2Data }) {
  const t = useTranslations("OverviewV2");
  const locale = useLocale() as "id" | "en";
  const [metric, setMetric] = useState<DonutMetric>("customers");
  const [activeId, setActiveId] = useState<SegmentIdV2 | null>(null);

  const total = data.segments.reduce((sum, s) => sum + s.customers, 0);
  const churnShare = data.segments
    .filter((s) => RISK_SEGMENTS.includes(s.id))
    .reduce((sum, s) => sum + s.share, 0);
  const active = data.segments.find((s) => s.id === activeId);

  const chartData = data.segments.map((s) => ({
    id: s.id,
    value: metric === "customers" ? s.customers : s.salesContribution,
  }));
  const config = Object.fromEntries(
    data.segments.map((s) => [s.id, { label: t(`segment.${s.id}`), color: SEGMENT_FILL[s.id] }]),
  ) satisfies ChartConfig;

  return (
    <Card className="h-full gap-5 rounded-xl px-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium">{t("donutTitle")}</p>
          <p className="text-xs text-muted-foreground">
            {metric === "customers" ? t("donutCaptionCustomers") : t("donutCaptionSales")}
          </p>
        </div>
        <ToggleGroup
          type="single"
          variant="outline"
          spacing={0}
          size="sm"
          value={metric}
          aria-label={t("donutMetricLabel")}
          onValueChange={(next) => {
            if (next) setMetric(next as DonutMetric);
          }}
        >
          <ToggleGroupItem value="customers" className="px-3 text-xs data-[state=on]:bg-muted">
            {t("metricCustomers")}
          </ToggleGroupItem>
          <ToggleGroupItem value="sales" className="px-3 text-xs data-[state=on]:bg-muted">
            {t("metricSales")}
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      <div className="grid items-center gap-6 @3xl/main:grid-cols-[minmax(0,15rem)_1fr]">
        <div className="mx-auto w-full max-w-60 space-y-4">
          <div className="relative">
            <ChartContainer config={config} className="aspect-square w-full">
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="id"
                  innerRadius="68%"
                  outerRadius="100%"
                  paddingAngle={1.5}
                  cornerRadius={4}
                  stroke="none"
                  startAngle={90}
                  endAngle={-270}
                  onMouseEnter={(_, i) => setActiveId(chartData[i].id)}
                  onMouseLeave={() => setActiveId(null)}
                >
                  {chartData.map((d) => (
                    <Cell
                      key={d.id}
                      fill={SEGMENT_FILL[d.id]}
                      className="transition-opacity duration-200"
                      opacity={activeId && activeId !== d.id ? 0.25 : 1}
                    />
                  ))}
                </Pie>
              </PieChart>
            </ChartContainer>

            {/* Label tengah: total database, atau segmen yang sedang disorot. */}
            <div
              aria-live="polite"
              className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-10 text-center"
            >
              {active ? (
                <>
                  <p className="text-2xs font-medium text-muted-foreground">{t(`segment.${active.id}`)}</p>
                  <p className="text-2xl font-semibold tabular-nums">
                    {metric === "customers"
                      ? formatNumber(active.customers, locale)
                      : `${active.salesContribution}%`}
                  </p>
                  <p className="text-2xs text-muted-foreground tabular-nums">
                    {metric === "customers"
                      ? t("donutShareOfDb", { share: formatPercent(active.share, locale, 1) })
                      : t("donutSalesOf")}
                  </p>
                </>
              ) : (
                <>
                  <p className="text-2xs font-medium text-muted-foreground">{t("totalDatabase")}</p>
                  <p className="text-2xl font-semibold tabular-nums">{formatNumber(total, locale)}</p>
                  <p className="text-2xs text-muted-foreground">{t("donutSegmentsCount", { count: 9 })}</p>
                </>
              )}
            </div>
          </div>

          {/* Pembagian Active vs Churn: dua kelompok besar dari 9 segmen. */}
          <div className="space-y-1.5">
            <div className="flex h-1.5 overflow-hidden rounded-full bg-muted">
              <div className="bg-green-500" style={{ width: `${100 - churnShare}%` }} />
              <div className="bg-red-500" style={{ width: `${churnShare}%` }} />
            </div>
            <div className="flex justify-between gap-3 text-2xs text-muted-foreground">
              <span className="flex flex-col">
                {t("activeCustomer")}
                <span className="text-xs font-semibold text-foreground tabular-nums">
                  {formatPercent(100 - churnShare, locale, 0)}
                </span>
              </span>
              <span className="flex flex-col items-end">
                {t("churnCustomer")}
                <span className="text-xs font-semibold text-foreground tabular-nums">
                  {formatPercent(churnShare, locale, 0)}
                </span>
              </span>
            </div>
          </div>
        </div>

        <ul className="grid gap-x-6 @2xl/main:grid-cols-2 @3xl/main:grid-cols-1">
          {data.segments.map((s) => (
            <li key={s.id}>
              <button
                type="button"
                onMouseEnter={() => setActiveId(s.id)}
                onMouseLeave={() => setActiveId(null)}
                onFocus={() => setActiveId(s.id)}
                onBlur={() => setActiveId(null)}
                className={cn(
                  "grid w-full grid-cols-[1fr_auto_4.5rem] items-center gap-3 rounded-md px-2 py-1.5 text-left text-xs transition-opacity outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  activeId && activeId !== s.id && "opacity-40",
                  activeId === s.id && "bg-muted",
                )}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span aria-hidden className={cn("size-2.5 shrink-0 rounded-full", SEGMENT_ACCENT[s.id])} />
                  <span className="truncate font-medium">{t(`segment.${s.id}`)}</span>
                </span>
                <span className="text-right tabular-nums">
                  {metric === "customers" ? (
                    <>
                      {formatNumber(s.customers, locale)}
                      <span className="ml-1.5 text-muted-foreground">{formatPercent(s.share, locale, 0)}</span>
                    </>
                  ) : (
                    <>
                      {s.salesContribution}%
                      <span className="ml-1.5 text-muted-foreground">{formatIDR(s.avgTrx, locale)}</span>
                    </>
                  )}
                </span>
                <Delta
                  value={s.delta}
                  unit="%"
                  upIsGood={!isRiskSegment(s.id)}
                  icon={false}
                  className="justify-self-end text-2xs"
                />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
