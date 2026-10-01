"use client";

import { useLocale, useTranslations } from "next-intl";
import {
  IconAlertTriangle,
  IconTrendingDown,
  IconTrendingUp,
  type Icon,
} from "@tabler/icons-react";
import { Card, CardContent } from "@/components/ui/card";
import type { OverviewData } from "@/data/overview";
import { formatCompactIDR, formatIDR } from "@/lib/format";

function RiskCard({
  icon: Icon,
  label,
  hint,
  amount,
  full,
}: {
  icon: Icon;
  label: string;
  hint: string;
  amount: string;
  full: string;
}) {
  return (
    <Card>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-lg bg-muted">
            <Icon className="size-5" aria-hidden />
          </span>
          <p className="font-medium">{label}</p>
        </div>
        <div>
          <p className="text-3xl font-semibold tracking-tight">{amount}</p>
          <p className="text-sm text-muted-foreground">{full}</p>
        </div>
        <p className="text-sm text-muted-foreground">{hint}</p>
      </CardContent>
    </Card>
  );
}

export function RiskSection({ data }: { data: OverviewData }) {
  const t = useTranslations("Overview");
  const locale = useLocale() as "id" | "en";

  return (
    <section aria-labelledby="risk-title" className="space-y-3">
      <h2 id="risk-title" className="text-xl font-semibold">
        {t("riskTitle")}
      </h2>
      <div className="grid gap-4 md:grid-cols-3">
        <RiskCard
          icon={IconAlertTriangle}
          label={t("potentialChurn")}
          hint={t("potentialChurnHint")}
          amount={formatCompactIDR(data.potentialChurn, locale)}
          full={formatIDR(data.potentialChurn, locale)}
        />
        <RiskCard
          icon={IconTrendingDown}
          label={t("churnSales")}
          hint={t("churnSalesHint")}
          amount={formatCompactIDR(data.churnSales, locale)}
          full={formatIDR(data.churnSales, locale)}
        />
        <RiskCard
          icon={IconTrendingUp}
          label={t("potentialSales")}
          hint={t("potentialSalesHint")}
          amount={formatCompactIDR(data.potentialSales, locale)}
          full={formatIDR(data.potentialSales, locale)}
        />
      </div>
    </section>
  );
}
