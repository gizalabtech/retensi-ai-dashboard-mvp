"use client";

import { useMemo } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { IconHelpCircleFilled, type Icon } from "@tabler/icons-react";
import { PeriodFilter } from "@/components/features/overview-v2/period-filter";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { formatRange, RANGE_PRESETS, resolveRange, type RangePreset } from "@/lib/date-range";
import { formatNumber, formatPercent } from "@/lib/format";
import { cn } from "@/lib/utils";

export const rupiah = (value: number) => `Rp ${formatNumber(value, "en")}`;
export const percent = (value: number) => formatPercent(value, "en");

/** Periode disimpan di URL (?period=&from=&to=), default 30 hari. */
export function usePeriod() {
  const params = useSearchParams();
  const raw = params.get("period");
  const preset = RANGE_PRESETS.find((p) => p === raw) ?? ("30d" satisfies RangePreset);
  const from = params.get("from");
  const to = params.get("to");
  return useMemo(() => resolveRange(preset, from, to), [preset, from, to]);
}

export function PeriodBar({ title, period }: { title: string; period: ReturnType<typeof usePeriod> }) {
  const t = useTranslations("Report");
  const locale = useLocale() as "en";
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 className="text-lg font-semibold">{title}</h2>
      <div className="flex flex-wrap items-center justify-end gap-3">
        <p className="text-2xs text-muted-foreground">
          {t("comparedTo", { range: formatRange(period.range, locale), previous: formatRange(period.previous, locale) })}
        </p>
        <PeriodFilter resolved={period} />
      </div>
    </div>
  );
}

export function Delta({ value }: { value: number }) {
  return (
    <span className={cn("text-2xs font-medium tabular-nums", value < 0 ? "text-[#b91c1c]" : "text-[#15803d]")}>
      {value > 0 ? "+" : ""}
      {percent(value)}
    </span>
  );
}

export function Metric({
  icon: Icon,
  label,
  value,
  delta,
  hint,
}: {
  icon: Icon;
  label: string;
  value: string;
  delta?: number;
  hint?: string;
}) {
  return (
    <div className="rounded-xl border bg-background p-4">
      <dt className="flex items-center gap-2 text-xs text-muted-foreground">
        <Icon className="size-4" aria-hidden />
        {label}
        {hint && (
          <Tooltip>
            <TooltipTrigger type="button" aria-label={hint}>
              <IconHelpCircleFilled className="size-3" />
            </TooltipTrigger>
            <TooltipContent className="max-w-56">{hint}</TooltipContent>
          </Tooltip>
        )}
      </dt>
      <dd className="mt-2 flex flex-wrap items-baseline gap-2">
        <span className="text-xl font-bold tabular-nums">{value}</span>
        {delta !== undefined && <Delta value={delta} />}
      </dd>
    </div>
  );
}
