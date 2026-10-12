"use client";

import { Fragment } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { SegmentIdV2, SegmentStatV2 } from "@/data/overview-v2";
import { formatNumber } from "@/lib/format";
import { RISK_SEGMENTS, SEGMENT_ACCENT } from "@/lib/segments";
import { cn } from "@/lib/utils";

/** Daftar 9 segmen RFM sebagai langkah bernomor; segmen terpilih ditandai warna brand. */
export function SegmentRail({
  segments,
  selected,
  onSelect,
}: {
  segments: SegmentStatV2[];
  selected: SegmentIdV2;
  onSelect: (id: SegmentIdV2) => void;
}) {
  const t = useTranslations("Journeys");
  const ts = useTranslations("OverviewV2.segment");
  const locale = useLocale() as "id" | "en";

  return (
    <nav
      aria-label={t("railTitle")}
      className="flex flex-col gap-1 rounded-xl border bg-card px-2 pt-3 pb-2 @4xl/main:w-72 @4xl/main:shrink-0 @4xl/main:self-start"
    >
      <p className="px-2 pb-2 text-xs font-medium text-muted-foreground">{t("railTitle")}</p>
      <ul className="flex flex-col gap-1">
        {segments.map((s, i) => {
          const active = s.id === selected;
          return (
            <Fragment key={s.id}>
              {/* Pemisah antara 6 segmen Active dan 3 segmen Churn. */}
              {s.id === RISK_SEGMENTS[0] && <li aria-hidden className="h-px bg-border" />}
              <li>
                <button
                  type="button"
                  onClick={() => onSelect(s.id)}
                  aria-current={active ? "true" : undefined}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg border border-transparent py-2.5 pr-3 pl-2 text-left outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring",
                    active && "border-brand bg-muted",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-6 shrink-0 items-center justify-center rounded-full text-2xs font-medium",
                      active ? "bg-brand text-brand-foreground" : "bg-muted text-muted-foreground",
                    )}
                  >
                    {i + 1}
                  </span>
                  <span aria-hidden className={cn("size-2.5 shrink-0 rounded-full", SEGMENT_ACCENT[s.id])} />
                  <span className={cn("min-w-0 flex-1 truncate text-xs", active && "font-medium")}>
                    {ts(s.id)}
                  </span>
                  <span className="shrink-0 text-2xs text-muted-foreground tabular-nums">
                    {formatNumber(s.customers, locale)}
                  </span>
                </button>
              </li>
            </Fragment>
          );
        })}
      </ul>
    </nav>
  );
}
