"use client";

import { useLocale, useTranslations } from "next-intl";
import { IconAlertTriangle } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { OverviewData, SegmentId } from "@/data/overview";
import { Link } from "@/i18n/navigation";
import { formatCompactIDR, formatNumber } from "@/lib/format";

const DANGER: SegmentId[] = ["aboutToSleep", "atRisk"];

export function SegmentDistribution({ data }: { data: OverviewData }) {
  const t = useTranslations("Overview");
  const ts = useTranslations("Segments");
  const locale = useLocale() as "id" | "en";
  const max = Math.max(...data.segments.map((s) => s.customers));

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-xl">{t("segmentsTitle")}</CardTitle>
        <CardDescription>{t("segmentsDescription")}</CardDescription>
      </CardHeader>
      <CardContent className="flex h-full flex-col gap-4">
        <ul className="space-y-3">
          {data.segments.map((s) => {
            const danger = DANGER.includes(s.id);
            return (
              <li key={s.id} className="grid grid-cols-[minmax(0,9.5rem)_1fr_auto] items-center gap-3">
                <span className="flex items-center gap-1.5 truncate" title={ts(`${s.id}.strategy`)}>
                  {danger && (
                    <>
                      <IconAlertTriangle className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                      <span className="sr-only">{t("dangerZone")}: </span>
                    </>
                  )}
                  <span className="truncate">{ts(`${s.id}.name`)}</span>
                </span>
                <div className="h-5" aria-hidden>
                  <div
                    className="h-full rounded-r-[4px]"
                    style={{
                      width: `${Math.max((s.customers / max) * 100, 3)}%`,
                      backgroundColor: "var(--chart-1)",
                    }}
                  />
                </div>
                <span className="text-right tabular-nums">
                  <span className="font-medium">{formatNumber(s.customers, locale)}</span>
                  <span className="ml-2 text-sm text-muted-foreground">
                    {formatCompactIDR(s.value, locale)}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
        <div className="mt-auto flex items-center justify-between gap-3 border-t pt-4">
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <IconAlertTriangle className="size-4" aria-hidden />
            {t("dangerZone")}: About to Sleep, At Risk
          </p>
          <Button variant="outline" size="sm" asChild>
            <Link href="/segments">{t("viewSegments")}</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
