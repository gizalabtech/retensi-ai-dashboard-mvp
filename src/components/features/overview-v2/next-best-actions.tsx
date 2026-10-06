"use client";

import { useLocale, useTranslations } from "next-intl";
import { IconSparkles } from "@tabler/icons-react";
import { LockedSection } from "@/components/locked-section";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { OverviewV2Data, RecommendationKindV2 } from "@/data/overview-v2";
import { Link } from "@/i18n/navigation";
import { formatIDR, formatNumber } from "@/lib/format";

const MESSAGE_KEY = {
  winback: "nbaWinback",
  repeatOrder: "nbaRepeatOrder",
  csat: "nbaCsat",
} as const satisfies Record<RecommendationKindV2, string>;

function NextBestActionsCard({ data }: { data: OverviewV2Data }) {
  const t = useTranslations("OverviewV2");
  const locale = useLocale() as "id" | "en";

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <IconSparkles className="size-5" aria-hidden />
          {t("nbaTitle")}
        </CardTitle>
        <CardDescription>{t("nbaDescription")}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <ul className="flex h-full flex-col gap-3">
          {data.recommendations.map((r) => (
            <li
              key={r.id}
              className="flex flex-1 flex-col gap-3 rounded-lg border p-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="space-y-1">
                <p className="font-medium">
                  {t(MESSAGE_KEY[r.kind], {
                    count: formatNumber(r.customers, locale),
                    segment: t(`segment.${r.segment}`),
                  })}
                </p>
                <p className="text-sm text-muted-foreground">
                  {t("nbaValue", { amount: formatIDR(r.segmentValue, locale) })}
                </p>
              </div>
              <Button size="sm" asChild className="shrink-0">
                <Link href="/campaigns">{t("nbaCreate")}</Link>
              </Button>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

/** Rekomendasi aksi berbasis AI: hanya Pro ke atas. */
export function NextBestActions({ data }: { data: OverviewV2Data }) {
  return (
    <LockedSection requires="pro">
      <NextBestActionsCard data={data} />
    </LockedSection>
  );
}
