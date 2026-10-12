"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  IconArrowDown,
  IconArrowUp,
  IconLayoutGrid,
  IconLayoutList,
  IconSelector,
} from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { getSegmentResults } from "@/data/journey-results";
import { getCampaignProgress } from "@/data/journey-strategy-status";
import { SEGMENT_JOURNEYS } from "@/data/journeys";
import type { SegmentIdV2, SegmentStatV2 } from "@/data/overview-v2";
import { formatIDR, formatNumber, formatPercent } from "@/lib/format";
import { SEGMENT_ACCENT } from "@/lib/segments";
import { cn } from "@/lib/utils";
import { CampaignProgress } from "./campaign-progress";

type ViewMode = "list" | "grid";
type SortKey = "customers" | "avgTrx" | "activeCampaigns";
type SortDir = "asc" | "desc";
interface Sort {
  key: SortKey;
  dir: SortDir;
}

const SORT_COLUMNS: { key: SortKey; label: "statCustomers" | "statAvgTrx" | "statActiveCampaigns" }[] = [
  { key: "customers", label: "statCustomers" },
  { key: "avgTrx", label: "statAvgTrx" },
  { key: "activeCampaigns", label: "statActiveCampaigns" },
];

/** Klik pertama = naik, kedua = turun, ketiga = kembali ke urutan RFM. */
function nextSort(current: Sort | null, key: SortKey): Sort | null {
  if (current?.key !== key) return { key, dir: "asc" };
  return current.dir === "asc" ? { key, dir: "desc" } : null;
}

function SortButton({
  column,
  sort,
  onSort,
}: {
  column: (typeof SORT_COLUMNS)[number];
  sort: Sort | null;
  onSort: (key: SortKey) => void;
}) {
  const t = useTranslations("Journeys");
  const t2 = useTranslations("Journeys2");
  const active = sort?.key === column.key;
  const Icon = !active ? IconSelector : sort.dir === "asc" ? IconArrowUp : IconArrowDown;
  return (
    <button
      type="button"
      onClick={() => onSort(column.key)}
      aria-label={t2("sortByColumn", { column: t(column.label) })}
      className="-mx-2 inline-flex items-center gap-1 rounded-md px-2 py-1 outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
    >
      {t(column.label)}
      <Icon className={cn("size-3.5 shrink-0", active ? "text-foreground" : "text-muted-foreground")} aria-hidden />
    </button>
  );
}

function ariaSort(sort: Sort | null, key: SortKey) {
  if (sort?.key !== key) return "none" as const;
  return sort.dir === "asc" ? ("ascending" as const) : ("descending" as const);
}

const VALUE: Record<SortKey, (s: SegmentStatV2) => number> = {
  customers: (s) => s.customers,
  avgTrx: (s) => s.avgTrx,
  activeCampaigns: (s) => s.activeCampaigns,
};

export function SegmentList({
  segments,
  activeId,
  onOpen,
}: {
  segments: SegmentStatV2[];
  activeId: SegmentIdV2 | null;
  onOpen: (id: SegmentIdV2) => void;
}) {
  const t = useTranslations("Journeys");
  const t2 = useTranslations("Journeys2");
  const ts = useTranslations("OverviewV2.segment");
  const locale = useLocale() as "id" | "en";
  const [view, setView] = useState<ViewMode>("list");
  const [sort, setSort] = useState<Sort | null>(null);

  // Nomor urut tetap mengikuti urutan RFM, bukan hasil sort.
  const rows = useMemo(() => {
    const numbered = segments.map((s, i) => ({ s, n: i + 1 }));
    if (!sort) return numbered;
    const dir = sort.dir === "asc" ? 1 : -1;
    return [...numbered].sort((a, b) => (VALUE[sort.key](a.s) - VALUE[sort.key](b.s)) * dir);
  }, [segments, sort]);

  const toggleSort = (key: SortKey) => setSort((cur) => nextSort(cur, key));

  // Campaign berjalan dari total campaign tiap segmen (riwayat campaign segmen).
  const progress = useMemo(
    () =>
      Object.fromEntries(
        segments.map((s) => [s.id, getCampaignProgress(s, getSegmentResults(s.id, SEGMENT_JOURNEYS[s.id]))]),
      ) as Record<SegmentIdV2, { running: number; total: number }>,
    [segments],
  );
  const goalOf = (id: SegmentIdV2) => t("goalLabel", { goal: t(`goal.${SEGMENT_JOURNEYS[id].goal}`) });

  // Share of database digabung ke Customers, Sales contribution ke Average trx (informasi yang saling berkaitan).
  const values = (s: SegmentStatV2) => ({
    customers: formatNumber(s.customers, locale),
    avgTrx: formatIDR(s.avgTrx, locale),
    activeCampaigns: formatNumber(s.activeCampaigns, locale),
  });
  const subs = (s: SegmentStatV2): Partial<Record<SortKey, string>> => ({
    customers: t2("shareSub", { value: formatPercent(s.share, locale, 0) }),
    avgTrx: t2("salesSub", { value: `${s.salesContribution}%` }),
  });

  return (
    <section aria-label={t("railTitle")} className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <p className="flex-1 text-xs font-medium text-muted-foreground">{t("railTitle")}</p>
        {view === "grid" && (
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={t2("sortBy")}>
            <span className="text-2xs text-muted-foreground">{t2("sortBy")}</span>
            {SORT_COLUMNS.map((c) => {
              const active = sort?.key === c.key;
              const Icon = !active ? IconSelector : sort.dir === "asc" ? IconArrowUp : IconArrowDown;
              return (
                <Button
                  key={c.key}
                  type="button"
                  variant="outline"
                  size="xs"
                  aria-pressed={active}
                  onClick={() => toggleSort(c.key)}
                  className={cn("h-7 text-2xs", active && "border-brand")}
                >
                  {t(c.label)}
                  <Icon className="size-3.5" aria-hidden />
                </Button>
              );
            })}
          </div>
        )}
        <ToggleGroup
          type="single"
          variant="outline"
          size="sm"
          spacing={0}
          value={view}
          onValueChange={(v) => v && setView(v as ViewMode)}
          aria-label={t2("viewLabel")}
        >
          <ToggleGroupItem value="list" aria-label={t2("viewList")}>
            <IconLayoutList className="size-4" aria-hidden />
          </ToggleGroupItem>
          <ToggleGroupItem value="grid" aria-label={t2("viewGrid")}>
            <IconLayoutGrid className="size-4" aria-hidden />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      {view === "list" ? (
        <div className="overflow-hidden rounded-xl border bg-card">
          <Table className="text-xs">
            <TableHeader className="bg-muted/60 [&_tr]:border-b">
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-14 pl-4 text-muted-foreground">#</TableHead>
                <TableHead className="w-[280px]">{t2("segmentCol")}</TableHead>
                {SORT_COLUMNS.map((c) => (
                  <TableHead key={c.key} aria-sort={ariaSort(sort, c.key)}>
                    <SortButton column={c} sort={sort} onSort={toggleSort} />
                  </TableHead>
                ))}
                <TableHead className="w-24 pr-4">
                  <span className="sr-only">{t2("actionsCol")}</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map(({ s, n }) => {
                const v = values(s);
                const sub = subs(s);
                return (
                  <TableRow
                    key={s.id}
                    onClick={() => onOpen(s.id)}
                    data-state={s.id === activeId ? "selected" : undefined}
                    className="cursor-pointer"
                  >
                    <TableCell className="py-4 pl-4">
                      <span className="flex size-6 items-center justify-center rounded-full bg-muted text-2xs font-medium text-muted-foreground">
                        {n}
                      </span>
                    </TableCell>
                    <TableCell className="py-3.5">
                      <button
                        type="button"
                        aria-haspopup="dialog"
                        className="flex items-center gap-2 rounded-sm text-left font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <span aria-hidden className={cn("size-2.5 shrink-0 rounded-full", SEGMENT_ACCENT[s.id])} />
                        {ts(s.id)}
                      </button>
                      <p className="pl-[18px] text-2xs text-muted-foreground">{goalOf(s.id)}</p>
                    </TableCell>
                    {(["customers", "avgTrx"] as const).map((k) => (
                      <TableCell key={k} className="py-3 tabular-nums">
                        <p>{v[k]}</p>
                        <p className="text-2xs text-muted-foreground">{sub[k]}</p>
                      </TableCell>
                    ))}
                    <TableCell className="py-3">
                      <CampaignProgress
                        running={progress[s.id].running}
                        total={progress[s.id].total}
                        barClassName="w-30"
                      />
                    </TableCell>
                    <TableCell className="py-3 pr-4 text-right">
                      <Button
                        type="button"
                        variant="outline"
                        size="xs"
                        aria-haspopup="dialog"
                        aria-label={t2("detailFor", { segment: ts(s.id) })}
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpen(s.id);
                        }}
                        className="h-7 text-xs"
                      >
                        {t2("detail")}
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {rows.map(({ s, n }) => {
            const v = values(s);
            const sub = subs(s);
            const active = s.id === activeId;
            return (
              <li
                key={s.id}
                className={cn(
                  "flex flex-col gap-4 rounded-xl border bg-card p-4 transition-colors",
                  active && "border-brand bg-muted",
                )}
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-2xs font-medium text-muted-foreground">
                    {n}
                  </span>
                  <span aria-hidden className={cn("size-2.5 shrink-0 rounded-full", SEGMENT_ACCENT[s.id])} />
                  <span className="min-w-0 flex-1 truncate text-xs font-semibold">{ts(s.id)}</span>
                  <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-2xs text-muted-foreground">
                    {t(`goal.${SEGMENT_JOURNEYS[s.id].goal}`)}
                  </span>
                </div>
                <dl className="grid grid-cols-3 gap-x-3">
                  {SORT_COLUMNS.map((c) => (
                    <div key={c.key} className="min-w-0">
                      <dt className="truncate text-2xs text-muted-foreground">{t(c.label)}</dt>
                      {c.key === "activeCampaigns" ? (
                        <dd className="pt-0.5">
                          <CampaignProgress running={progress[s.id].running} total={progress[s.id].total} />
                        </dd>
                      ) : (
                        <>
                          <dd className="truncate text-xs font-medium tabular-nums">{v[c.key]}</dd>
                          {sub[c.key] && <dd className="truncate text-2xs text-muted-foreground">{sub[c.key]}</dd>}
                        </>
                      )}
                    </div>
                  ))}
                </dl>
                <Button
                  type="button"
                  variant="outline"
                  size="xs"
                  aria-haspopup="dialog"
                  aria-label={t2("detailFor", { segment: ts(s.id) })}
                  onClick={() => onOpen(s.id)}
                  className="h-7 w-full text-xs"
                >
                  {t2("detail")}
                </Button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
