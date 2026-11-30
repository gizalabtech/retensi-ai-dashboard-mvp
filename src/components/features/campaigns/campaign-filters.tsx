"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { FilterSelect } from "@/components/shared/data-parts";
import { CAMPAIGN_GOALS, type Campaign } from "@/data/campaigns";
import type { CampaignStatus } from "@/lib/campaign-machine";
import { RFM_SEGMENTS } from "@/lib/rfm-segments";

export function useCampaignFilters(campaigns: Campaign[], statuses: readonly CampaignStatus[]) {
  const t = useTranslations("Campaigns");
  const ts = useTranslations("CampaignStatus");
  const [status, setStatus] = useState("all");
  const [goal, setGoal] = useState("all");
  const [segment, setSegment] = useState("all");

  const filtered = campaigns.filter(
    (c) =>
      (status === "all" || c.status === status) &&
      (goal === "all" || c.goal === goal) &&
      (segment === "all" || c.segment === segment),
  );

  const controls = (
    <div className="flex flex-wrap gap-2">
      <FilterSelect label={t("status")} value={status} onChange={setStatus} options={statuses.map((s) => ({ value: s, label: ts(s) }))} />
      <FilterSelect label={t("goals")} value={goal} onChange={setGoal} options={CAMPAIGN_GOALS} />
      <FilterSelect
        label={t("segmentation")}
        value={segment}
        onChange={setSegment}
        options={RFM_SEGMENTS.map((s) => ({ value: s.id, label: s.name }))}
      />
    </div>
  );

  return { filtered, controls };
}

/** Kelompok per segmen (urut P1–P9), lalu per nama campaign, untuk tabel dengan sel gabungan. */
export function groupBySegment(campaigns: Campaign[]) {
  return RFM_SEGMENTS.flatMap(({ id }) => {
    const rows = campaigns.filter((c) => c.segment === id);
    if (rows.length === 0) return [];
    const objectives = [...new Set(rows.map((c) => c.objective))].map((objective) => ({
      objective,
      rows: rows.filter((c) => c.objective === objective),
    }));
    return [{ segment: id, rows, objectives }];
  });
}
