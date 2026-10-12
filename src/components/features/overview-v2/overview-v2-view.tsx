"use client";

import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { overviewV2Repository } from "@/data/overview-v2";
import { formatRange, RANGE_PRESETS, resolveRange, type RangePreset } from "@/lib/date-range";
import { useWorkspace } from "@/store/workspace";
import { BentoSection } from "./bento-section";
import { ForYou } from "./for-you";
import { KpiGrid } from "./kpi-grid";
import { PeriodFilter } from "./period-filter";
import { SegmentGrid } from "./segment-grid";

export function OverviewV2View() {
  const t = useTranslations("OverviewV2");
  const locale = useLocale() as "id" | "en";
  const { business } = useWorkspace();
  const searchParams = useSearchParams();

  // Rentang waktu disimpan di URL (?period=&from=&to=) supaya bisa dibagikan; nilai tidak valid jatuh ke 30 hari.
  const periodParam = searchParams.get("period");
  const preset = RANGE_PRESETS.find((p) => p === periodParam) ?? ("30d" satisfies RangePreset);
  const fromParam = searchParams.get("from");
  const toParam = searchParams.get("to");
  const resolved = useMemo(() => resolveRange(preset, fromParam, toParam), [preset, fromParam, toParam]);
  const data = useMemo(
    () => overviewV2Repository.get(business.id, resolved.range),
    [business.id, resolved.range],
  );

  return (
    <div className="@container/main relative isolate flex flex-col gap-8">
      {/*
        Gradien brand di atas halaman, selebar panel konten (melewati batas max-w kontainer;
        kelebihannya dipotong oleh area scroll di app shell).
      */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-6 left-1/2 -z-10 h-93 w-screen -translate-x-1/2 bg-linear-to-b from-brand-wash to-transparent"
      />
      {/* Desain tidak menampilkan judul halaman; tetap ada untuk pembaca layar. */}
      <h1 className="sr-only">{t("title")}</h1>
      <KpiGrid
        data={data}
        aside={
          <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-2">
            <p className="text-xs text-muted-foreground">
              {t("rangeCaption", {
                range: formatRange(resolved.range, locale),
                previous: formatRange(resolved.previous, locale),
              })}
            </p>
            <PeriodFilter resolved={resolved} />
          </div>
        }
      />
      <SegmentGrid data={data} />
      <BentoSection data={data} />
      <ForYou />
    </div>
  );
}
