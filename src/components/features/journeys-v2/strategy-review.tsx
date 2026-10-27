"use client";

import { useId, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { IconBrandWhatsapp, IconCheck, IconInfoCircle, IconTarget, IconUsers } from "@tabler/icons-react";
import { create } from "zustand";
import { LockedSection } from "@/components/locked-section";
import { Button } from "@/components/ui/button";
import { WhatsAppText, MessageGuide } from "@/components/features/journeys/whatsapp-message";
import { FOR_YOU_DONE } from "@/data/for-you";
import type { SegmentJourney } from "@/data/journeys";
import type { SegmentStatV2 } from "@/data/overview-v2";
import { Link } from "@/i18n/navigation";
import { can, planAtLeast } from "@/lib/access";
import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useWorkspace } from "@/store/workspace";

interface ReviewDraft {
  messages: Record<string, string>;
  approved: boolean;
}

// Keep drafts across drawer reopenings, isolated by business and segment.
const useReviewDrafts = create<{
  drafts: Record<string, ReviewDraft>;
  save: (key: string, draft: ReviewDraft) => void;
}>((set) => ({
  drafts: {},
  save: (key, draft) => set((state) => ({ drafts: { ...state.drafts, [key]: draft } })),
}));

const CARD = "min-w-0 rounded-xl border bg-card p-5";

export function StrategyReview({ stat, journey }: { stat: SegmentStatV2; journey: SegmentJourney }) {
  const t = useTranslations("JourneyReview");
  const tj = useTranslations("Journeys");
  const t2 = useTranslations("Journeys2");
  const locale = useLocale() as "id" | "en";
  const { business, role, plan } = useWorkspace();
  const scope = `${business.id}:${stat.id}`;
  const stored = useReviewDrafts((state) => state.drafts[scope]);
  const save = useReviewDrafts((state) => state.save);
  const messages = stored?.messages ?? {};
  const approved = stored?.approved ?? false;
  const [activeId, setActiveId] = useState(journey.personas[0].id);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [pending, setPending] = useState("");
  const [error, setError] = useState(false);
  const baseId = useId();
  const persona = journey.personas.find((profile) => profile.id === activeId) ?? journey.personas[0];
  const message = messages[persona.id] ?? persona.message;
  const editing = editingId === persona.id;
  const allowed = can(role, plan, "campaign.write") && planAtLeast(plan, "pro");
  const bspConnected = (FOR_YOU_DONE[business.id] ?? []).includes("connectBsp");
  const lockedReason = !allowed ? t2("lockedRole") : !bspConnected ? t2("lockedBsp") : null;
  const invalid = journey.personas.some((profile) => !(messages[profile.id] ?? profile.message).trim());

  const approve = () => {
    if (lockedReason || invalid || editingId || approved) return;
    if (!window.confirm(t("approveConfirm"))) return;
    const profileMessages = journey.personas.map((profile) => ({
      profileId: profile.id,
      message: messages[profile.id] ?? profile.message,
    }));
    try {
      // A local approval snapshot, deliberately not a send request or a live campaign status.
      localStorage.setItem(`retensi-journey-approval:${scope}`, JSON.stringify({
        businessId: business.id,
        segmentId: stat.id,
        goal: journey.goal,
        strategy: t(`strategySummary.${journey.goal}`),
        profileMessages,
        approvedAt: new Date().toISOString(),
        mode: "local-demo",
      }));
      save(scope, { messages: Object.fromEntries(profileMessages.map((profile) => [profile.profileId, profile.message])), approved: true });
      setError(false);
    } catch {
      setError(true);
    }
  };

  return (
    <div className="grid min-w-0 gap-4 @3xl/drawer:grid-cols-[minmax(0,0.85fr)_minmax(0,1.6fr)] @3xl/drawer:items-start">
      <div className="flex min-w-0 flex-col gap-4">
        <section aria-labelledby={`${baseId}-brief`} className={cn(CARD, "space-y-5")}>
          <div className="flex items-center gap-2">
            <IconTarget className="size-4 text-brand" aria-hidden />
            <h3 id={`${baseId}-brief`} className="text-sm font-semibold">{t("goalStrategy")}</h3>
          </div>
          <div className="space-y-1.5">
            <p className="text-2xs text-muted-foreground">{t("goal")}</p>
            <p className="text-base font-semibold">{tj(`goal.${journey.goal}`)}</p>
            <p className="text-xs leading-relaxed text-muted-foreground">{t(`goalSummary.${journey.goal}`)}</p>
          </div>
          <div className="space-y-2 border-t pt-4">
            <p className="text-2xs text-muted-foreground">{t("strategy")}</p>
            <p className="text-sm font-medium leading-relaxed">{t(`strategySummary.${journey.goal}`)}</p>
          </div>
        </section>

        <LockedSection requires="pro">
          <section aria-labelledby={`${baseId}-profiles`} className={CARD}>
            <div className="mb-4 flex items-center gap-2">
              <IconUsers className="size-4 text-muted-foreground" aria-hidden />
              <h3 id={`${baseId}-profiles`} className="text-sm font-semibold">{t("profiles")}</h3>
            </div>
            <ul className="divide-y">
              {journey.personas.map((profile, index) => {
                const count = index === journey.personas.length - 1
                  ? stat.customers - journey.personas.slice(0, index).reduce((sum, item) => sum + Math.round(stat.customers * item.share / 100), 0)
                  : Math.round(stat.customers * profile.share / 100);
                return (
                  <li key={profile.id} className="space-y-1 py-4 first:pt-0 last:pb-0">
                    <p className="text-xs font-semibold leading-relaxed">{profile.name.replace(/^The /, "")}</p>
                    <p className="text-2xs text-muted-foreground tabular-nums">{tj("personaShare", { share: profile.share, count: formatNumber(count, locale) })}</p>
                    <p className="text-2xs text-muted-foreground">{profile.tone.split(" · ")[0]}</p>
                  </li>
                );
              })}
            </ul>
          </section>
        </LockedSection>
      </div>

      <LockedSection requires="pro">
        <section aria-labelledby={`${baseId}-messages`} className={cn(CARD, "flex flex-col gap-5 @3xl/drawer:self-stretch")}>
          <div className="flex flex-wrap items-center gap-2">
            <IconBrandWhatsapp className="size-4 text-brand" aria-hidden />
            <h3 id={`${baseId}-messages`} className="flex-1 text-sm font-semibold">{t("messages")}</h3>
            <span className="rounded-md bg-muted px-2 py-1 text-2xs text-muted-foreground">
              {approved ? t("approved") : messages[persona.id] !== undefined && messages[persona.id] !== persona.message ? t("edited") : t("aiDraft")}
            </span>
          </div>

          <div role="group" aria-label={t("preview")} className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
            {journey.personas.map((profile) => (
              <button
                key={profile.id}
                type="button"
                aria-pressed={profile.id === persona.id}
                aria-controls={`${baseId}-preview`}
                onClick={() => setActiveId(profile.id)}
                disabled={editingId !== null && editingId !== profile.id}
                className={cn("min-h-11 min-w-0 rounded-md px-2 py-2 text-xs leading-snug outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50", profile.id === persona.id ? "bg-card font-medium shadow-xs" : "text-muted-foreground hover:text-foreground")}
              >
                {profile.name.replace(/^The /, "")}
              </button>
            ))}
          </div>

          <div id={`${baseId}-preview`} aria-label={`${t("preview")}: ${persona.name}`} className="rounded-lg bg-[#efeae2] p-4 dark:bg-muted/60">
            <div className="ml-auto rounded-lg rounded-tr-none bg-[#d9fdd3] px-4 py-3 text-neutral-950 shadow-xs dark:bg-[#d9fdd3]">
              {editing ? (
                <textarea
                  autoFocus
                  aria-label={t("editingLabel", { profile: persona.name })}
                  value={pending}
                  onChange={(event) => setPending(event.target.value)}
                  rows={9}
                  className="w-full resize-y rounded-sm bg-transparent text-xs leading-relaxed outline-none focus-visible:ring-2 focus-visible:ring-neutral-700"
                />
              ) : <WhatsAppText text={message} />}
              <div className="mt-2 flex justify-end text-green-800" aria-hidden><IconCheck className="size-3.5" /></div>
            </div>
          </div>

          {!approved && allowed && (
            <div className="flex flex-wrap justify-end gap-2">
              {editing ? (
                <>
                  <Button variant="ghost" size="sm" onClick={() => setEditingId(null)}>{t("cancel")}</Button>
                  <Button variant="outline" size="sm" disabled={!pending.trim()} onClick={() => {
                    save(scope, { messages: { ...messages, [persona.id]: pending.trim() }, approved: false });
                    setEditingId(null);
                    setError(false);
                  }}>{t("save")}</Button>
                </>
              ) : (
                <>
                  <Button variant="ghost" size="sm" title={t("resetHint")} disabled={messages[persona.id] === undefined || message === persona.message} onClick={() => {
                    if (window.confirm(t("resetConfirm"))) save(scope, { messages: { ...messages, [persona.id]: persona.message }, approved: false });
                  }}>{t("reset")}</Button>
                  <Button variant="outline" size="sm" onClick={() => { setPending(message); setEditingId(persona.id); }}>{t("edit")}</Button>
                </>
              )}
            </div>
          )}
          {editing && <MessageGuide />}

          <footer className="mt-auto space-y-4 border-t pt-4">
            <p className="flex gap-2 text-xs leading-relaxed text-muted-foreground">
              <IconUsers className="mt-0.5 size-4 shrink-0" aria-hidden />
              {t("delivery")}
            </p>
            {lockedReason && <p className="text-xs text-muted-foreground">{lockedReason} {!bspConnected && can(role, plan, "integrations.manage") && <Link href="/settings/integrations" className="font-medium text-brand underline">{t2("goIntegrations")}</Link>}</p>}
            {(editingId || invalid) && <p className="text-xs text-muted-foreground">{t(editingId ? "unsaved" : "emptyMessage")}</p>}
            {error && <p role="alert" className="text-xs text-destructive">{t("storageError")}</p>}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-2xs text-muted-foreground">{t("savedCount", { count: journey.personas.length })}</p>
              <Button variant="brand" disabled={approved || !!lockedReason || invalid || editingId !== null} onClick={approve}>
                {approved && <IconCheck className="size-4" aria-hidden />}
                {t(approved ? "approved" : "approve")}
              </Button>
            </div>
            <p role="status" className="flex gap-1.5 text-2xs leading-relaxed text-muted-foreground">
              <IconInfoCircle className="mt-px size-3.5 shrink-0" aria-hidden />
              {t(approved ? "approvedNote" : "demoNote")}
            </p>
          </footer>
        </section>
      </LockedSection>
    </div>
  );
}
