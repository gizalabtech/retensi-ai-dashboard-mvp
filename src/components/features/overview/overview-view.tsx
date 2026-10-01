"use client";

import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { IconRefresh } from "@tabler/icons-react";
import { LockedSection } from "@/components/locked-section";
import { PageHeader } from "@/components/page-header";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { overviewRepository, PERIODS, type Period } from "@/data/overview";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useWorkspace } from "@/store/workspace";
import { CampaignsTable } from "./campaigns-table";
import { KpiSection } from "./kpi-section";
import { NextBestActions } from "./next-best-actions";
import { QuotaCard } from "./quota-card";
import { RiskSection } from "./risk-section";
import { RoiCard } from "./roi-card";
import { SegmentDistribution } from "./segment-distribution";
import { TrendChart } from "./trend-chart";

function parsePeriod(value: string | null): Period {
  return PERIODS.find((p) => p === value) ?? "30d";
}

export function OverviewView() {
  const t = useTranslations("Overview");
  const tp = useTranslations("Pages");
  const locale = useLocale() as "id" | "en";
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { business, plan } = useWorkspace();

  const period = parsePeriod(searchParams.get("period"));
  const data = useMemo(
    () => overviewRepository.get(business.id, period, locale),
    [business.id, period, locale],
  );

  return (
    <div className="space-y-8">
      <PageHeader
        title={tp("overview.title")}
        description={tp("overview.description")}
        actions={
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <IconRefresh className="size-4" aria-hidden />
              {t("synced", { minutes: data.syncedMinutesAgo })}
            </span>
            <ToggleGroup
              type="single"
              variant="outline"
              value={period}
              aria-label={t("periodLabel")}
              onValueChange={(next) => {
                if (next) router.replace({ pathname, query: { period: next } });
              }}
            >
              {PERIODS.map((p) => (
                <ToggleGroupItem key={p} value={p} className="px-4">
                  {t(`period${p}`)}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
        }
      />

      <KpiSection data={data} />
      <RiskSection data={data} />

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <TrendChart data={data} />
        </div>
        <div className="flex flex-col gap-4 lg:col-span-4">
          <QuotaCard usage={data.usage} plan={plan} />
          <LockedSection requires="pro">
            <RoiCard data={data} plan={plan} />
          </LockedSection>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SegmentDistribution data={data} />
        </div>
        <div className="lg:col-span-5">
          <LockedSection requires="pro" className="h-full">
            <NextBestActions data={data} />
          </LockedSection>
        </div>
      </div>

      <CampaignsTable data={data} />
    </div>
  );
}
