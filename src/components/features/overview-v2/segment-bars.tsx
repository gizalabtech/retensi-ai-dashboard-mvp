"use client";

import { useLocale, useTranslations } from "next-intl";
import { Card } from "@/components/ui/card";
import type { OverviewV2Data, SegmentStatV2 } from "@/data/overview-v2";
import { formatNumber, formatPercent } from "@/lib/format";
import { isRiskSegment, SEGMENT_FILL } from "@/lib/segments";
import { cn } from "@/lib/utils";
import { SegmentTooltip, useSegmentHover } from "./segment-tooltip";

/**
 * Tampilan bar: satu batang per segmen, panjangnya sama dengan porsi customer terhadap seluruh database.
 * Dikelompokkan Active dan Churn. Hanya area batang yang interaktif: batang yang disorot tetap penuh,
 * yang lain meredup, dan tooltip mengikuti kursor. Teks di kiri dan kanan hanya informasi.
 */
export function SegmentBars({ data }: { data: OverviewV2Data }) {
  const t = useTranslations("OverviewV2");
  const locale = useLocale() as "id" | "en";
  const { containerRef, tooltipRef, activeId, shownId, enter, move, leave } = useSegmentHover();

  const groups: { key: "activeSegments" | "churnSegments"; items: SegmentStatV2[] }[] = [
    { key: "activeSegments", items: data.segments.filter((s) => !isRiskSegment(s.id)) },
    { key: "churnSegments", items: data.segments.filter((s) => isRiskSegment(s.id)) },
  ];

  return (
    <Card className="flex-1 justify-center gap-0 overflow-visible rounded-xl p-6">
      <div ref={containerRef} className="relative flex flex-col gap-4" onMouseMove={move}>
        {groups.map(({ key, items }, i) => (
          <div key={key} className={cn("flex flex-col gap-2", i > 0 && "border-t pt-4")}>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{t(key)}</span>
              <span>{t("customersColumn")}</span>
            </div>
            <ul className="flex flex-col gap-0.5">
              {items.map((s) => {
                const isActive = activeId === s.id;
                return (
                  <li key={s.id} className="flex items-center gap-4 text-sm">
                    <span className="w-28 shrink-0 truncate @2xl/main:w-34">{t(`segment.${s.id}`)}</span>
                    {/* Area hover setinggi baris supaya batang 8px mudah disorot. */}
                    <div
                      className="flex h-9 min-w-0 flex-1 cursor-pointer items-center"
                      onMouseEnter={(e) => enter(s.id, e)}
                      onMouseLeave={leave}
                    >
                      <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                        <div
                          className={cn(
                            "h-full rounded-full transition-[width,opacity] duration-300 ease-out",
                            activeId && !isActive && "opacity-40",
                          )}
                          style={{ width: `${Math.max(s.share, 1)}%`, background: SEGMENT_FILL[s.id] }}
                        />
                      </div>
                    </div>
                    <span className="w-21 shrink-0 text-right font-medium tabular-nums">
                      {formatNumber(s.customers, locale)}
                    </span>
                    <span className="w-11 shrink-0 rounded-full bg-border px-2 py-0.5 text-center text-xs text-muted-foreground tabular-nums">
                      {formatPercent(s.share, locale, 0)}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}

        <SegmentTooltip
          tooltipRef={tooltipRef}
          open={activeId !== null}
          segment={data.segments.find((s) => s.id === shownId)}
        />
      </div>
    </Card>
  );
}
