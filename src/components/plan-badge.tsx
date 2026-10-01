"use client";

import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import type { Plan } from "@/data/types";

const VARIANT = {
  starter: "outline",
  pro: "secondary",
  enterprise: "default",
} as const;

export function PlanBadge({ plan, className }: { plan: Plan; className?: string }) {
  const t = useTranslations("Plans");
  return (
    <Badge variant={VARIANT[plan]} className={className}>
      {t(plan)}
    </Badge>
  );
}
