"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { SEGMENT_JOURNEYS } from "@/data/journeys";
import { overviewV2Repository, type SegmentIdV2 } from "@/data/overview-v2";
import { usePathname, useRouter } from "@/i18n/navigation";
import { resolveRange } from "@/lib/date-range";
import { formatLastUpdated } from "@/lib/format";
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
  const t2 = useTranslations("Journeys2");
  const tl = useTranslations("OverviewV2");
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const { business } = useWorkspace();

  const [selected, setSelected] = useState<SegmentIdV2 | null>(() => parseSegment(searchParams.get("segment")));
  // Segmen terakhir dibuka: tetap dirender selama drawer menjalankan animasi tutup.
  const [lastSelected, setLastSelected] = useState<SegmentIdV2 | null>(selected);
  // Naik tiap drawer dibuka: me-reset state drawer (tab kembali ke Strategy).
  const [openCount, setOpenCount] = useState(0);

  const data = useMemo(
    () => overviewV2Repository.get(business.id, resolveRange("30d", null, null).range),
    [business.id],
  );

  const open = (id: SegmentIdV2) => {
    setSelected(id);
    setLastSelected(id);
    setOpenCount((n) => n + 1);
    router.replace({ pathname, query: { segment: id } }, { scroll: false });
  };
  const close = () => {
    setSelected(null);
    router.replace({ pathname }, { scroll: false });
  };

  const shown = selected ?? lastSelected;
  const index = shown ? data.segments.findIndex((s) => s.id === shown) : -1;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <div className="space-y-1">
          <h1 className="text-xl font-semibold">{t("title")}</h1>
          <p className="text-xs text-muted-foreground">{t2("description")}</p>
        </div>
        <p className="text-xs text-muted-foreground">
          {tl("lastUpdated", { date: formatLastUpdated(new Date(data.syncedAt)) })}
        </p>
      </div>
      <SummaryCards data={data} />
      <SegmentList segments={data.segments} activeId={selected} onOpen={open} />
      {shown && index >= 0 && (
        <SegmentDrawer
          key={`${business.id}:${shown}:${openCount}`}
          open={selected !== null}
          onClose={close}
          stat={data.segments[index]}
          index={index}
          total={data.segments.length}
          journey={SEGMENT_JOURNEYS[shown]}
        />
      )}
    </div>
  );
}
