"use client";

import { useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  IconBrandWhatsapp,
  IconCheck,
  IconInfoCircle,
  IconSparkles,
  IconTarget,
  IconUser,
} from "@tabler/icons-react";
import { Delta } from "@/components/features/overview/delta";
import { LockedSection } from "@/components/locked-section";
import { Button } from "@/components/ui/button";
import { CampaignHistory, ResultsSection } from "./segment-results";
import { FormatToolbar, MessageGuide, WhatsAppText } from "./whatsapp-message";
import { getSegmentResults } from "@/data/journey-results";
import type { JourneyPersona, SegmentJourney } from "@/data/journeys";
import type { SegmentStatV2 } from "@/data/overview-v2";
import { Link } from "@/i18n/navigation";
import { planAtLeast } from "@/lib/access";
import { formatIDR, formatNumber, formatPercent } from "@/lib/format";
import { isRiskSegment, SEGMENT_ACCENT, SEGMENT_BADGE, SEGMENT_TINT } from "@/lib/segments";
import { cn } from "@/lib/utils";
import { useWorkspace } from "@/store/workspace";

const CARD = "rounded-xl border bg-card p-4";

function Pill({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex shrink-0 rounded-full bg-muted px-2 py-0.5 text-2xs", className)}>
      {children}
    </span>
  );
}

/** Catatan kecil di bagian bawah kartu: asal hasil AI. */
function SourceNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-auto flex gap-1.5 border-t pt-3 text-2xs text-muted-foreground">
      <IconInfoCircle className="mt-px size-3.5 shrink-0" aria-hidden />
      <span>{children}</span>
    </p>
  );
}

function Stat({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0 flex-1 rounded-lg border bg-card px-3 py-2.5">
      <p className="truncate text-2xs text-muted-foreground">{label}</p>
      <div className="flex flex-wrap items-baseline gap-x-1.5">{children}</div>
    </div>
  );
}

function SegmentHeader({
  stat,
  index,
  total,
  journey,
}: {
  stat: SegmentStatV2;
  index: number;
  total: number;
  journey: SegmentJourney;
}) {
  const t = useTranslations("Journeys");
  const ts = useTranslations("OverviewV2.segment");
  const locale = useLocale() as "id" | "en";
  const risk = isRiskSegment(stat.id);

  return (
    <section
      aria-labelledby="segment-title"
      className={cn("flex flex-col gap-4 rounded-xl border px-6 py-5", SEGMENT_TINT[stat.id])}
    >
      <div className="flex flex-wrap items-center gap-3">
        <span aria-hidden className={cn("size-3.5 shrink-0 rounded-full", SEGMENT_ACCENT[stat.id])} />
        <h2 id="segment-title" className="text-2xl font-semibold">
          {ts(stat.id)}
        </h2>
        <Pill className="text-muted-foreground">{t("segmentOf", { index: index + 1, total })}</Pill>
        <Pill className={cn("ml-auto", SEGMENT_BADGE[stat.id])}>
          {risk ? t("churnGroup") : t("activeGroup")}
        </Pill>
      </div>
      <p className="text-xs text-muted-foreground">{journey.definition}</p>
      <div className="grid grid-cols-2 gap-2 @2xl/main:flex">
        <Stat label={t("statCustomers")}>
          <span className="text-xl font-semibold tabular-nums">{formatNumber(stat.customers, locale)}</span>
          {/* Segmen churn: jumlah naik = buruk. */}
          <Delta value={stat.delta} unit="%" upIsGood={!risk} className="text-2xs" />
        </Stat>
        <Stat label={t("statShare")}>
          <span className="text-xl font-semibold tabular-nums">{formatPercent(stat.share, locale, 0)}</span>
        </Stat>
        <Stat label={t("statAvgTrx")}>
          <span className="text-xl font-semibold tabular-nums">{formatIDR(stat.avgTrx, locale)}</span>
        </Stat>
        <Stat label={t("statSales")}>
          <span className="text-xl font-semibold tabular-nums">{stat.salesContribution}%</span>
        </Stat>
      </div>
    </section>
  );
}

export function StrategyCard({ journey, customers }: { journey: SegmentJourney; customers: number }) {
  const t = useTranslations("Journeys");
  const locale = useLocale() as "id" | "en";
  return (
    <section aria-labelledby="strategy-title" className={cn(CARD, "flex flex-1 flex-col gap-4")}>
      <div className="flex items-center gap-2">
        <IconTarget className="size-5 shrink-0" aria-hidden />
        <h3 id="strategy-title" className="flex-1 font-semibold">
          {t("strategyTitle")}
        </h3>
        <Pill>{t("goalLabel", { goal: t(`goal.${journey.goal}`) })}</Pill>
      </div>
      <ul className="flex flex-col gap-3">
        {journey.tactics.map((tactic) => (
          <li key={tactic.title} className="flex gap-2.5">
            <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand text-brand-foreground">
              <IconCheck className="size-3" aria-hidden />
            </span>
            <div className="min-w-0 space-y-0.5">
              <p className="text-xs font-medium">{tactic.title}</p>
              <p className="text-2xs text-muted-foreground">{tactic.detail}</p>
            </div>
          </li>
        ))}
      </ul>
      <SourceNote>{t("strategyNote", { count: formatNumber(customers, locale) })}</SourceNote>
    </section>
  );
}

const AVATAR_BG = ["bg-brand/12", "bg-brand-light/12"];

export function PersonasCard({ personas, customers }: { personas: JourneyPersona[]; customers: number }) {
  const t = useTranslations("Journeys");
  const locale = useLocale() as "id" | "en";

  return (
    <section aria-labelledby="personas-title" className={cn(CARD, "flex h-full flex-col gap-3")}>
      <div className="flex items-center gap-2">
        <IconSparkles className="size-5 shrink-0" aria-hidden />
        <h3 id="personas-title" className="flex-1 font-semibold">
          {t("personasTitle")}
        </h3>
        <Pill>Pro</Pill>
      </div>
      <ul className="flex flex-col gap-3">
        {personas.map((p, i) => (
          <li key={p.id} className="flex items-center gap-3 rounded-[10px] border p-3">
            <span
              aria-hidden
              className={cn("flex size-10 shrink-0 items-center justify-center rounded-full", AVATAR_BG[i])}
            >
              <IconUser className="size-5" />
            </span>
            <div className="min-w-0 space-y-0.5">
              <p className="truncate text-xs font-medium">{p.name}</p>
              <p className="text-2xs text-muted-foreground tabular-nums">
                {t("personaShare", {
                  share: p.share,
                  count: formatNumber(Math.round((customers * p.share) / 100), locale),
                })}
              </p>
              <p className="truncate text-2xs text-muted-foreground">{p.tone}</p>
            </div>
          </li>
        ))}
      </ul>
      {/* Persona bukan hasil generate manual: dipetakan dari perilaku seluruh customer segmen, jadi tidak ada tombol regenerate. */}
      <SourceNote>{t("personasNote", { count: formatNumber(customers, locale) })}</SourceNote>
    </section>
  );
}

export function MessageCard({
  segmentId,
  journey,
  customers,
  aiEnabled,
}: {
  segmentId: string;
  journey: SegmentJourney;
  customers: number;
  aiEnabled: boolean;
}) {
  const t = useTranslations("Journeys");
  const locale = useLocale() as "id" | "en";
  const [personaIndex, setPersonaIndex] = useState(0);
  const [editing, setEditing] = useState(false);
  // Pesan hasil edit disimpan per persona; kembali ke versi AI saat segmen berganti (komponen di-remount).
  const [edits, setEdits] = useState<Record<string, string>>({});
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Starter tidak punya AI persona: pakai satu template yang bisa diedit manual.
  const persona = journey.personas[aiEnabled ? personaIndex : 0];
  const message = edits[persona.id] ?? persona.message;
  const setMessage = (next: string) => setEdits((prev) => ({ ...prev, [persona.id]: next }));

  /** Ganti teks terpilih (atau sisipkan di kursor), lalu kembalikan seleksi ke bagian yang disisipkan. */
  const replaceSelection = (build: (selected: string) => { text: string; select: [number, number] }) => {
    const el = textareaRef.current;
    if (!el) return;
    const { selectionStart: start, selectionEnd: end } = el;
    const { text, select } = build(message.slice(start, end));
    setMessage(message.slice(0, start) + text + message.slice(end));
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + select[0], start + select[1]);
    });
  };
  const wrap = (marker: string) =>
    replaceSelection((selected) => {
      const inner = selected || t("formatPlaceholder");
      return { text: marker + inner + marker, select: [marker.length, marker.length + inner.length] };
    });
  const insert = (token: string) => replaceSelection(() => ({ text: token, select: [token.length, token.length] }));

  const wizardHref = {
    pathname: "/campaigns",
    query: { new: "1", segment: segmentId, goal: journey.goal, ...(aiEnabled && { persona: persona.id }) },
  } as const;

  return (
    <section aria-labelledby="message-title" className={cn(CARD, "flex flex-col gap-4")}>
      <div className="flex flex-wrap items-center gap-2">
        <IconBrandWhatsapp className="size-5 shrink-0" aria-hidden />
        <h3 id="message-title" className="flex-1 font-semibold">
          {t("messageTitle")}
        </h3>
        {aiEnabled && (
          <div role="tablist" aria-label={t("personasTitle")} className="flex gap-0.5 rounded-lg bg-muted p-0.5">
            {journey.personas.map((p, i) => {
              const on = i === personaIndex;
              return (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => {
                    setPersonaIndex(i);
                    setEditing(false);
                  }}
                  className={cn(
                    "rounded-md px-2.5 py-1 text-2xs outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    on ? "bg-card font-medium shadow-xs" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {p.name.replace(/^The /, "")}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {editing && <FormatToolbar onWrap={wrap} onInsert={insert} />}

      {/* Preview gaya WhatsApp. Nama asli tidak pernah dipakai; {name} diisi BSP saat kirim. */}
      <div className="rounded-[10px] bg-[#efeae2] p-4 dark:bg-muted">
        <div className="flex w-full max-w-[460px] flex-col gap-1.5 rounded-[10px] bg-white px-3 pt-2.5 pb-2 text-neutral-950">
          {editing ? (
            <textarea
              ref={textareaRef}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              aria-label={t("messageTitle")}
              rows={6}
              className="w-full resize-y rounded-md bg-transparent text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          ) : (
            <WhatsAppText text={message} />
          )}
          <p className="self-end text-2xs text-neutral-500">09.12</p>
        </div>
      </div>

      <MessageGuide />

      <div className="flex flex-wrap items-center gap-3">
        <div className="min-w-0 flex-1 space-y-0.5">
          <p className="text-xs font-medium">
            {t("recipients", { count: formatNumber(customers, locale) })} · WhatsApp ·{" "}
            {aiEnabled ? t("aiEditable") : t("templateEditable")}
          </p>
          <p className="text-2xs text-muted-foreground">{t("publishHint")}</p>
        </div>
        <Button
          variant="outline"
          onClick={() => setEditing((v) => !v)}
          className="h-6.5 rounded-md px-2 text-xs"
          aria-pressed={editing}
        >
          {editing ? t("doneEditing") : t("editMessage")}
        </Button>
        <Button variant="brand" asChild className="h-6.5 rounded-md px-2 text-xs">
          <Link href={wizardHref}>{t("publish")}</Link>
        </Button>
      </div>
    </section>
  );
}

/** Panel kanan: ringkasan segmen, strategi, persona AI (Pro+), dan pesan campaign. */
export function SegmentDetail({
  stat,
  index,
  total,
  journey,
}: {
  stat: SegmentStatV2;
  index: number;
  total: number;
  journey: SegmentJourney;
}) {
  const { plan } = useWorkspace();
  const aiEnabled = planAtLeast(plan, "pro");
  const results = getSegmentResults(stat.id, journey);

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-3">
      <SegmentHeader stat={stat} index={index} total={total} journey={journey} />
      <div className="flex flex-col gap-3 @5xl/main:flex-row">
        <StrategyCard journey={journey} customers={stat.customers} />
        <div className="@5xl/main:w-[340px] @5xl/main:shrink-0">
          <LockedSection requires="pro" className="h-full">
            <PersonasCard personas={journey.personas} customers={stat.customers} />
          </LockedSection>
        </div>
      </div>
      <MessageCard
        key={stat.id}
        segmentId={stat.id}
        journey={journey}
        customers={stat.customers}
        aiEnabled={aiEnabled}
      />
      <ResultsSection results={results} journey={journey} />
      <CampaignHistory results={results} journey={journey} />
    </div>
  );
}
