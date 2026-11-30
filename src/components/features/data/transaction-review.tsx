"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { IconAlertTriangle, IconCheck, IconDatabase, IconX } from "@tabler/icons-react";
import { SegmentBadge } from "@/components/shared/badges";
import { FilterSelect, Pagination, StatCard, TABLE_WRAP, TD, TH, usePagination } from "@/components/shared/data-parts";
import { toast } from "@/components/shared/toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { isValidPhone, type Transaction } from "@/data/transactions";
import { formatNumber } from "@/lib/format";
import { RFM_SEGMENTS } from "@/lib/rfm-segments";
import { cn } from "@/lib/utils";
import { splitTransactions, useTransactionStore } from "@/store/transactions";

/** Ringkasan, tab data bersih/kotor, dan perbaikan nomor. Dipakai onboarding dan Data Transactions. */
export function TransactionReview({ showSegment }: { showSegment?: boolean }) {
  const t = useTranslations("Transactions");
  const fixes = useTransactionStore((s) => s.fixes);
  const { clean, dirty, total } = splitTransactions(fixes);
  const [tab, setTab] = useState<"clean" | "dirty">("clean");
  const [segment, setSegment] = useState("all");
  const withSegment = showSegment && tab === "clean";
  const source =
    tab === "dirty" ? dirty : withSegment && segment !== "all" ? clean.filter((r) => r.segment === segment) : clean;
  const { rows, controls } = usePagination(source);

  return (
    <div className="flex flex-col gap-4">
      <dl className="grid gap-3 sm:grid-cols-3">
        <StatCard icon={IconDatabase} label={t("total")} value={total} />
        <StatCard icon={IconCheck} label={t("cleanLabel")} value={clean.length} tone="good" />
        <StatCard icon={IconX} label={t("dirtyLabel")} value={dirty.length} tone="bad" />
      </dl>
      {dirty.length > 0 && (
        <p className="flex items-center gap-2 rounded-lg bg-[#fff7ed] px-3 py-2.5 text-xs text-[#c2410c]">
          <IconAlertTriangle className="size-4 shrink-0" aria-hidden />
          {t("heldOut", { count: dirty.length })}
        </p>
      )}
      <div className="flex gap-5 border-b" role="group" aria-label={t("tabs")}>
        {(["clean", "dirty"] as const).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={tab === key}
            onClick={() => {
              setTab(key);
              controls.setPage(1);
            }}
            className={cn(
              "-mb-px border-b-2 pb-2 text-xs font-medium",
              tab === key ? "border-brand" : "border-transparent text-muted-foreground",
            )}
          >
            {t(key === "clean" ? "cleanLabel" : "dirtyLabel")}
            {key === "dirty" && dirty.length > 0 && <span className="ml-2 text-2xs text-[#c2410c]">{dirty.length}</span>}
          </button>
        ))}
      </div>
      {withSegment && (
        <div>
          <FilterSelect
            label={t("segment")}
            value={segment}
            options={RFM_SEGMENTS.map((s) => ({ value: s.id, label: s.name }))}
            onChange={(v) => {
              setSegment(v);
              controls.setPage(1);
            }}
          />
        </div>
      )}
      <div className={TABLE_WRAP}>
        <Table>
          <TableHeader className="bg-muted">
            <TableRow>
              {withSegment && <TableHead className={TH}>{t("segment")}</TableHead>}
              <TableHead className={TH}>{t("trxId")}</TableHead>
              <TableHead className={TH}>{t("customer")}</TableHead>
              <TableHead className={TH}>{t("phone")}</TableHead>
              <TableHead className={TH}>{t("date")}</TableHead>
              <TableHead className={TH}>{t("amount")}</TableHead>
              {tab === "dirty" && <TableHead className={TH}>{t("action")}</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="py-8 text-center text-xs text-muted-foreground">
                  {tab === "dirty" ? t("noDirty") : t("noRows")}
                </TableCell>
              </TableRow>
            )}
            {rows.map((row) =>
              tab === "dirty" ? (
                <DirtyRow key={row.id} row={row} />
              ) : (
                <TableRow key={row.id}>
                  {withSegment && <TableCell className={TD}>{row.segment && <SegmentBadge id={row.segment} />}</TableCell>}
                  <Cells row={row} phone={row.phone} />
                </TableRow>
              ),
            )}
          </TableBody>
        </Table>
      </div>
      <Pagination {...controls} />
    </div>
  );
}

function Cells({ row, phone }: { row: Transaction; phone: React.ReactNode }) {
  return (
    <>
      <TableCell className={TD}>{row.trxId}</TableCell>
      <TableCell className={TD}>{row.customer}</TableCell>
      <TableCell className={TD}>{phone}</TableCell>
      <TableCell className={TD}>{row.date}</TableCell>
      <TableCell className={cn(TD, "tabular-nums")}>Rp{formatNumber(row.amount, "en")}</TableCell>
    </>
  );
}

function DirtyRow({ row }: { row: Transaction }) {
  const t = useTranslations("Transactions");
  const fixPhone = useTransactionStore((s) => s.fixPhone);
  const [draft, setDraft] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  const close = () => {
    setDraft(null);
    setFailed(false);
  };
  const save = () => {
    if (!isValidPhone(draft ?? "")) {
      setFailed(true);
      return;
    }
    fixPhone(row.id, draft!);
    toast(t("fixed", { id: row.trxId }));
  };

  return (
    <TableRow>
      <Cells
        row={row}
        phone={
          draft !== null ? (
            <div className="space-y-1">
              <Input
                autoFocus
                aria-label={t("phoneFor", { id: row.trxId })}
                aria-invalid={failed}
                value={draft}
                placeholder="+62 812-3456-7890"
                className="h-9 w-48 text-xs md:text-xs"
                onChange={(e) => {
                  setDraft(e.target.value);
                  setFailed(false);
                }}
                onKeyDown={(e) => {
                  // Tabel ini juga berada di dalam form onboarding.
                  if (e.key === "Enter") {
                    e.preventDefault();
                    save();
                  }
                }}
              />
              {failed && <p className="text-2xs text-destructive">{t("phoneFormat")}</p>}
            </div>
          ) : (
            <div className="space-y-1">
              {row.phone && <p>{row.phone}</p>}
              <p className="flex w-52 items-start gap-1.5 rounded-md bg-[#fff7ed] px-2 py-1.5 text-2xs whitespace-normal text-[#c2410c]">
                <IconAlertTriangle className="mt-0.5 size-3.5 shrink-0" aria-hidden />
                {t("invalidValue")}
              </p>
            </div>
          )
        }
      />
      <TableCell className={TD}>
        {draft !== null ? (
          <div className="flex gap-2">
            <Button type="button" variant="outline" size="sm" className="text-xs text-destructive" onClick={close}>
              {t("cancel")}
            </Button>
            <Button type="button" size="sm" className="bg-brand text-xs text-brand-foreground hover:bg-brand-dark" onClick={save}>
              {t("save")}
            </Button>
          </div>
        ) : (
          <Button type="button" variant="outline" size="sm" className="text-xs" onClick={() => setDraft(row.phone)}>
            {t("edit")}
            <span className="sr-only"> {row.trxId}</span>
          </Button>
        )}
      </TableCell>
    </TableRow>
  );
}
