"use client";

import { useLocale, useTranslations } from "next-intl";
import { IconSparkles } from "@tabler/icons-react";
import { LockedSection } from "@/components/locked-section";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { OverviewV2Data, RecommendationKindV2 } from "@/data/overview-v2";
import { Link } from "@/i18n/navigation";
import { formatIDR, formatNumber } from "@/lib/format";
import { SEGMENT_ACCENT } from "@/lib/segments";
import { cn } from "@/lib/utils";

const ACTION_KEY = {
  winback: "nbaActionWinback",
  repeatOrder: "nbaActionRepeatOrder",
  csat: "nbaActionCsat",
} as const satisfies Record<RecommendationKindV2, string>;

/**
 * Versi ringkas untuk kolom sempit di samping 9 segmen. Isi sama dengan versi lebar (jumlah customer,
 * segmen, aksi, nilai segmen, tombol), tapi ditumpuk per baris dan dipisah garis, bukan kotak berbingkai:
 * konteks segmen jadi baris kecil di atas, aksinya jadi kalimat utama, tombol di bawah.
 */
function ActionsCard({ data }: { data: OverviewV2Data }) {
  const t = useTranslations("OverviewV2");
  const locale = useLocale() as "id" | "en";

  return (
    <Card className="h-full gap-4 rounded-[14px] border-brand-glow">
      <CardHeader className="gap-0">
        <CardTitle className="flex items-center gap-2 text-xl font-semibold">
          <IconSparkles className="size-5 text-brand" aria-hidden />
          {t("nbaTitle")}
        </CardTitle>
        <CardDescription className="text-xs">{t("nbaDescription")}</CardDescription>
      </CardHeader>
      <ul className="flex flex-col px-4">
        {data.recommendations.map((r) => (
          <li key={r.id} className="flex flex-col gap-1 border-b py-3 first:pt-0 last:border-b-0 last:pb-0">
            <p className="flex items-center gap-1.5 text-2xs text-muted-foreground">
              <span aria-hidden className={cn("size-2 shrink-0 rounded-full", SEGMENT_ACCENT[r.segment])} />
              <span className="truncate">
                <span className="font-medium text-foreground">{t(`segment.${r.segment}`)}</span>
                {" · "}
                {t("nbaCustomers", { count: formatNumber(r.customers, locale) })}
              </span>
            </p>
            <p className="text-xs font-medium">{t(ACTION_KEY[r.kind])}</p>
            <p className="text-2xs text-muted-foreground tabular-nums">
              {t("nbaValue", { amount: formatIDR(r.segmentValue, locale) })}
            </p>
            <Button variant="brand" asChild className="mt-1.5 h-7 self-start rounded-md px-2.5 text-2xs">
              {/* Wizard campaign terbuka dengan segmen dan tujuan sudah terisi. */}
              <Link href={{ pathname: "/campaigns", query: { new: "1", segment: r.segment, goal: r.kind } }}>
                {t("nbaCreate")}
              </Link>
            </Button>
          </li>
        ))}
      </ul>
    </Card>
  );
}

/** Rekomendasi aksi berbasis AI: hanya Pro ke atas. */
export function NextBestActions({ data }: { data: OverviewV2Data }) {
  return (
    <LockedSection requires="pro" className="h-full">
      <ActionsCard data={data} />
    </LockedSection>
  );
}
