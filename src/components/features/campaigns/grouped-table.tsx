"use client";

import { useTranslations } from "next-intl";
import { SegmentBadge } from "@/components/shared/badges";
import { TABLE_WRAP, TD, TH } from "@/components/shared/data-parts";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { goalLabel, type Campaign } from "@/data/campaigns";
import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { groupBySegment } from "./campaign-filters";

const SPAN = "border-r align-middle whitespace-normal";

/** Tabel campaign bergaya desain: sel Target dan Campaign Name digabung per kelompok. */
export function GroupedTable({
  groups,
  columns,
}: {
  groups: ReturnType<typeof groupBySegment>;
  columns: { label: string; cell: (c: Campaign) => React.ReactNode }[];
}) {
  const t = useTranslations("Campaigns");
  return (
    <div className={TABLE_WRAP}>
      <Table>
        <TableHeader className="bg-muted">
          <TableRow>
            <TableHead className={TH}>{t("target")}</TableHead>
            <TableHead className={TH}>{t("campaignName")}</TableHead>
            {columns.map((c) => (
              <TableHead key={c.label} className={TH}>
                {c.label}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {groups.length === 0 && (
            <TableRow>
              <TableCell colSpan={columns.length + 2} className="py-10 text-center text-xs text-muted-foreground">
                {t("noMatch")}
              </TableCell>
            </TableRow>
          )}
          {groups.map((group) =>
            group.objectives.map((objective, oi) =>
              objective.rows.map((campaign, ri) => (
                <TableRow key={campaign.id} className="hover:bg-transparent">
                  {oi === 0 && ri === 0 && (
                    <TableCell rowSpan={group.rows.length} className={cn(TD, SPAN, "min-w-44")}>
                      <div className="space-y-1.5">
                        <SegmentBadge id={group.segment} />
                        <p className="text-2xs text-brand">{t("campaignCount", { count: group.objectives.length })}</p>
                        <p className="inline-block rounded-full bg-muted px-2.5 py-0.5 text-2xs">
                          {t("customerCount", {
                            count: formatNumber(
                              group.rows.reduce((sum, c) => sum + c.customers, 0),
                              "en",
                            ),
                          })}
                        </p>
                      </div>
                    </TableCell>
                  )}
                  {ri === 0 && (
                    <TableCell rowSpan={objective.rows.length} className={cn(TD, SPAN, "min-w-64")}>
                      <p>{objective.objective}</p>
                      <p className="mt-1 text-2xs text-muted-foreground">
                        {[...new Set(objective.rows.map((c) => goalLabel(c.goal)))].join(", ")}
                      </p>
                    </TableCell>
                  )}
                  {columns.map((c) => (
                    <TableCell key={c.label} className={TD}>
                      {c.cell(campaign)}
                    </TableCell>
                  ))}
                </TableRow>
              )),
            ),
          )}
        </TableBody>
      </Table>
    </div>
  );
}

export function ProfileCell({ campaign, preview }: { campaign: Campaign; preview?: boolean }) {
  const t = useTranslations("Campaigns");
  return (
    <div className="min-w-40 space-y-1">
      <p className="font-medium">{campaign.profile}</p>
      {preview && (
        <p className="max-w-56 truncate text-2xs text-muted-foreground" title={campaign.message}>
          {campaign.message}
        </p>
      )}
      <p className="inline-block rounded-full bg-muted px-2.5 py-0.5 text-2xs">
        {t("customerShort", { count: formatNumber(campaign.customers, "en") })}
      </p>
    </div>
  );
}
