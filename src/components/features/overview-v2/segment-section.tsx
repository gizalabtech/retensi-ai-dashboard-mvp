"use client";

import { useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { IconChartBar, IconChartDonut, IconLayoutDashboard, type Icon } from "@tabler/icons-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { OverviewV2Data } from "@/data/overview-v2";
import { NextBestActions } from "./next-best-actions";
import { FILTER_ITEM_CLASS } from "./period-filter";
import { SectionHeading } from "./section-heading";
import { SegmentBars } from "./segment-bars";
import { SegmentDonut } from "./segment-donut";

type SegmentView = "donut" | "bar";

const VIEWS: { id: SegmentView; icon: Icon; label: "viewDonut" | "viewBar" }[] = [
  { id: "donut", icon: IconChartDonut, label: "viewDonut" },
  { id: "bar", icon: IconChartBar, label: "viewBar" },
];

// Pilihan view disimpan di localStorage supaya bertahan antar kunjungan; server selalu merender donut.
const VIEW_KEY = "retensi-segment-view";
const viewListeners = new Set<() => void>();

function readView(): SegmentView {
  return localStorage.getItem(VIEW_KEY) === "bar" ? "bar" : "donut";
}

function useSegmentView() {
  const view = useSyncExternalStore(
    (cb) => {
      viewListeners.add(cb);
      return () => viewListeners.delete(cb);
    },
    readView,
    () => "donut" as const,
  );
  const setView = (next: SegmentView) => {
    localStorage.setItem(VIEW_KEY, next);
    viewListeners.forEach((cb) => cb());
  };
  return [view, setView] as const;
}

/**
 * Customer Segmentation: komposisi 9 segmen RFM sebagai donut atau bar, dengan kartu Actions di kanannya.
 * Di layar lebar area chart dan Actions berbagi grid 4 kolom, jadi kolom Actions selebar satu kartu KPI.
 * Rincian per segmen (Average trx, Sales contribution) ada di tooltip saat segmen disorot.
 */
export function SegmentSection({ data }: { data: OverviewV2Data }) {
  const t = useTranslations("OverviewV2");
  const [view, setView] = useSegmentView();

  return (
    <section aria-labelledby="rfm-heading" className="space-y-3">
      <div className="grid gap-3 @5xl/main:grid-cols-4">
        <div className="flex flex-col gap-3 @5xl/main:col-span-3">
          <SectionHeading
            id="rfm-heading"
            icon={IconLayoutDashboard}
            title={t("segmentsTitle")}
            aside={
              <ToggleGroup
                type="single"
                variant="outline"
                spacing={2}
                value={view}
                aria-label={t("segmentViewLabel")}
                onValueChange={(next) => {
                  if (next) setView(next as SegmentView);
                }}
              >
                {VIEWS.map(({ id, icon: ViewIcon, label }) => (
                  <ToggleGroupItem key={id} value={id} aria-label={t(label)} className={FILTER_ITEM_CLASS}>
                    <ViewIcon className="size-3.5" aria-hidden />
                    {t(label)}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            }
          />
          {view === "donut" ? <SegmentDonut data={data} /> : <SegmentBars data={data} />}
        </div>
        <NextBestActions data={data} />
      </div>
    </section>
  );
}
