"use client";

import { useLocale, useTranslations } from "next-intl";
import { Cell, Pie, PieChart, Sector } from "recharts";
import { Card } from "@/components/ui/card";
import { ChartContainer, type ChartConfig } from "@/components/ui/chart";
import type { OverviewV2Data, SegmentStatV2 } from "@/data/overview-v2";
import { formatNumber, formatPercent } from "@/lib/format";
import { isRiskSegment, SEGMENT_ACCENT, SEGMENT_FILL } from "@/lib/segments";
import { cn } from "@/lib/utils";
import { SegmentTooltip, useSegmentHover } from "./segment-tooltip";

/**
 * Tampilan donut: komposisi database per segmen, dengan legenda Active dan Churn di sebelahnya.
 * Hanya irisan donut yang interaktif: irisan yang disorot membesar halus, yang lain meredup, dan tooltip
 * mengikuti kursor. Legenda di kanan hanya informasi.
 */
export function SegmentDonut({ data }: { data: OverviewV2Data }) {
  const t = useTranslations("OverviewV2");
  const locale = useLocale() as "id" | "en";
  const { containerRef, tooltipRef, activeId, shownId, enter, move, leave } = useSegmentHover();

  const total = data.segments.reduce((sum, s) => sum + s.customers, 0);
  const churnShare = data.segments.filter((s) => isRiskSegment(s.id)).reduce((sum, s) => sum + s.share, 0);

  const chartData = data.segments.map((s) => ({ id: s.id, value: s.customers }));
  const config = Object.fromEntries(
    data.segments.map((s) => [s.id, { label: t(`segment.${s.id}`), color: SEGMENT_FILL[s.id] }]),
  ) satisfies ChartConfig;

  const groups: { key: "activeSegments" | "churnSegments"; items: SegmentStatV2[] }[] = [
    { key: "activeSegments", items: data.segments.filter((s) => !isRiskSegment(s.id)) },
    { key: "churnSegments", items: data.segments.filter((s) => isRiskSegment(s.id)) },
  ];

  return (
    <Card className="flex-1 justify-center gap-0 overflow-visible rounded-xl p-6">
      <div className="grid items-center gap-10 @3xl/main:grid-cols-[18.75rem_minmax(0,1fr)]">
        <div className="mx-auto flex w-full max-w-75 flex-col gap-10">
          <div ref={containerRef} className="relative" onMouseMove={move}>
            <ChartContainer config={config} className="aspect-square w-full overflow-visible">
              <PieChart margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="id"
                  innerRadius="58%"
                  outerRadius="94%"
                  paddingAngle={1.5}
                  cornerRadius={4}
                  stroke="none"
                  startAngle={90}
                  endAngle={-270}
                  animationDuration={700}
                  animationEasing="ease-out"
                  onMouseEnter={(_, i, e) => enter(chartData[i].id, e)}
                  onMouseLeave={leave}
                  shape={(props, i) => {
                    const id = chartData[i].id;
                    const isActive = activeId === id;
                    return (
                      <g
                        style={{
                          transformOrigin: `${props.cx}px ${props.cy}px`,
                          transform: isActive ? "scale(1.06)" : "scale(1)",
                          opacity: activeId && !isActive ? 0.4 : 1,
                          transition:
                            "transform 300ms cubic-bezier(0.22, 1, 0.36, 1), opacity 250ms ease-out",
                        }}
                      >
                        <Sector {...props} className="cursor-pointer outline-none" />
                      </g>
                    );
                  }}
                >
                  {chartData.map((d) => (
                    <Cell key={d.id} fill={SEGMENT_FILL[d.id]} />
                  ))}
                </Pie>
              </PieChart>
            </ChartContainer>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              <p className="text-2xl font-bold tabular-nums">{formatNumber(total, locale)}</p>
              <p className="text-xs text-muted-foreground">{t("donutCenterLabel")}</p>
            </div>

            <SegmentTooltip
              tooltipRef={tooltipRef}
              open={activeId !== null}
              segment={data.segments.find((s) => s.id === shownId)}
            />
          </div>

          {/* Pembagian Active vs Churn: dua kelompok besar dari 9 segmen. */}
          <div className="space-y-1.5">
            <div className="flex h-1.5 overflow-hidden rounded-full bg-muted">
              <div className="bg-green-600" style={{ width: `${100 - churnShare}%` }} />
              <div className="bg-red-600" style={{ width: `${churnShare}%` }} />
            </div>
            <div className="flex justify-between gap-3 text-xs text-muted-foreground">
              <span className="flex flex-col">
                {t("activeSegments")}
                <span className="font-semibold text-foreground tabular-nums">
                  {formatPercent(100 - churnShare, locale, 0)}
                </span>
              </span>
              <span className="flex flex-col items-end">
                {t("churnSegments")}
                <span className="font-semibold text-foreground tabular-nums">
                  {formatPercent(churnShare, locale, 0)}
                </span>
              </span>
            </div>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-4">
          {groups.map(({ key, items }, i) => (
            <div key={key} className={cn("flex flex-col gap-2", i > 0 && "border-t pt-4")}>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{t(key)}</span>
                <span>{t("customersColumn")}</span>
              </div>
              <ul className="flex flex-col gap-0.5">
                {items.map((s) => (
                  <li key={s.id} className="flex h-8 items-center gap-3 text-sm">
                    <span aria-hidden className={cn("size-2.5 shrink-0 rounded-full", SEGMENT_ACCENT[s.id])} />
                    <span className="min-w-0 flex-1 truncate font-medium">{t(`segment.${s.id}`)}</span>
                    <span className="font-medium tabular-nums">{formatNumber(s.customers, locale)}</span>
                    <span className="w-11 rounded-full bg-border px-2 py-0.5 text-center text-xs font-medium text-muted-foreground tabular-nums">
                      {formatPercent(s.share, locale, 0)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
