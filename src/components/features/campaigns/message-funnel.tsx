"use client";

import { useTranslations } from "next-intl";
import { IconAlertCircle, IconMessage2 } from "@tabler/icons-react";
import type { MessageStats } from "@/data/campaigns";
import { formatNumber, formatPercent } from "@/lib/format";

const STAGES = [
  { key: "total", color: "#a9ddd6" },
  { key: "sent", color: "#6ec0b7" },
  { key: "delivered", color: "#2f9a8f" },
  { key: "read", color: "#016560" },
  { key: "reply", color: "#013f3b" },
] as const;

const WIDTH = 100;
const HEIGHT = 40;
/** Tinggi minimum supaya tahap bernilai sangat kecil tetap terlihat. */
const MIN = 0.17;

/** Corong pengiriman. Tanpa `stats` (belum terkirim) hanya menampilkan total penerima. */
export function MessageFunnel({ title, stats, total }: { title: string; stats?: MessageStats; total: number }) {
  const t = useTranslations("Funnel");
  const ratio = (v: number) => (stats && stats.total ? v / stats.total : 0);

  return (
    <section className="space-y-4 rounded-xl border p-4">
      <h3 className="flex items-center gap-2 text-sm font-semibold">
        <IconMessage2 className="size-4.5 text-brand" aria-hidden />
        {title}
      </h3>
      {stats && (
        <div className="relative" aria-hidden>
          <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" className="h-44 w-full">
            {STAGES.map((s, i) => {
              const step = WIDTH / STAGES.length;
              const h = Math.max(ratio(stats[s.key]), MIN) * HEIGHT;
              const nextH = STAGES[i + 1] ? Math.max(ratio(stats[STAGES[i + 1].key]), MIN) * HEIGHT : h;
              const x = i * step;
              const top = (v: number) => (HEIGHT - v) / 2;
              const bottom = (v: number) => (HEIGHT + v) / 2;
              return (
                <path
                  key={s.key}
                  fill={s.color}
                  d={`M${x} ${top(h)} H${x + step * 0.75} C${x + step * 0.88} ${top(h)} ${x + step * 0.88} ${top(nextH)} ${x + step} ${top(nextH)} V${bottom(nextH)} C${x + step * 0.88} ${bottom(nextH)} ${x + step * 0.88} ${bottom(h)} ${x + step * 0.75} ${bottom(h)} H${x} Z`}
                />
              );
            })}
          </svg>
          <div className="absolute inset-0 grid grid-cols-5 items-center">
            {STAGES.map((s) => (
              <span key={s.key} className="mx-auto rounded-full bg-white/90 px-2 py-0.5 text-2xs">
                {formatPercent(ratio(stats[s.key]) * 100, "en", s.key === "reply" ? 1 : 0)}
              </span>
            ))}
          </div>
        </div>
      )}
      <dl className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        {STAGES.map((s) => (
          <div key={s.key} className="rounded-lg border p-3">
            <dt className="flex items-center gap-1.5 text-2xs text-muted-foreground">
              <span aria-hidden className="size-2.5 rounded-full" style={{ backgroundColor: s.color }} />
              {t(s.key)}
            </dt>
            <dd className="mt-1 text-lg font-bold tabular-nums">
              {stats ? formatNumber(stats[s.key], "en") : s.key === "total" ? formatNumber(total, "en") : "-"}
            </dd>
          </div>
        ))}
      </dl>
      {stats && stats.failed > 0 && (
        <div className="flex gap-2 rounded-lg border border-[#fca5a5] bg-[#fef2f2] p-3 text-xs">
          <IconAlertCircle className="size-4 shrink-0 text-[#b91c1c]" aria-hidden />
          <div>
            <p className="font-semibold text-[#b91c1c]">{t("failed", { count: stats.failed })}</p>
            <p>{t("failedBody", { share: formatPercent((stats.failed / stats.total) * 100, "en") })}</p>
          </div>
        </div>
      )}
    </section>
  );
}
