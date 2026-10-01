"use client";

import { useLocale, useTranslations } from "next-intl";
import { IconSparkles } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { OverviewData, RecommendationKind } from "@/data/overview";
import { Link } from "@/i18n/navigation";
import { formatCompactIDR, formatNumber } from "@/lib/format";

const MESSAGE_KEY = {
  winback: "nbaWinback",
  csat: "nbaCsat",
  repeatOrder: "nbaRepeatOrder",
  crossSell: "nbaCrossSell",
} as const satisfies Record<RecommendationKind, string>;

export function NextBestActions({ data }: { data: OverviewData }) {
  const t = useTranslations("Overview");
  const ts = useTranslations("Segments");
  const locale = useLocale() as "id" | "en";

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <IconSparkles className="size-5" aria-hidden />
          {t("nbaTitle")}
        </CardTitle>
        <CardDescription>{t("nbaDescription")}</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {data.recommendations.map((r) => (
            <li
              key={r.id}
              className="flex flex-col gap-3 rounded-lg border p-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="space-y-1">
                <p className="font-medium">
                  {t(MESSAGE_KEY[r.kind], {
                    count: formatNumber(r.customers, locale),
                    segment: ts(`${r.segment}.name`),
                  })}
                </p>
                <p className="text-sm text-muted-foreground">
                  {t("nbaPotential", { amount: formatCompactIDR(r.potential, locale) })}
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
