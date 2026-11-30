"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { IconChevronLeft, IconChevronRight, type Icon } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

/** Pembungkus dan sel tabel; tabel bisa digeser di layar kecil. */
export const TABLE_WRAP = "overflow-hidden rounded-xl border bg-background";
export const TH = "h-10 px-3 text-left text-2xs font-semibold text-foreground whitespace-nowrap";
export const TD = "px-3 py-3 align-middle text-xs";

export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  tone,
}: {
  label: string;
  value: string | number;
  hint?: string;
  icon?: Icon;
  tone?: "good" | "bad";
}) {
  return (
    <div className="rounded-xl border border-line bg-background p-4">
      <dt className="flex items-center gap-2 text-xs text-muted-foreground">
        {Icon && <Icon className="size-4" aria-hidden />}
        {label}
      </dt>
      <dd
        className={cn(
          "mt-2 text-xl font-bold tabular-nums",
          tone === "good" && "text-[#15803d]",
          tone === "bad" && "text-[#b91c1c]",
        )}
      >
        {value}
      </dd>
      {hint && <dd className="mt-1 text-2xs text-muted-foreground">{hint}</dd>}
    </div>
  );
}

/** Filter "Label : nilai"; nilai "all" berarti tanpa filter. */
export function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: readonly { value: string; label: string }[];
  onChange: (value: string) => void;
}) {
  const t = useTranslations("Common");
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger aria-label={label} className="bg-background text-xs data-[size=default]:h-9">
        <span className="text-muted-foreground">{label} :</span>
        <SelectValue />
      </SelectTrigger>
      <SelectContent position="popper">
        <SelectItem value="all" className="text-xs">
          {t("all")}
        </SelectItem>
        {options.map((o) => (
          <SelectItem key={o.value} value={o.value} className="text-xs">
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function usePagination<T>(items: T[], initialSize = 10) {
  const [size, setSize] = useState(initialSize);
  const [page, setPage] = useState(1);
  const pages = Math.max(1, Math.ceil(items.length / size));
  const current = Math.min(page, pages);
  const start = (current - 1) * size;
  return {
    rows: items.slice(start, start + size),
    controls: {
      page: current,
      pages,
      size,
      total: items.length,
      from: items.length ? start + 1 : 0,
      to: Math.min(start + size, items.length),
      setPage,
      setSize: (n: number) => {
        setSize(n);
        setPage(1);
      },
    },
  };
}

export function Pagination({
  page,
  pages,
  size,
  total,
  from,
  to,
  setPage,
  setSize,
}: ReturnType<typeof usePagination>["controls"]) {
  const t = useTranslations("Common");
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 text-2xs">
      <div className="flex items-center gap-3">
        <span>{t("perPage")}</span>
        <Select value={String(size)} onValueChange={(v) => setSize(Number(v))}>
          <SelectTrigger aria-label={t("perPage")} className="bg-background text-2xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent position="popper">
            {[5, 10, 25, 50].map((n) => (
              <SelectItem key={n} value={String(n)} className="text-2xs">
                {n}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <span className="tabular-nums">{t("range", { from, to, total })}</span>
      </div>
      <nav aria-label={t("pagination")} className="flex items-center gap-1">
        <Button type="button" variant="ghost" size="sm" className="text-2xs" disabled={page <= 1} onClick={() => setPage(page - 1)}>
          <IconChevronLeft />
          {t("previous")}
        </Button>
        <span className="px-2 tabular-nums">{t("pageOf", { page, pages })}</span>
        <Button type="button" variant="ghost" size="sm" className="text-2xs" disabled={page >= pages} onClick={() => setPage(page + 1)}>
          {t("next")}
          <IconChevronRight />
        </Button>
      </nav>
    </div>
  );
}
