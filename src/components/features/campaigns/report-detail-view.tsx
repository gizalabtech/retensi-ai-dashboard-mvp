"use client";

import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  IconArrowLeft,
  IconCash,
  IconMessageCircle,
  IconRepeat,
  IconSearch,
  IconSend,
  IconShoppingCart,
  IconWallet,
  IconCoin,
} from "@tabler/icons-react";
import { Pill, SegmentBadge, type Tone } from "@/components/shared/badges";
import { FilterSelect, Pagination, TABLE_WRAP, TD, TH, usePagination } from "@/components/shared/data-parts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { goalLabel } from "@/data/campaigns";
import { reportCampaigns, SAMPLE_DELTA, sampleRecipients, type DeliveryStatus, type ReportCampaign } from "@/data/report";
import { Link } from "@/i18n/navigation";
import { formatNumber } from "@/lib/format";
import { useCampaignStore } from "@/store/campaigns";
import { useHydrated } from "@/store/use-hydrated";
import { MessageFunnel } from "./message-funnel";
import { Metric, percent, PeriodBar, rupiah, usePeriod } from "./report-parts";
import { StatusPill } from "./status-pill";

const STATUS_TONE: Record<DeliveryStatus, Tone> = {
  read: "success",
  delivered: "success",
  sent: "teal",
  failed: "danger",
};

export function ReportDetailView() {
  const t = useTranslations("Report");
  const { id } = useParams<{ id: string }>();
  const ready = useHydrated(useCampaignStore);
  const campaigns = useCampaignStore((s) => s.campaigns);
  const period = usePeriod();
  const campaign = reportCampaigns(campaigns, period.days).find((c) => c.id === id);

  if (!ready) return null;
  if (!campaign) {
    return (
      <div className="flex flex-col items-start gap-3 rounded-2xl border bg-background p-6">
        <p className="text-sm">{t("noReport")}</p>
        <Button asChild variant="outline" size="sm" className="text-xs">
          <Link href="/campaigns/report">{t("back")}</Link>
        </Button>
      </div>
    );
  }
  const { result } = campaign;

  return (
    <article className="flex flex-col gap-5 rounded-2xl border bg-background p-4 md:p-6">
      <Link href="/campaigns/report" className="flex items-center gap-2 self-start text-2xs text-muted-foreground hover:text-foreground">
        <IconArrowLeft className="size-4" aria-hidden />
        {t("back")}
      </Link>
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <IconMessageCircle className="size-5 text-brand" aria-hidden />
          <h1 className="text-xl font-semibold">{campaign.profile}</h1>
          <StatusPill status={campaign.status} />
        </div>
        <p className="text-xs text-muted-foreground">{campaign.objective}</p>
        <dl className="flex flex-wrap gap-x-10 gap-y-2 text-xs">
          <div>
            <dt className="text-2xs text-muted-foreground">{t("segment")}</dt>
            <dd className="mt-1">
              <SegmentBadge id={campaign.segment} />
            </dd>
          </div>
          <div>
            <dt className="text-2xs text-muted-foreground">{t("goal")}</dt>
            <dd className="mt-1 flex items-center gap-1.5">
              <IconSend className="size-4" aria-hidden />
              {goalLabel(campaign.goal)}
            </dd>
          </div>
        </dl>
      </div>

      <section className="space-y-3">
        <PeriodBar title={t("overview")} period={period} />
        <dl className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          <Metric icon={IconShoppingCart} label={t("totalTransaction")} hint={t("hints.transactions")} value={formatNumber(result.transactions, "en")} delta={SAMPLE_DELTA.transactions} />
          <Metric icon={IconCoin} label={t("revenue")} hint={t("hints.revenue")} value={rupiah(result.revenue)} delta={SAMPLE_DELTA.sales} />
          <Metric icon={IconCash} label={t("netRevenue")} hint={t("hints.netRevenue")} value={rupiah(result.revenue - result.cost)} />
          <Metric icon={IconWallet} label={t("campaignCost")} hint={t("hints.cost")} value={rupiah(result.cost)} delta={SAMPLE_DELTA.cost} />
          <Metric icon={IconRepeat} label={t("retentionCost")} hint={t("hints.retentionCost")} value={percent(result.retentionCost)} />
          <Metric icon={IconRepeat} label={t("retentionRate")} hint={t("hints.retentionRate")} value={percent(result.retentionRate)} />
        </dl>
      </section>

      <MessageFunnel title={t("funnel")} stats={campaign.stats} total={campaign.customers} />
      <Recipients campaign={campaign} />
    </article>
  );
}

function Recipients({ campaign }: { campaign: ReportCampaign }) {
  const t = useTranslations("Report");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const all = useMemo(() => sampleRecipients(campaign), [campaign]);
  const needle = query.trim().toLowerCase();
  const filtered = all.filter(
    (r) =>
      (status === "all" || r.status === status) &&
      (!needle || r.name.toLowerCase().includes(needle) || r.phone.includes(needle)),
  );
  const page = usePagination(filtered);

  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">{t("customersList")}</h2>
        <div className="flex flex-wrap gap-2">
          <div className="relative">
            <IconSearch className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <Input
              type="search"
              aria-label={t("search")}
              placeholder={t("search")}
              value={query}
              className="h-9 w-64 pl-8 text-xs md:text-xs"
              onChange={(e) => {
                setQuery(e.target.value);
                page.controls.setPage(1);
              }}
            />
          </div>
          <FilterSelect
            label={t("status")}
            value={status}
            options={(Object.keys(STATUS_TONE) as DeliveryStatus[]).map((s) => ({ value: s, label: t(`delivery.${s}`) }))}
            onChange={(v) => {
              setStatus(v);
              page.controls.setPage(1);
            }}
          />
        </div>
      </div>
      <div className={TABLE_WRAP}>
        <Table>
          <TableHeader className="bg-muted">
            <TableRow>
              {(["customer", "whatsapp", "lastTransaction", "scheduleDate", "status"] as const).map((key) => (
                <TableHead key={key} className={TH}>
                  {t(key)}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {page.rows.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="py-8 text-center text-xs text-muted-foreground">
                  {t("noRecipients")}
                </TableCell>
              </TableRow>
            )}
            {page.rows.map((r) => (
              <TableRow key={r.id}>
                <TableCell className={TD}>{r.name}</TableCell>
                <TableCell className={TD}>{r.phone}</TableCell>
                <TableCell className={TD}>{r.lastTransaction}</TableCell>
                <TableCell className={TD}>{r.scheduled}</TableCell>
                <TableCell className={TD}>
                  <Pill tone={STATUS_TONE[r.status]}>{t(`delivery.${r.status}`)}</Pill>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <Pagination {...page.controls} />
    </section>
  );
}
