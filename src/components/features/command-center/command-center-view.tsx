"use client";

import { useTranslations } from "next-intl";
import { commandCenterRepository } from "@/data/command-center";
import { useWorkspace } from "@/store/workspace";
import { BrandActions } from "./brand-actions";
import { DataSourceCard } from "./data-source-card";
import { KpiGrid } from "./kpi-grid";
import { SegmentDistribution } from "./segment-distribution";
import { SegmentMatrix } from "./segment-matrix";

export function CommandCenterView() {
  const t = useTranslations("CommandCenter");
  const { business } = useWorkspace();
  const data = commandCenterRepository.get(business.id);

  return (
    <div className="@container/main flex flex-col gap-3">
      <div className="mb-2 flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">{t("title")}</h1>
          <p className="text-xs text-subtle">{t("workspace", { brand: business.name })}</p>
        </div>
        <BrandActions />
      </div>

      <DataSourceCard />
      <KpiGrid data={data} />

      <div className="mt-3 grid gap-3 @5xl/main:grid-cols-[minmax(0,1fr)_19rem]">
        <SegmentMatrix segments={data.segments} />
        <SegmentDistribution segments={data.segments} total={data.totalCustomers} />
      </div>
    </div>
  );
}
