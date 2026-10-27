"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { IconSparkles } from "@tabler/icons-react";
import { LockedSection } from "@/components/locked-section";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SegmentDrawer } from "@/components/features/journeys-v2/segment-drawer";
import { SEGMENT_JOURNEYS } from "@/data/journeys";
import type { OverviewV2Data, SegmentIdV2 } from "@/data/overview-v2";
import { formatIDR } from "@/lib/format";
import { SEGMENT_ACCENT } from "@/lib/segments";
import { cn } from "@/lib/utils";
import { useWorkspace } from "@/store/workspace";

/**
 * Kolom sempit di samping chart segmen, berisi satu rekomendasi campaign per segmen. Tiap item ditumpuk dan
 * dipisah garis, bukan kotak berbingkai: baris segmen (profil dan lama campaign) di atas, aksinya jadi
 * kalimat utama, lalu perkiraan biaya dan pendapatan, dan tombol Details yang membuka drawer detail
 * segmen itu (sama dengan drawer di Customer Journey) tanpa pindah halaman. Tinggi kartu mengikuti chart; daftarnya digulir di dalam kartu.
 */
function ActionsCard({ data }: { data: OverviewV2Data }) {
  const t = useTranslations("OverviewV2");
  const locale = useLocale() as "id" | "en";
  const { business } = useWorkspace();
  const [selected, setSelected] = useState<SegmentIdV2 | null>(null);
  // Segmen terakhir dibuka tetap dirender selama animasi tutup drawer; `openCount` me-reset drawer tiap dibuka.
  const [last, setLast] = useState<SegmentIdV2 | null>(null);
  const shownStat = data.segments.find((s) => s.id === (selected ?? last));

  return (
    <Card className="h-full gap-6 rounded-[14px] border-brand-glow pb-0">
      <CardHeader className="gap-0">
        <CardTitle className="flex items-center gap-2 text-xl font-semibold">
          <IconSparkles className="size-5 text-brand" aria-hidden />
          {t("nbaTitle")}
        </CardTitle>
        <CardDescription className="text-sm">{t("nbaDescription")}</CardDescription>
      </CardHeader>
      <ul
        aria-label={t("nbaTitle")}
        tabIndex={0}
        className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-4 pb-8 [mask-image:linear-gradient(to_bottom,black_calc(100%-2rem),transparent)] [scrollbar-width:thin] outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {data.recommendations.map((r) => (
          <li key={r.id} className="flex flex-col gap-2 border-b py-3 first:pt-0 last:border-b-0 last:pb-0">
            <p className="flex items-center gap-1 text-xs text-muted-foreground">
              <span aria-hidden className={cn("size-2 shrink-0 rounded-full", SEGMENT_ACCENT[r.segment])} />
              <span className="font-medium text-foreground">{t(`segment.${r.segment}`)}</span>
              <span className="truncate">
                · {t("nbaProfiles", { count: r.profiles })} · {t("nbaDays", { count: r.days })}
              </span>
            </p>
            <div className="flex flex-col gap-1">
              <p className="text-sm font-medium">{t(`nbaAction.${r.segment}`)}</p>
              <p className="text-xs text-muted-foreground tabular-nums">
                {t("nbaEstCost", { amount: formatIDR(r.estCost, locale) })}
              </p>
              <p className="text-xs text-muted-foreground tabular-nums">
                {t("nbaPotentialRevenue", { amount: formatIDR(r.potentialRevenue, locale) })}
              </p>
            </div>
            <Button
              type="button"
              variant="brand"
              aria-haspopup="dialog"
              aria-label={t("nbaDetailsFor", { segment: t(`segment.${r.segment}`) })}
              onClick={() => {
                setSelected(r.segment);
                setLast(r.segment);
              }}
              className="h-6.5 self-start rounded-md px-2 text-sm"
            >
              {t("nbaDetails")}
            </Button>
          </li>
        ))}
      </ul>
      {shownStat && (
        <SegmentDrawer
          key={`${business.id}:${shownStat.id}`}
          open={selected !== null}
          onClose={() => setSelected(null)}
          stat={shownStat}
          journey={SEGMENT_JOURNEYS[shownStat.id]}
          recommendation={data.recommendations.find((r) => r.segment === shownStat.id)}
        />
      )}
    </Card>
  );
}

/**
 * Rekomendasi aksi berbasis AI: hanya Pro ke atas. Di layar lebar kartu mengisi tinggi baris grid tanpa
 * ikut menentukannya (diposisikan absolut), jadi tingginya sama dengan chart; saat menumpuk tingginya tetap.
 */
export function NextBestActions({ data }: { data: OverviewV2Data }) {
  return (
    <div className="relative h-128 @5xl/main:h-auto">
      <div className="absolute inset-0">
        <LockedSection requires="pro" className="h-full">
          <ActionsCard data={data} />
        </LockedSection>
      </div>
    </div>
  );
}
