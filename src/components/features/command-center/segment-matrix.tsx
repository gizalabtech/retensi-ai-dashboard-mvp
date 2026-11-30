"use client";

import { useTranslations } from "next-intl";
import type { SegmentStat } from "@/data/command-center";
import { formatNumber, formatPercent } from "@/lib/format";
import { RFM_SEGMENTS } from "@/lib/rfm-segments";

export function SegmentMatrix({ segments }: { segments: SegmentStat[] }) {
  const t = useTranslations("CommandCenter");

  return (
    <section aria-labelledby="matrix-title" className="@container/matrix flex flex-col gap-3">
      <h2 id="matrix-title" className="text-lg font-semibold text-heading">
        {t("matrixTitle")}
      </h2>
      <ul className="grid flex-1 auto-rows-fr gap-3 @md/matrix:grid-cols-2 @2xl/matrix:grid-cols-3">
        {RFM_SEGMENTS.map(({ id, code, name, color }) => {
          const stat = segments.find((s) => s.id === id);
          if (!stat) return null;
          return (
            <li
              key={id}
              className="flex flex-col justify-center rounded-lg border border-l-4 p-4 shadow-sm"
              style={{ borderColor: color, backgroundColor: `color-mix(in srgb, ${color} 6%, white)` }}
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-xs font-semibold text-heading">{name}</h3>
                <span
                  className="rounded-md px-1.5 py-0.5 text-[0.6875rem] leading-4 font-bold text-white"
                  style={{ backgroundColor: color }}
                >
                  {code}
                </span>
              </div>
              <p className="flex items-baseline gap-1.5 pt-3">
                <span className="text-xl font-bold text-heading tabular-nums">
                  {formatNumber(stat.customers, "en")}
                </span>
                <span className="text-2xs text-subtle">
                  {t("customers", { share: formatPercent(stat.customerShare, "en", 0) })}
                </span>
              </p>
              <p className="pt-1 text-2xs font-semibold text-[#396eac]">
                {t("salesContribution", { share: formatPercent(stat.salesContribution, "en", 0) })}
              </p>
              <p className="pt-2 text-[0.6875rem] leading-4 text-subtle">
                {t("segmentMeta", {
                  revenue: formatNumber(Math.round(stat.avgRevenue / 100_000) / 10, "en"),
                  days: stat.recencyDays,
                })}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
