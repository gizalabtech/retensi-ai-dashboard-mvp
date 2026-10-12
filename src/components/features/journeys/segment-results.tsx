"use client";

import { useLocale, useTranslations } from "next-intl";
import { IconChartBar, IconChevronRight, IconHistory, IconSparkles, IconTarget, IconUser } from "@tabler/icons-react";
import { LockedSection } from "@/components/locked-section";
import type { SegmentJourney } from "@/data/journeys";
import type { PersonaResult, SegmentResults } from "@/data/journey-results";
import { Link } from "@/i18n/navigation";
import { formatIDR, formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";

const CARD = "rounded-xl border bg-card p-4";
const AVATAR_BG = ["bg-brand/12", "bg-brand-light/12"];

function Pill({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-2xs", className)}>
      {children}
    </span>
  );
}

/** Bar tipis; `max` = nilai yang dianggap penuh supaya perbedaan antar persona terlihat. */
function Bar({ value, max }: { value: number; max: number }) {
  return (
    <div className="h-1 w-full overflow-hidden rounded-full bg-muted" aria-hidden>
      <div className="h-full rounded-full bg-brand" style={{ width: `${Math.min(100, (value / max) * 100)}%` }} />
    </div>
  );
}

function Metric({ label, value, display, max }: { label: string; value: number; display: string; max: number }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-1">
      <div className="flex items-center">
        <span className="flex-1 truncate text-2xs text-muted-foreground">{label}</span>
        <span className="text-2xs font-medium tabular-nums">{display}</span>
      </div>
      <Bar value={value} max={max} />
    </div>
  );
}

function PersonaResultRow({ result, journey, index }: { result: PersonaResult; journey: SegmentJourney; index: number }) {
  const t = useTranslations("Journeys");
  const locale = useLocale() as "id" | "en";
  const persona = journey.personas[result.personaIndex];

  return (
    <li className={cn("flex flex-col gap-2.5 rounded-[10px] border p-3", result.best && "border-brand")}>
      <div className="flex items-center gap-2.5">
        <span
          aria-hidden
          className={cn("flex size-8 shrink-0 items-center justify-center rounded-full", AVATAR_BG[index])}
        >
          <IconUser className="size-4" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <p className="truncate text-xs font-medium">{persona.name}</p>
            {result.best && <Pill className="bg-brand/12 text-brand">{t("best")}</Pill>}
          </div>
          <p className="text-2xs text-muted-foreground tabular-nums">
            {t("campaignsCount", { count: result.campaigns })} · {t("sentCount", { count: formatNumber(result.sent, locale) })}
          </p>
        </div>
        <div className="flex flex-col items-end">
          <p className="text-xs font-semibold tabular-nums">{formatIDR(result.retentionSales, locale)}</p>
          <p className="text-2xs text-muted-foreground">{t("retentionSales")}</p>
        </div>
      </div>
      <div className="flex gap-4">
        <Metric label={t("replyRate")} value={result.replyRate} display={`${result.replyRate}%`} max={40} />
        <Metric label={t("conversion")} value={result.conversion} display={`${result.conversion}%`} max={20} />
      </div>
    </li>
  );
}

export function PersonaPerformance({ results, journey }: { results: SegmentResults; journey: SegmentJourney }) {
  const t = useTranslations("Journeys");
  const [a, b] = results.personas;
  const name = (r: PersonaResult) => journey.personas[r.personaIndex].name.replace(/^The /, "");
  const moreReplies = a.replyRate >= b.replyRate ? a : b;
  const betterConverts = a.conversion >= b.conversion ? a : b;

  return (
    <section aria-labelledby="persona-perf-title" className={cn(CARD, "flex h-full min-w-0 flex-col gap-3.5")}>
      <div className="flex items-center gap-2">
        <IconChartBar className="size-5 shrink-0" aria-hidden />
        <h3 id="persona-perf-title" className="flex-1 font-semibold">
          {t("personaPerfTitle")}
        </h3>
        <Pill className="text-muted-foreground">{t("last90")}</Pill>
      </div>
      <ul className="flex flex-col gap-3.5">
        {results.personas.map((r, i) => (
          <PersonaResultRow key={r.personaIndex} result={r} journey={journey} index={i} />
        ))}
      </ul>
      <div className="flex items-center gap-2 rounded-lg bg-muted px-3 py-2.5">
        <IconSparkles className="size-4 shrink-0" aria-hidden />
        <p className="text-2xs">
          {moreReplies === betterConverts
            ? t("insightSame", { name: name(moreReplies) })
            : t("insightSplit", { reply: name(moreReplies), convert: name(betterConverts) })}
        </p>
      </div>
    </section>
  );
}

export function StrategyResults({
  results,
  journey,
  inDrawer = false,
}: {
  results: SegmentResults;
  journey: SegmentJourney;
  /** Di dalam drawer Customer Journey 2: layout dua kolom mengikuti lebar drawer, bukan halaman. */
  inDrawer?: boolean;
}) {
  const t = useTranslations("Journeys");

  return (
    <section
      aria-labelledby="strategy-results-title"
      className={cn(
        CARD,
        "flex flex-col gap-3.5",
        inDrawer ? "@2xl/drawer:w-[340px] @2xl/drawer:shrink-0" : "@5xl/main:w-[340px] @5xl/main:shrink-0",
      )}
    >
      <div className="flex items-center gap-2">
        <IconTarget className="size-5 shrink-0" aria-hidden />
        <h3 id="strategy-results-title" className="flex-1 font-semibold">
          {t("strategyResultsTitle")}
        </h3>
        <Pill className="text-muted-foreground">{t("last90")}</Pill>
      </div>
      <ul className="flex flex-col gap-3.5">
        {results.strategies.map((s) => (
          <li key={s.tacticIndex} className="flex flex-col gap-1.5">
            <div className="flex items-center gap-1.5">
              <p className="flex-1 text-xs font-medium">{journey.tactics[s.tacticIndex].title}</p>
              {s.best && <Pill className="bg-brand/12 text-brand">{t("best")}</Pill>}
            </div>
            <div className="flex items-center gap-1.5 text-2xs">
              <span className="flex-1 text-muted-foreground">{t("campaignsCount", { count: s.campaigns })}</span>
              <span className="font-medium tabular-nums">{t("conversionValue", { value: s.conversion })}</span>
            </div>
            <Bar value={s.conversion} max={20} />
          </li>
        ))}
      </ul>
      <p className="text-2xs text-muted-foreground">{t("conversionNote")}</p>
    </section>
  );
}

/** Hasil campaign 90 hari terakhir: performa persona dan strategi. */
export function ResultsSection({ results, journey }: { results: SegmentResults; journey: SegmentJourney }) {
  return (
    <div className="flex flex-col gap-3 @5xl/main:flex-row">
      <div className="min-w-0 flex-1">
        <LockedSection requires="pro" className="h-full">
          <PersonaPerformance results={results} journey={journey} />
        </LockedSection>
      </div>
      <StrategyResults results={results} journey={journey} />
    </div>
  );
}

function SummaryCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-0.5 rounded-lg border px-3 py-2.5">
      <p className="truncate text-2xs text-muted-foreground">{label}</p>
      <p className="truncate text-xl font-semibold tabular-nums">{value}</p>
    </div>
  );
}

const COL = {
  goal: "w-24 shrink-0",
  persona: "w-[150px] shrink-0",
  sent: "w-[60px] shrink-0 justify-end text-right",
  replied: "w-16 shrink-0 justify-end text-right",
  sales: "w-[116px] shrink-0 justify-end text-right",
};

export function CampaignHistory({ results, journey }: { results: SegmentResults; journey: SegmentJourney }) {
  const t = useTranslations("Journeys");
  const locale = useLocale() as "id" | "en";
  const dateFormat = new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
  const total = results.campaigns.reduce((sum, c) => sum + c.retentionSales, 0);

  return (
    <section aria-labelledby="history-title" className={cn(CARD, "flex flex-col gap-4")}>
      <div className="flex flex-wrap items-center gap-2">
        <IconHistory className="size-5 shrink-0" aria-hidden />
        <h3 id="history-title" className="font-semibold">
          {t("historyTitle")}
        </h3>
        <Pill>{t("campaignsCount", { count: results.campaigns.length })}</Pill>
        <Link
          href="/campaigns"
          className="ml-auto flex items-center gap-0.5 rounded-md text-xs font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          {t("viewAllCampaigns")}
          <IconChevronRight className="size-4" aria-hidden />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-2 @2xl/main:flex">
        <SummaryCell label={t("lastSent")} value={t("daysAgo", { count: results.lastSentDaysAgo })} />
        <SummaryCell label={t("campaigns90")} value={String(results.campaigns.length)} />
        <SummaryCell label={t("retentionSales90")} value={formatIDR(total, locale)} />
        <SummaryCell label={t("avgConversion")} value={`${results.avgConversion}%`} />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="border-b text-2xs font-medium text-muted-foreground">
              <th className="py-2 pr-3 font-medium">{t("colCampaign")}</th>
              <th className={cn("py-2 pr-3 font-medium", COL.goal)}>{t("colGoal")}</th>
              <th className={cn("py-2 pr-3 font-medium", COL.persona)}>{t("colPersona")}</th>
              <th className={cn("py-2 pr-3 text-right font-medium", COL.sent)}>{t("colSent")}</th>
              <th className={cn("py-2 pr-3 text-right font-medium", COL.replied)}>{t("colReplied")}</th>
              <th className={cn("py-2 text-right font-medium", COL.sales)}>{t("retentionSales")}</th>
            </tr>
          </thead>
          <tbody>
            {results.campaigns.map((c) => (
              <tr key={c.name + c.date} className="border-b last:border-b-0">
                <td className="py-3 pr-3 align-middle">
                  <p className="text-xs font-medium">{c.name}</p>
                  <p className="flex items-center gap-1.5 text-2xs text-muted-foreground">
                    {dateFormat.format(new Date(c.date))}
                    {c.running && (
                      <span className="flex items-center gap-1 font-medium text-green-600">
                        <span aria-hidden className="size-1.5 rounded-full bg-green-600" />
                        {t("running")}
                      </span>
                    )}
                  </p>
                </td>
                <td className={cn("py-3 pr-3 align-middle", COL.goal)}>
                  <Pill className="text-muted-foreground">{t(`goal.${c.goal}`)}</Pill>
                </td>
                <td className={cn("py-3 pr-3 align-middle text-sm", COL.persona)}>
                  {journey.personas[c.personaIndex].name.replace(/^The /, "")}
                </td>
                <td className={cn("py-3 pr-3 align-middle text-sm tabular-nums", COL.sent)}>
                  {formatNumber(c.sent, locale)}
                </td>
                <td className={cn("py-3 pr-3 align-middle text-sm tabular-nums", COL.replied)}>{c.replied}%</td>
                <td className={cn("py-3 align-middle text-xs font-medium tabular-nums", COL.sales)}>
                  {formatIDR(c.retentionSales, locale)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
