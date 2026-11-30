"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { PageTitle } from "@/components/shared/page-parts";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { POS_PROVIDERS } from "@/data/data-sources";
import type { Transaction } from "@/data/transactions";
import { Link } from "@/i18n/navigation";
import { downloadCsv } from "@/lib/csv";
import { RFM_SEGMENTS } from "@/lib/rfm-segments";
import { useDataSourceStore } from "@/store/data-source";
import { useSetupProgress } from "@/store/onboarding";
import { splitTransactions, useTransactionStore } from "@/store/transactions";
import { useHydrated } from "@/store/use-hydrated";
import { SOURCE_STATES, SourceStatus, type SourceState } from "./source-status";
import { TransactionReview } from "./transaction-review";

function exportClean(rows: Transaction[]) {
  downloadCsv("transactions.csv", [
    ["Segment", "Trx_ID", "Customer", "Phone", "Date", "Amount"],
    ...rows.map((r) => [
      RFM_SEGMENTS.find((s) => s.id === r.segment)?.name ?? "",
      r.trxId,
      r.customer,
      r.phone,
      r.date,
      String(r.amount),
    ]),
  ]);
}

export function DataTransactionsView() {
  const t = useTranslations("DataTransactions");
  const ts = useTranslations("SourceStatus");
  const ready = useHydrated(useDataSourceStore, useTransactionStore);
  const { resumeHref } = useSetupProgress();
  const connectedPos = useDataSourceStore((s) => s.connectedPos);
  const files = useDataSourceStore((s) => s.files);
  const fixes = useTransactionStore((s) => s.fixes);
  /** Dipilih lewat menu demo atau hasil aksi simulasi; null = ikut kondisi nyata. */
  const [override, setOverride] = useState<SourceState | null>(null);

  if (!ready) return null;
  const actual: SourceState = connectedPos.length ? "posConnected" : files.length ? "upToDate" : "empty";
  const state = override ?? actual;
  const posName = POS_PROVIDERS.find((p) => p.id === connectedPos[0])?.name ?? "Moka";

  return (
    <div className="flex flex-col gap-4">
      <PageTitle
        title={t("title")}
        actions={
          <label className="flex items-center gap-2 text-2xs text-muted-foreground">
            {t("demoState")}
            <Select value={state} onValueChange={(v) => setOverride(v as SourceState)}>
              <SelectTrigger className="bg-background text-2xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent position="popper">
                {SOURCE_STATES.map((s) => (
                  <SelectItem key={s} value={s} className="text-2xs">
                    {ts(`${s}.name`)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </label>
        }
      />
      <SourceStatus
        state={state}
        posName={posName}
        onStateChange={setOverride}
        onExport={() => exportClean(splitTransactions(fixes).clean)}
      />
      {state === "empty" ? (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed bg-background p-10 text-center">
          <p className="text-sm font-semibold">{t("emptyTitle")}</p>
          <p className="max-w-md text-xs text-muted-foreground">{t("emptyBody")}</p>
          <Button asChild size="sm" className="bg-brand text-xs text-brand-foreground hover:bg-brand-dark">
            <Link href={resumeHref}>{t("connect")}</Link>
          </Button>
        </div>
      ) : (
        <TransactionReview showSegment />
      )}
    </div>
  );
}
