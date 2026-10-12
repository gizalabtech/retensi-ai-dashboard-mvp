"use client";

import { useMemo } from "react";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { SEGMENT_JOURNEYS } from "@/data/journeys";
import { overviewV2Repository, type SegmentIdV2 } from "@/data/overview-v2";
import { usePathname, useRouter } from "@/i18n/navigation";
import { resolveRange } from "@/lib/date-range";
import { formatLastUpdated } from "@/lib/format";
import { SEGMENT_ORDER } from "@/lib/segments";
import { useWorkspace } from "@/store/workspace";
import { SegmentDetail } from "./segment-detail";
import { SegmentRail } from "./segment-rail";

function parseSegment(value: string | null): SegmentIdV2 {
  return SEGMENT_ORDER.find((id) => id === value) ?? SEGMENT_ORDER[0];
}

/**
 * RFM Journey: pilih segmen di rail kiri, lihat strategi dan persona AI-nya, lalu publish campaign
 * (membuka wizard campaign yang sudah terisi). Segmen terpilih disimpan di URL (`?segment=`) supaya
 * bisa dibuka langsung dari Overview.
 */
export function JourneyView() {
  const t = useTranslations("Journeys");
  const tl = useTranslations("OverviewV2");
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const { business } = useWorkspace();

  const selected = parseSegment(searchParams.get("segment"));
  const data = useMemo(
    () => overviewV2Repository.get(business.id, resolveRange("30d", null, null).range),
    [business.id],
  );
  const index = data.segments.findIndex((s) => s.id === selected);
  const stat = data.segments[index];

  const select = (id: SegmentIdV2) => {
    router.replace({ pathname, query: { segment: id } }, { scroll: false });
  };

  return (
    <div className="@container/main flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <div className="space-y-1">
          <h1 className="text-xl font-semibold">{t("title")}</h1>
          <p className="text-xs text-muted-foreground">{t("description")}</p>
        </div>
        <p className="text-xs text-muted-foreground">
          {tl("lastUpdated", { date: formatLastUpdated(new Date(data.syncedAt)) })}
        </p>
      </div>
      <div className="flex flex-col gap-4 @4xl/main:flex-row">
        <SegmentRail segments={data.segments} selected={selected} onSelect={select} />
        <SegmentDetail
          stat={stat}
          index={index}
          total={data.segments.length}
          journey={SEGMENT_JOURNEYS[selected]}
        />
      </div>
    </div>
  );
}
