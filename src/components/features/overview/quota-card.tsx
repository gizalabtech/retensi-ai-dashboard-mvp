"use client";

import { useLocale, useTranslations } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { PLAN_LIMITS, type Usage } from "@/data/overview";
import type { Plan } from "@/data/types";
import { formatNumber } from "@/lib/format";

function QuotaRow({
  label,
  used,
  limit,
}: {
  label: string;
  used: number;
  limit: number | null;
}) {
  const t = useTranslations("Overview");
  const locale = useLocale() as "id" | "en";
  const usedText = formatNumber(used, locale);
  const pct = limit ? Math.min((used / limit) * 100, 100) : 0;

  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-3">
        <p className="font-medium">{label}</p>
        <p className="text-sm text-muted-foreground tabular-nums">
          {limit
            ? t("quotaOf", { used: usedText, limit: formatNumber(limit, locale) })
            : t("quotaUnlimited", { used: usedText })}
        </p>
      </div>
      {limit ? (
        <Progress value={pct} aria-label={label} />
      ) : null}
      {limit && pct >= 90 && (
        <p className="text-sm font-medium text-bad">{t("quotaNear")}</p>
      )}
    </div>
  );
}

export function QuotaCard({ usage, plan }: { usage: Usage; plan: Plan }) {
  const t = useTranslations("Overview");
  const limits = PLAN_LIMITS[plan];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">{t("quotaTitle")}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <QuotaRow label={t("quotaContacts")} used={usage.contacts} limit={limits.contacts} />
        <QuotaRow label={t("quotaAi")} used={usage.aiMessages} limit={limits.aiMessages} />
      </CardContent>
    </Card>
  );
}
