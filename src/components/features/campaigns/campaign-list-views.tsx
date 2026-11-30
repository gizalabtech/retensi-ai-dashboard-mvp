"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  IconArchive,
  IconCalendarEvent,
  IconCircleCheck,
  IconDotsVertical,
  IconMessageCircle,
  IconPlayerPause,
  IconPlayerStop,
  IconSend,
} from "@tabler/icons-react";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Pagination, StatCard, usePagination } from "@/components/shared/data-parts";
import { PageTitle } from "@/components/shared/page-parts";
import { toast } from "@/components/shared/toast";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import type { Campaign } from "@/data/campaigns";
import { Link } from "@/i18n/navigation";
import { can } from "@/lib/access";
import { CAMPAIGN_STATUSES, PLAN_STATUSES } from "@/lib/campaign-machine";
import { formatNumber } from "@/lib/format";
import { useCampaignStore } from "@/store/campaigns";
import { useHydrated } from "@/store/use-hydrated";
import { useWorkspace } from "@/store/workspace";
import { groupBySegment, useCampaignFilters } from "./campaign-filters";
import { GroupedTable, ProfileCell } from "./grouped-table";
import { StatusPill } from "./status-pill";

export function CampaignListView() {
  const t = useTranslations("Campaigns");
  const ready = useHydrated(useCampaignStore);
  const campaigns = useCampaignStore((s) => s.campaigns);
  const { filtered, controls } = useCampaignFilters(campaigns, CAMPAIGN_STATUSES);
  const page = usePagination(groupBySegment(filtered));
  const count = (status: Campaign["status"]) => campaigns.filter((c) => c.status === status).length;

  if (!ready) return null;

  return (
    <div className="flex flex-col gap-4">
      <PageTitle title={t("listTitle")} />
      <dl className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={IconMessageCircle} label={t("totalProfiles")} value={campaigns.length} hint={t("totalHint")} />
        <StatCard icon={IconArchive} label={t("draft")} value={count("draft")} hint={t("draftHint")} />
        <StatCard icon={IconSend} label={t("metaReview")} value={count("metaReview")} hint={t("metaHint")} />
        <StatCard icon={IconCircleCheck} label={t("completed")} value={count("completed")} hint={t("completedHint")} />
      </dl>
      {controls}
      <GroupedTable
        groups={page.rows}
        columns={[
          { label: t("profiles"), cell: (c) => <ProfileCell campaign={c} preview /> },
          { label: t("status"), cell: (c) => <StatusPill status={c.status} /> },
          {
            label: t("action"),
            cell: (c) => (
              <Button asChild variant="outline" size="sm" className="text-xs">
                <Link href={`/campaigns/${c.id}`}>
                  {t("detail")}
                  <span className="sr-only"> {c.profile}</span>
                </Link>
              </Button>
            ),
          },
        ]}
      />
      <Pagination {...page.controls} />
    </div>
  );
}

export function CampaignPlanView() {
  const t = useTranslations("Campaigns");
  const ready = useHydrated(useCampaignStore);
  const all = useCampaignStore((s) => s.campaigns);
  const campaigns = all.filter((c) => PLAN_STATUSES.includes(c.status));
  const { filtered, controls } = useCampaignFilters(campaigns, PLAN_STATUSES);
  const page = usePagination(groupBySegment(filtered));
  const count = (status: Campaign["status"]) => campaigns.filter((c) => c.status === status).length;

  if (!ready) return null;

  return (
    <div className="flex flex-col gap-4">
      <PageTitle title={t("planTitle")} />
      <dl className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={IconMessageCircle} label={t("totalProfiles")} value={campaigns.length} hint={t("totalHint")} />
        <StatCard icon={IconCalendarEvent} label={t("scheduled")} value={count("scheduled")} hint={t("scheduledHint")} />
        <StatCard icon={IconCircleCheck} label={t("active")} value={count("active")} hint={t("activeHint")} />
        <StatCard icon={IconPlayerPause} label={t("paused")} value={count("paused")} hint={t("pausedHint")} />
      </dl>
      {controls}
      <GroupedTable
        groups={page.rows}
        columns={[
          { label: t("profiles"), cell: (c) => <ProfileCell campaign={c} /> },
          {
            label: t("costEstimate"),
            cell: (c) => <span className="whitespace-nowrap tabular-nums">Rp {formatNumber(c.estimatedCost, "en")}</span>,
          },
          {
            label: t("schedule"),
            cell: (c) => <span className="whitespace-nowrap">{t("afterDays", { days: c.sendAfterDays })}</span>,
          },
          { label: t("status"), cell: (c) => <StatusPill status={c.status} /> },
          { label: t("action"), cell: (c) => <PlanMenu campaign={c} /> },
        ]}
      />
      <Pagination {...page.controls} />
    </div>
  );
}

function PlanMenu({ campaign }: { campaign: Campaign }) {
  const t = useTranslations("Campaigns");
  const td = useTranslations("CampaignDetail");
  const { role, plan } = useWorkspace();
  const apply = useCampaignStore((s) => s.apply);
  const [stopping, setStopping] = useState(false);
  const write = can(role, plan, "campaign.write");
  const { status, id } = campaign;

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon-sm" aria-label={t("actionsFor", { name: campaign.profile })}>
            <IconDotsVertical />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-36">
          <DropdownMenuItem asChild className="text-xs">
            <Link href={`/campaigns/plan/${id}`}>{t("detail")}</Link>
          </DropdownMenuItem>
          {write && status === "active" && (
            <DropdownMenuItem className="text-xs" onSelect={() => { apply(id, "pause"); toast(td("toast.paused")); }}>
              {td("pause")}
            </DropdownMenuItem>
          )}
          {write && status === "paused" && (
            <DropdownMenuItem className="text-xs text-[#15803d]" onSelect={() => { apply(id, "resume"); toast(td("toast.resumed")); }}>
              {td("continue")}
            </DropdownMenuItem>
          )}
          {write && (status === "active" || status === "paused") && (
            <DropdownMenuItem className="text-xs text-destructive" onSelect={() => setStopping(true)}>
              {td("stop")}
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
      <ConfirmDialog
        open={stopping}
        onOpenChange={setStopping}
        icon={IconPlayerStop}
        destructive
        title={td("dialog.stop.title")}
        description={td("dialog.stop.body")}
        confirmLabel={td("dialog.stop.confirm")}
        onConfirm={() => {
          apply(id, "stop");
          toast(td("toast.stopped"));
        }}
      />
    </>
  );
}
