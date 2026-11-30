"use client";

import { useTranslations } from "next-intl";
import {
  IconAlertCircle,
  IconCash,
  IconChartBar,
  IconCircleCheck,
  IconPercentage,
  IconSend,
  IconTrendingDown,
  IconTrophy,
  IconWallet,
} from "@tabler/icons-react";
import { Pagination, usePagination } from "@/components/shared/data-parts";
import { PageTitle } from "@/components/shared/page-parts";
import { Button } from "@/components/ui/button";
import { goalLabel, type CampaignGoal } from "@/data/campaigns";
import { reportCampaigns, SAMPLE_DELTA, summarize, type ReportCampaign } from "@/data/report";
import { Link } from "@/i18n/navigation";
import { REPORT_STATUSES } from "@/lib/campaign-machine";
import { formatNumber } from "@/lib/format";
import { RFM_SEGMENTS } from "@/lib/rfm-segments";
import { cn } from "@/lib/utils";
import { useCampaignStore } from "@/store/campaigns";
import { useHydrated } from "@/store/use-hydrated";
import { groupBySegment, useCampaignFilters } from "./campaign-filters";
import { GroupedTable, ProfileCell } from "./grouped-table";
import { Delta, Metric, percent, PeriodBar, rupiah, usePeriod } from "./report-parts";
import { StatusPill } from "./status-pill";

/** Strategi yang kartu utamanya success rate (sesuai desain); lainnya penjualan. */
const RATE_GOALS: CampaignGoal[] = ["upSelling", "engagement"];

export function CampaignReportView() {
  const t = useTranslations("Report");
  const tc = useTranslations("Campaigns");
  const ready = useHydrated(useCampaignStore);
  const campaigns = useCampaignStore((s) => s.campaigns);
  const period = usePeriod();
  const rows = reportCampaigns(campaigns, period.days);
  const summary = summarize(rows);
  const { filtered, controls } = useCampaignFilters(rows, REPORT_STATUSES);
  const page = usePagination(groupBySegment(filtered));
  const healthy = summary.sales > summary.cost;

  if (!ready) return null;

  return (
    <div className="flex flex-col gap-6">
      <PageTitle title={t("title")} />

      <section className="space-y-3">
        <PeriodBar title={t("summary")} period={period} />
        <dl className="grid gap-3 md:grid-cols-2">
          <Metric icon={IconSend} label={t("totalCampaign")} value={String(summary.count)} delta={SAMPLE_DELTA.campaigns} />
          <Metric icon={IconPercentage} label={t("successRate")} value={percent(summary.successRate)} delta={SAMPLE_DELTA.successRate} />
          <Metric icon={IconCash} label={t("sales")} value={rupiah(summary.sales)} delta={SAMPLE_DELTA.sales} />
          <Metric icon={IconWallet} label={t("totalCost")} value={rupiah(summary.cost)} delta={SAMPLE_DELTA.cost} />
        </dl>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">{t("performance")}</h2>
        <div className="grid gap-3 lg:grid-cols-2">
          <Ranking title={t("top")} icon={IconTrophy} rows={summary.top} max={summary.top[0]?.result.revenue ?? 0} tone="good" />
          <Ranking title={t("least")} icon={IconTrendingDown} rows={summary.least} max={summary.top[0]?.result.revenue ?? 0} tone="bad" />
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">{t("strategy")}</h2>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          <div className="rounded-xl border bg-background p-4">
            <p className="flex items-center gap-2 text-sm font-medium">
              <IconChartBar className="size-4.5" aria-hidden />
              {t("overall")}
            </p>
            <p className="text-2xs text-muted-foreground">{t("overallHint")}</p>
            <dl className="mt-3 grid grid-cols-2 gap-3">
              <Pair label={t("campaignSales")} value={rupiah(summary.sales)} delta={SAMPLE_DELTA.sales} />
              <Pair label={t("campaignCost")} value={rupiah(summary.cost)} delta={SAMPLE_DELTA.cost} />
            </dl>
            <p
              className={cn(
                "mt-3 flex items-center gap-2 rounded-lg px-3 py-2 text-xs",
                healthy ? "bg-[#f0fdf4] text-[#15803d]" : "bg-[#fef2f2] text-[#b91c1c]",
              )}
            >
              {healthy ? <IconCircleCheck className="size-4" aria-hidden /> : <IconAlertCircle className="size-4" aria-hidden />}
              {t(healthy ? "healthy" : "unhealthy")}
            </p>
          </div>
          {summary.byGoal.map((g) => (
            <div key={g.goal} className="rounded-xl border bg-background p-4">
              <p className="flex items-center gap-2 text-xs">
                <IconSend className="size-4" aria-hidden />
                {g.label}
              </p>
              {g.count === 0 ? (
                <p className="mt-4 text-xs text-muted-foreground">{t("noGoalData")}</p>
              ) : (
                <dl className="mt-3 space-y-3 divide-y">
                  <Pair
                    large
                    label={RATE_GOALS.includes(g.goal) ? t("successRate") : t("campaignSales")}
                    value={RATE_GOALS.includes(g.goal) ? percent(g.successRate) : rupiah(g.sales)}
                  />
                  <Pair large className="pt-3" label={t("campaignCost")} value={rupiah(g.cost)} />
                </dl>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold">{t("dataCampaign")}</h2>
          {controls}
        </div>
        <GroupedTable
          groups={page.rows}
          columns={[
            {
              label: tc("profiles"),
              cell: (c) => <ProfileCell campaign={c} />,
            },
            { label: t("result"), cell: (c) => <ResultCell campaign={c as ReportCampaign} /> },
            {
              label: t("cost"),
              cell: (c) => <span className="whitespace-nowrap tabular-nums">{rupiah((c as ReportCampaign).result.cost)}</span>,
            },
            { label: tc("status"), cell: (c) => <StatusPill status={c.status} /> },
            {
              label: tc("action"),
              cell: (c) => (
                <Button asChild variant="outline" size="sm" className="text-xs">
                  <Link href={`/campaigns/report/${c.id}`}>
                    {tc("detail")}
                    <span className="sr-only"> {c.profile}</span>
                  </Link>
                </Button>
              ),
            },
          ]}
        />
        <Pagination {...page.controls} />
      </section>
    </div>
  );
}

function Pair({
  label,
  value,
  delta,
  large,
  className,
}: {
  label: string;
  value: string;
  delta?: number;
  large?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col", className)}>
      <dt className="order-2 text-2xs text-muted-foreground">{label}</dt>
      <dd className={cn("order-1 font-bold tabular-nums", large ? "text-xl" : "text-sm")}>{value}</dd>
      {delta !== undefined && (
        <dd className="order-3">
          <Delta value={delta} />
        </dd>
      )}
    </div>
  );
}

/** Di tabel: strategi Engagement diukur dari pesan dibaca, lainnya dari penjualan. */
function ResultCell({ campaign }: { campaign: ReportCampaign }) {
  const t = useTranslations("Report");
  const stats = campaign.stats;
  if (campaign.goal === "engagement" && stats) {
    return (
      <div>
        <p className="tabular-nums">{percent(stats.total ? (stats.read / stats.total) * 100 : 0)}</p>
        <p className="text-2xs text-muted-foreground">{t("readCount", { count: stats.read })}</p>
      </div>
    );
  }
  return (
    <div className="whitespace-nowrap">
      <p className="tabular-nums">{rupiah(campaign.result.revenue)}</p>
      <p className="text-2xs text-muted-foreground">{t("transactionCount", { count: formatNumber(campaign.result.transactions, "en") })}</p>
    </div>
  );
}

function Ranking({
  title,
  icon: Icon,
  rows,
  max,
  tone,
}: {
  title: string;
  icon: typeof IconTrophy;
  rows: ReportCampaign[];
  /** Penjualan tertinggi dari semua campaign, supaya kedua daftar memakai skala yang sama. */
  max: number;
  tone: "good" | "bad";
}) {
  const t = useTranslations("Report");
  return (
    <div className="rounded-xl border bg-background p-4">
      <h3 className="flex items-center gap-2 text-xs font-semibold">
        <Icon className="size-4" aria-hidden />
        {title}
      </h3>
      {rows.length === 0 && <p className="py-6 text-xs text-muted-foreground">{t("noRanking")}</p>}
      <ol className="divide-y">
        {rows.map((c, i) => (
          <li key={c.id} className="py-3">
            <div className="flex items-center gap-3">
              <span
                aria-hidden
                className={cn(
                  "flex size-6 shrink-0 items-center justify-center rounded-full text-2xs",
                  tone === "good" ? "bg-[#f0fdf4] text-[#15803d]" : "bg-[#fef2f2] text-[#b91c1c]",
                )}
              >
                {i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <Link href={`/campaigns/report/${c.id}`} className="block truncate text-xs font-medium hover:underline">
                  {c.profile}
                </Link>
                <p className="truncate text-2xs text-muted-foreground">
                  {RFM_SEGMENTS.find((s) => s.id === c.segment)?.name} · {goalLabel(c.goal)}
                </p>
              </div>
              <p className="text-sm font-bold whitespace-nowrap tabular-nums">{rupiah(c.result.revenue)}</p>
            </div>
            <div aria-hidden className="mt-2 h-1 rounded-full bg-muted">
              <div
                className={cn("h-full rounded-full", tone === "good" ? "bg-[#16a34a]" : "bg-[#dc2626]")}
                style={{ width: `${max > 0 ? (c.result.revenue / max) * 100 : 0}%` }}
              />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
