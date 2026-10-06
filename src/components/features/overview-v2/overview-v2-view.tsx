"use client";

import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { IconRefresh } from "@tabler/icons-react";
import { PageHeader } from "@/components/page-header";
import { overviewV2Repository } from "@/data/overview-v2";
import {
  formatRange,
  RANGE_PRESETS,
  resolveRange,
  type RangePreset,
} from "@/lib/date-range";
import { useWorkspace } from "@/store/workspace";
import { BentoSection } from "./bento-section";
import { KpiGrid } from "./kpi-grid";
import { PeriodFilter } from "./period-filter";
import { SegmentGrid } from "./segment-grid";

function parsePreset(value: string | null): RangePreset {
  return RANGE_PRESETS.find((p) => p === value) ?? "30d";
}

export function OverviewV2View() {
  const t = useTranslations("OverviewV2");
  const locale = useLocale() as "id" | "en";
  const searchParams = useSearchParams();
  const { business, plan } = useWorkspace();

  const preset = parsePreset(searchParams.get("period"));
  const from = searchParams.get("from");
  const to = searchParams.get("to");

  const resolved = useMemo(() => resolveRange(preset, from, to), [preset, from, to]);
  const data = useMemo(
    () => overviewV2Repository.get(business.id, resolved.range),
    [business.id, resolved.range],
  );

  return (
    <div className="@container/main space-y-8">
      <PageHeader
        title={t("title")}
        description={t("description")}
        actions={
          <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <IconRefresh className="size-4" aria-hidden />
            {t("synced", { minutes: data.syncedMinutesAgo })}
          </span>
        }
      />

      <div className="-mt-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <p className="text-muted-foreground">
          {t("rangeCaption", {
            range: formatRange(resolved.range, locale),
            previous: formatRange(resolved.previous, locale),
          })}
        </p>
        <PeriodFilter resolved={resolved} />
      </div>

      <SegmentGrid data={data} />
      <KpiGrid data={data} />
      <BentoSection data={data} plan={plan} />
    </div>
  );
}
