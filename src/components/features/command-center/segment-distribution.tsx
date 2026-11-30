"use client";

import { useTranslations } from "next-intl";
import type { SegmentStat } from "@/data/command-center";
import { formatNumber, formatPercent } from "@/lib/format";
import { RFM_SEGMENTS } from "@/lib/rfm-segments";

/** Keliling lingkaran donat dibuat 100 supaya panjang busur = persentase. */
const RADIUS = 100 / (2 * Math.PI);

export function SegmentDistribution({ segments, total }: { segments: SegmentStat[]; total: number }) {
  const t = useTranslations("CommandCenter");
  const rows = RFM_SEGMENTS.flatMap((meta) => {
    const stat = segments.find((s) => s.id === meta.id);
    return stat ? [{ ...meta, ...stat }] : [];
  });

  return (
    <section
      aria-labelledby="distribution-title"
      className="flex flex-col gap-3 rounded-2xl border bg-background p-4 shadow-sm"
    >
      <div>
        <h2 id="distribution-title" className="text-sm font-bold text-heading">
          {t("distributionTitle")}
        </h2>
        <p className="text-xs text-subtle">{t("distributionSubtitle")}</p>
      </div>

      <div className="relative mx-auto size-52">
        <svg
          viewBox="0 0 42 42"
          className="size-full -rotate-90"
          role="img"
          aria-label={t("distributionLabel", { total: formatNumber(total, "en") })}
        >
          {rows.map((row, i) => {
            const start = rows.slice(0, i).reduce((sum, r) => sum + r.customerShare, 0);
            return (
              <circle
                key={row.id}
                cx="21"
                cy="21"
                r={RADIUS}
                fill="none"
                stroke={row.color}
                strokeWidth="6.5"
                strokeDasharray={`${Math.max(row.customerShare - 0.3, 0)} ${100 - Math.max(row.customerShare - 0.3, 0)}`}
                strokeDashoffset={-start}
              />
            );
          })}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-bold text-heading tabular-nums">{formatNumber(total, "en")}</span>
          <span className="text-[0.6875rem] tracking-wide text-subtle uppercase">{t("total")}</span>
        </div>
      </div>

      <ul className="space-y-2">
        {rows.map((row) => (
          <li key={row.id} className="flex items-center gap-2.5 text-2xs">
            <span aria-hidden className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: row.color }} />
            <span className="min-w-0 flex-1 truncate text-subtle">
              {row.code} {row.name}
            </span>
            <span className="font-bold tabular-nums">{formatNumber(row.customers, "en")}</span>
            <span className="w-9 text-right text-subtle tabular-nums">
              {formatPercent(row.customerShare, "en", 0)}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
