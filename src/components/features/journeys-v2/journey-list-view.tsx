"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { SEGMENT_JOURNEYS } from "@/data/journeys";
import { PeriodFilter } from "@/components/features/overview-v2/period-filter";
import { overviewV2Repository, type SegmentIdV2 } from "@/data/overview-v2";
import { usePathname, useRouter } from "@/i18n/navigation";
import { formatRange, RANGE_PRESETS, resolveRange, type RangePreset } from "@/lib/date-range";
import { SEGMENT_ORDER } from "@/lib/segments";
import { useWorkspace } from "@/store/workspace";
import { SegmentDrawer } from "./segment-drawer";
import { SegmentList } from "./segment-list";
import { SummaryCards } from "./summary-cards";

function parseSegment(value: string | null): SegmentIdV2 | null {
  return SEGMENT_ORDER.find((id) => id === value) ?? null;
}

/**
 * Customer Journey 2: daftar 9 segmen RFM dengan statistik ringkas; klik baris membuka drawer dari kanan
 * berisi strategi, persona, pesan, dan hasil. Segmen terbuka disimpan di URL (`?segment=`) supaya bisa
 * dibuka langsung dari Overview; state lokal dipertahankan agar animasi tutup drawer tidak kehilangan konten.
 */
export function JourneyListView() {
  const t = useTranslations("Journeys");
  const tl = useTranslations("OverviewV2");
  const locale = useLocale() as "id" | "en";
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const { business } = useWorkspace();

  const [selected, setSelected] = useState<SegmentIdV2 | null>(() => parseSegment(searchParams.get("segment")));
  // Segmen terakhir dibuka: tetap dirender selama drawer menjalankan animasi tutup.
  const [lastSelected, setLastSelected] = useState<SegmentIdV2 | null>(selected);
  // Naik tiap drawer dibuka: me-reset state drawer (tab kembali ke Strategy).

  // Rentang waktu disimpan di URL (?period=&from=&to=) seperti di Overview; nilai tidak valid jatuh ke 30 hari.
  const periodParam = searchParams.get("period");
  const preset = RANGE_PRESETS.find((p) => p === periodParam) ?? ("30d" satisfies RangePreset);
  const fromParam = searchParams.get("from");
  const toParam = searchParams.get("to");
  const resolved = useMemo(() => resolveRange(preset, fromParam, toParam), [preset, fromParam, toParam]);
  const data = useMemo(
    () => overviewV2Repository.get(business.id, resolved.range),
    [business.id, resolved.range],
  );

  // Membuka/menutup drawer tidak boleh membuang pilihan rentang waktu.
  const periodQuery = (): Record<string, string> =>
    periodParam ? { period: preset, ...(preset === "custom" ? { from: resolved.range.from, to: resolved.range.to } : {}) } : {};
  const open = (id: SegmentIdV2) => {
    setSelected(id);
    setLastSelected(id);
    router.replace({ pathname, query: { ...periodQuery(), segment: id } }, { scroll: false });
  };
  const close = () => {
    setSelected(null);
    router.replace({ pathname, query: periodQuery() }, { scroll: false });
  };

  const shown = selected ?? lastSelected;
  const index = shown ? data.segments.findIndex((s) => s.id === shown) : -1;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <h1 className="text-xl font-semibold">{t("title")}</h1>
        <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-2">
          <p className="text-sm text-muted-foreground">
            {tl("rangeCaption", {
              range: formatRange(resolved.range, locale),
              previous: formatRange(resolved.previous, locale),
            })}
          </p>
          <PeriodFilter resolved={resolved} />
        </div>
      </div>
      <SummaryCards data={data} />
      <SegmentList segments={data.segments} activeId={selected} onOpen={open} />
      {shown && index >= 0 && (
        <SegmentDrawer
          key={`${business.id}:${shown}`}
          open={selected !== null}
          onClose={close}
          stat={data.segments[index]}
          journey={SEGMENT_JOURNEYS[shown]}
          recommendation={data.recommendations.find((r) => r.segment === shown)}
        />
      )}
    </div>
  );
}
