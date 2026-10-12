"use client";

import { useLocale, useTranslations } from "next-intl";
import { IconCheck, IconInfoCircle, IconTarget } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import type { SegmentResults } from "@/data/journey-results";
import { getStrategyStatuses, type StrategyState } from "@/data/journey-strategy-status";
import { FOR_YOU_DONE } from "@/data/for-you";
import type { SegmentJourney } from "@/data/journeys";
import type { SegmentStatV2 } from "@/data/overview-v2";
import { Link } from "@/i18n/navigation";
import { can } from "@/lib/access";
import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useWorkspace } from "@/store/workspace";

/** Goal segmen: judul + dua kalimat pendek, tanpa kartu. */
export function GoalIntro({ goal }: { goal: SegmentJourney["goal"] }) {
  const t = useTranslations("Journeys");
  const t2 = useTranslations("Journeys2");
  return (
    <div className="flex flex-col gap-1.5 px-1">
      <div className="flex items-center gap-2">
        <IconTarget className="size-5 shrink-0" aria-hidden />
        <h3 className="font-semibold">{t2("goalHeading", { goal: t(`goal.${goal}`) })}</h3>
      </div>
      <p className="text-xs text-muted-foreground">{t2(`goalDesc.${goal}`)}</p>
    </div>
  );
}

/** Kotak status: bukan input, hanya penanda. Kosong = belum dimulai. */
function StateBox({ state }: { state: StrategyState }) {
  return (
    <span
      aria-hidden
      className={cn(
        "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md",
        state === "notStarted" && "border-2 border-muted-foreground/40 bg-card",
        state === "running" && "bg-brand text-brand-foreground",
        state === "completed" && "bg-brand/12 text-brand",
      )}
    >
      {state !== "notStarted" && <IconCheck className="size-3.5" />}
    </span>
  );
}

function StateTag({ state }: { state: Exclude<StrategyState, "notStarted"> }) {
  const t = useTranslations("Journeys2");
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-2xs",
        state === "running" ? "bg-green-600/10 text-green-700 dark:text-green-400" : "bg-muted text-muted-foreground",
      )}
    >
      {state === "running" && <span aria-hidden className="size-1.5 rounded-full bg-green-600" />}
      {state === "running" ? t("statusRunning") : t("statusCompleted")}
    </span>
  );
}

/**
 * Kartu "Strategy campaign": tiap strategi punya statusnya sendiri. Belum dimulai = tombol Create
 * campaign; Running = tanpa tombol; Completed = link "Run again". Tombol membuka wizard campaign dengan
 * segmen, goal, dan strategi terisi. Terkunci bila role tidak boleh membuat campaign atau BSP belum terhubung.
 */
export function StrategyActions({
  stat,
  journey,
  results,
}: {
  stat: SegmentStatV2;
  journey: SegmentJourney;
  results: SegmentResults;
}) {
  const t = useTranslations("Journeys");
  const t2 = useTranslations("Journeys2");
  const locale = useLocale() as "id" | "en";
  const { business, role, plan } = useWorkspace();

  const statuses = getStrategyStatuses(stat, results, journey.tactics.length);
  const started = statuses.filter((s) => s.state !== "notStarted").length;

  const canCreate = can(role, plan, "campaign.write");
  const bspConnected = (FOR_YOU_DONE[business.id] ?? []).includes("connectBsp");
  const lockedReason = !canCreate ? "role" : !bspConnected ? "bsp" : null;
  const locked = lockedReason !== null;
  const canManageIntegrations = can(role, plan, "integrations.manage");

  const wizardHref = (index: number) =>
    ({
      pathname: "/campaigns",
      query: { new: "1", segment: stat.id, goal: journey.goal, strategy: String(index) },
    }) as const;

  return (
    <section aria-labelledby="strategy-title" className="flex flex-col gap-3 rounded-xl border bg-card p-4">
      <div className="flex items-center gap-2">
        <IconTarget className="size-5 shrink-0" aria-hidden />
        <h3 id="strategy-title" className="flex-1 font-semibold">
          {t("strategyTitle")}
        </h3>
        <span className="rounded-full bg-muted px-2 py-0.5 text-2xs tabular-nums">
          {t2("strategyProgress", { started, total: statuses.length })}
        </span>
      </div>
      <p className="text-xs text-muted-foreground">{t2("strategyIntro")}</p>

      {locked && (
        <div
          role="note"
          className="flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2.5 text-xs text-amber-950 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-100"
        >
          <IconInfoCircle className="size-4 shrink-0" aria-hidden />
          <span className="flex-1">
            {lockedReason === "role"
              ? t2("lockedRole")
              : canManageIntegrations
                ? t2("lockedBsp")
                : t2("lockedBspOperator")}
          </span>
          {lockedReason === "bsp" && canManageIntegrations && (
            <Link href="/settings/integrations" className="font-medium text-brand underline-offset-2 hover:underline">
              {t2("goIntegrations")}
            </Link>
          )}
        </div>
      )}

      <ul className="flex flex-col divide-y">
        {journey.tactics.map((tactic, i) => {
          const status = statuses[i];
          return (
            <li key={tactic.title} className="flex gap-2.5 py-3 first:pt-1 last:pb-1">
              <StateBox state={status.state} />
              <div className="min-w-0 flex-1 space-y-0.5">
                <p className="text-xs font-medium">{tactic.title}</p>
                <p className="text-2xs text-muted-foreground">{tactic.detail}</p>
                {status.state === "completed" && (
                  <p className="text-2xs text-muted-foreground">{t2("completedLine", { count: status.campaigns })}</p>
                )}
                {status.state === "running" && (
                  <p className="text-2xs text-green-700 dark:text-green-400">
                    {t2("runningLine", { count: status.campaigns, sent: formatNumber(status.sent, locale) })}
                  </p>
                )}
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1.5">
                {status.state !== "notStarted" && <StateTag state={status.state} />}
                {status.state === "notStarted" &&
                  (locked ? (
                    <Button
                      type="button"
                      variant="outline"
                      size="xs"
                      disabled
                      aria-label={t2("createCampaignFor", { strategy: tactic.title })}
                      className="h-7 text-xs"
                    >
                      {t2("createCampaign")}
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      size="xs"
                      asChild
                      className="h-7 text-xs"
                    >
                      <Link href={wizardHref(i)} aria-label={t2("createCampaignFor", { strategy: tactic.title })}>
                        {t2("createCampaign")}
                      </Link>
                    </Button>
                  ))}
                {status.state === "completed" &&
                  (locked ? (
                    <span aria-disabled className="text-2xs text-muted-foreground/60">
                      {t2("runAgain")}
                    </span>
                  ) : (
                    <Link
                      href={wizardHref(i)}
                      aria-label={t2("runAgainFor", { strategy: tactic.title })}
                      className="rounded-sm text-2xs font-medium text-brand outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {t2("runAgain")}
                    </Link>
                  ))}
              </div>
            </li>
          );
        })}
      </ul>
      <p className="flex gap-1.5 border-t pt-3 text-2xs text-muted-foreground">
        <IconInfoCircle className="mt-px size-3.5 shrink-0" aria-hidden />
        <span>{t("strategyNote", { count: formatNumber(stat.customers, locale) })}</span>
      </p>
    </section>
  );
}
