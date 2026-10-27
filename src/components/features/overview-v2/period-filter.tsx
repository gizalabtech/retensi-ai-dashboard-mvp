"use client";

import { useTranslations } from "next-intl";
import { Input } from "@/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { usePathname, useRouter } from "@/i18n/navigation";
import {
  DUMMY_TODAY,
  isISODate,
  MIN_DATE,
  RANGE_PRESETS,
  type RangePreset,
  type ResolvedRange,
} from "@/lib/date-range";

/** Tombol filter 26px dari desain Figma: yang aktif berbingkai dan berteks brand. Dipakai juga oleh pemilih tampilan segmen. */
export const FILTER_ITEM_CLASS =
  "h-6.5 min-w-0 gap-1 rounded-md border-border bg-card/92 px-2 text-sm font-medium shadow-xs hover:bg-muted data-[state=on]:border-brand data-[state=on]:bg-card data-[state=on]:text-brand";

const PRESET_KEY = {
  today: "periodToday",
  "7d": "period7d",
  "30d": "period30d",
  custom: "periodCustom",
} as const satisfies Record<RangePreset, string>;

export function PeriodFilter({ resolved }: { resolved: ResolvedRange }) {
  const t = useTranslations("OverviewV2");
  const router = useRouter();
  const pathname = usePathname();
  const { preset, range } = resolved;

  function apply(next: RangePreset, from = range.from, to = range.to) {
    router.replace(
      {
        pathname,
        query: next === "custom" ? { period: next, from, to } : { period: next },
      },
      { scroll: false },
    );
  }

  function onFromChange(value: string) {
    // Abaikan input yang belum lengkap/di luar batas (mis. saat mengetik tahun).
    if (!isISODate(value) || value < MIN_DATE || value > DUMMY_TODAY) return;
    apply("custom", value, value > range.to ? value : range.to);
  }

  function onToChange(value: string) {
    if (!isISODate(value) || value < MIN_DATE || value > DUMMY_TODAY) return;
    apply("custom", value < range.from ? value : range.from, value);
  }

  return (
    <div className="flex flex-wrap items-center justify-end gap-3">
      {/* Tombol terpisah berjarak 8px (desain Figma). */}
      <ToggleGroup
        type="single"
        variant="outline"
        spacing={2}
        value={preset}
        aria-label={t("periodLabel")}
        onValueChange={(next) => {
          if (next) apply(next as RangePreset);
        }}
      >
        {RANGE_PRESETS.map((p) => (
          <ToggleGroupItem key={p} value={p} className={FILTER_ITEM_CLASS}>
            {t(PRESET_KEY[p])}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      {preset === "custom" && (
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-xs text-muted-foreground">
            {t("dateFrom")}
            <Input
              type="date"
              className="h-9 w-auto text-foreground"
              value={range.from}
              min={MIN_DATE}
              max={range.to}
              onChange={(e) => onFromChange(e.target.value)}
            />
          </label>
          <label className="flex items-center gap-2 text-xs text-muted-foreground">
            {t("dateTo")}
            <Input
              type="date"
              className="h-9 w-auto text-foreground"
              value={range.to}
              min={range.from}
              max={DUMMY_TODAY}
              onChange={(e) => onToChange(e.target.value)}
            />
          </label>
        </div>
      )}
    </div>
  );
}
