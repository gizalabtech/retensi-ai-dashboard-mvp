"use client";

import { useLocale, useTranslations } from "next-intl";
import { IconAlertTriangle } from "@tabler/icons-react";
import { Delta } from "@/components/features/overview/delta";
import { Card, CardContent } from "@/components/ui/card";
import type { OverviewV2Data, SegmentIdV2 } from "@/data/overview-v2";
import { formatIDR, formatNumber, formatPercent } from "@/lib/format";

/** Warna aksen per segmen: hijau (sehat) → biru (baru) → oranye (perlu perhatian) → merah (berisiko). */
const ACCENT: Record<SegmentIdV2, string> = {
  champion: "bg-green-600",
  loyal: "bg-green-500",
  potentialLoyalist: "bg-green-400",
  newCustomer: "bg-blue-500",
  promising: "bg-orange-400",
  needAttention: "bg-orange-500",
  aboutToSleep: "bg-red-400",
  atRisk: "bg-red-500",
  hibernating: "bg-red-700",
};

const RISK: SegmentIdV2[] = ["aboutToSleep", "atRisk", "hibernating"];

function StatRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium tabular-nums">{value}</span>
    </div>
  );
}

export function SegmentGrid({ data }: { data: OverviewV2Data }) {
  const t = useTranslations("OverviewV2");
  const locale = useLocale() as "id" | "en";
  const max = Math.max(...data.segments.map((s) => s.customers));

  return (
    <section aria-labelledby="rfm-heading" className="space-y-3">
      <div className="space-y-1">
        <h2 id="rfm-heading" className="text-xl font-semibold">
          {t("segmentsTitle")}
        </h2>
        <p className="text-muted-foreground">{t("segmentsDescription")}</p>
      </div>

      <ul className="grid gap-4 @2xl/main:grid-cols-2 @4xl/main:grid-cols-3">
        {data.segments.map((s) => {
          const risk = RISK.includes(s.id);
          return (
            <li key={s.id}>
              <Card className="h-full">
                <CardContent className="flex h-full flex-col gap-3">
                  <div className="flex items-center gap-2">
                    <span
                      aria-hidden
                      className={`size-3 shrink-0 rounded-full ${ACCENT[s.id]}`}
                    />
                    <p className="font-medium">{t(`segment.${s.id}`)}</p>
                    {risk && (
                      <span className="ml-auto flex items-center gap-1 text-sm text-bad">
                        <IconAlertTriangle className="size-4" aria-hidden />
                        <span className="sr-only">{t("riskZone")}</span>
                        <span aria-hidden>{t("riskZone")}</span>
                      </span>
                    )}
                  </div>

                  <div className="space-y-1">
                    <p className="text-3xl font-semibold tracking-tight tabular-nums">
                      {formatNumber(s.customers, locale)}
                      <span className="ml-2 text-base font-normal text-muted-foreground">
                        {t("custUnit")}
                      </span>
                    </p>
                    {/* Segmen berisiko: jumlah customer naik = buruk (merah), turun = baik (hijau). */}
                    <Delta value={s.delta} unit="%" upIsGood={!risk} />
                    <p className="text-sm text-muted-foreground tabular-nums">
                      {t("shareOfDatabase", { percent: formatPercent(s.share, locale) })}
                    </p>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-muted" aria-hidden>
                    <div
                      className={`h-full rounded-full ${ACCENT[s.id]}`}
                      style={{ width: `${Math.max((s.customers / max) * 100, 3)}%` }}
                    />
                  </div>

                  <div className="mt-auto space-y-2 border-t pt-3">
                    <StatRow label={t("avgTrx")} value={formatIDR(s.avgTrx, locale)} />
                    <StatRow
                      label={t("salesContribution")}
                      value={`${s.salesContribution}%`}
                    />
                  </div>
                </CardContent>
              </Card>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
