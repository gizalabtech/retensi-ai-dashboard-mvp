"use client";

import { useLocale, useTranslations } from "next-intl";
import { IconArrowDownRight, IconArrowUpRight } from "@tabler/icons-react";
import { formatSigned } from "@/lib/format";
import { cn } from "@/lib/utils";

interface DeltaProps {
  value: number;
  /** "%" untuk perubahan persen, "pts" untuk selisih poin persentase. */
  unit: "%" | "pts";
  /** false untuk metrik yang baiknya turun (mis. Churn Rate). */
  upIsGood?: boolean;
  className?: string;
}

/** Perubahan vs periode sebelumnya. Arah ditandai ikon + teks, bukan warna saja. */
export function Delta({ value, unit, upIsGood = true, className }: DeltaProps) {
  const locale = useLocale() as "id" | "en";
  const t = useTranslations("Overview");
  const up = value >= 0;
  const good = up === upIsGood;
  const Icon = up ? IconArrowUpRight : IconArrowDownRight;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 text-sm font-medium",
        good ? "text-good" : "text-bad",
        className,
      )}
    >
      <Icon className="size-4" aria-hidden />
      <span className="sr-only">{up ? t("up") : t("down")} </span>
      {formatSigned(value, locale)}
      {unit === "%" ? "%" : ` ${t("pointsAbbr")}`}
    </span>
  );
}
