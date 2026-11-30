"use client";

import { useTranslations } from "next-intl";
import { Pill, type Tone } from "@/components/shared/badges";
import type { CampaignStatus } from "@/lib/campaign-machine";

const TONE: Record<CampaignStatus, Tone> = {
  draft: "neutral",
  metaReview: "warning",
  rejected: "danger",
  scheduled: "teal",
  active: "info",
  paused: "warning",
  completed: "success",
  archived: "warning",
};

export function StatusPill({ status }: { status: CampaignStatus }) {
  const t = useTranslations("CampaignStatus");
  return <Pill tone={TONE[status]}>{t(status)}</Pill>;
}
