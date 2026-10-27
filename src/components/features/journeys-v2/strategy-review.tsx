"use client";

import { useId, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  IconCalendarTime,
  IconChevronDown,
  IconChevronUp,
  IconCircleCheck,
  IconCoin,
  IconCompass,
  IconExternalLink,
  IconLink,
  IconMessage,
  IconPencil,
  IconPhoto,
  IconRefresh,
  IconSparkles,
  IconTarget,
  IconTrash,
  IconUsers,
  type Icon,
} from "@tabler/icons-react";
import { create } from "zustand";
import { HelpHint } from "@/components/features/overview-v2/help-hint";
import { WhatsAppText } from "@/components/features/journeys/whatsapp-message";
import { LockedSection } from "@/components/locked-section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getMessagePreview, PERSONA_DESCRIPTION, type JourneyPersona, type MessagePreview, type SegmentJourney } from "@/data/journeys";
import type { RecommendationV2, SegmentStatV2 } from "@/data/overview-v2";
import { can, planAtLeast } from "@/lib/access";
import { formatIDRTight, formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useWorkspace } from "@/store/workspace";

/** Isi satu pesan profil yang bisa diedit: teks pesan plus kartu pratinjau link di atasnya. */
interface PersonaDraft extends MessagePreview {
  message: string;
}

interface ReviewDraft {
  personas: Record<string, PersonaDraft>;
  approved: boolean;
}

// Draf bertahan antar pembukaan drawer, dipisah per bisnis dan segmen.
const useReviewDrafts = create<{
  drafts: Record<string, ReviewDraft>;
  save: (key: string, draft: ReviewDraft) => void;
}>((set) => ({
  drafts: {},
  save: (key, draft) => set((state) => ({ drafts: { ...state.drafts, [key]: draft } })),
}));

const MESSAGE_MAX = 1024;
const TITLE_MAX = 60;
const CTA_MAX = 25;
const VARIABLES = ["name", "product", "last_purchase_date", "store"] as const;
const PROFILE_COLORS = ["bg-brand", "bg-[#57aca6]"];

const isValidUrl = (value: string) => /^https?:\/\/\S+\.\S+/.test(value.trim());
const originalDraft = (persona: JourneyPersona, goal: SegmentJourney["goal"]): PersonaDraft => ({
  message: persona.message,
  ...getMessagePreview(goal),
});
const domainOf = (url: string) => {
  try {
    return new URL(url).hostname;
  } catch {
    return "";
  }
};
const sameDraft = (a: PersonaDraft, b: PersonaDraft) =>
  a.message === b.message && a.title === b.title && a.ctaLabel === b.ctaLabel && a.ctaUrl === b.ctaUrl && a.image === b.image;

/** Satu blok di kolom kanan: ikon + judul 16px + ikon bantuan, lalu isinya. */
function InfoBlock({ icon: BlockIcon, title, hint, children }: { icon: Icon; title: string; hint: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3 border-b py-4 first:pt-0 last:border-b-0 last:pb-0">
      <div className="flex items-center gap-2">
        <BlockIcon className="size-5 shrink-0 text-brand" aria-hidden />
        <h3 className="text-base font-semibold">{title}</h3>
        <HelpHint text={hint} />
      </div>
      {children}
    </section>
  );
}

/** Pesan WhatsApp: kartu link (gambar + judul + domain), isi pesan, lalu tombol CTA. */
function MessageBubble({ draft, label }: { draft: PersonaDraft; label: string }) {
  const domain = domainOf(draft.ctaUrl);
  return (
    <div role="group" aria-label={label} className="rounded-lg bg-[#efeae2] px-4 py-4 @2xl/drawer:px-13 dark:bg-muted/60">
      <div className="mx-auto flex w-full max-w-[475px] flex-col gap-2.5 rounded-lg bg-[#d9fdd3] p-1 text-neutral-950">
        {(draft.image || draft.title) && (
          <div className="overflow-hidden rounded-md bg-[#c7f3bf]">
            {draft.image && (
              // eslint-disable-next-line @next/next/no-img-element -- gambar demo atau object URL dari file yang dipilih user
              <img src={draft.image} alt="" className="aspect-[3/2] w-full object-cover" />
            )}
            <div className="flex flex-col p-2 text-xs leading-4">
              <p className="font-medium">{draft.title}</p>
              <p className="text-[10px] text-neutral-500">{domain}</p>
            </div>
          </div>
        )}
        <div className="pr-12 pl-2 text-sm leading-5">
          <WhatsAppText text={draft.message} />
        </div>
        <div className="border-t border-[#c7f3bf]">
          <p className="flex items-center justify-center gap-2 py-2 text-sm font-medium text-brand">
            <IconExternalLink className="size-5" aria-hidden />
            {draft.ctaLabel}
          </p>
        </div>
      </div>
    </div>
  );
}

function Field({ label, counter, children }: { label: string; counter?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium">{label}</span>
        {counter && <span className="text-muted-foreground tabular-nums">{counter}</span>}
      </div>
      {children}
    </div>
  );
}

type EditorSection = "image" | "message" | "button";

/** Panel edit di kolom kanan: tiga bagian (Image, Message text, Button & link), satu terbuka per saat. */
function EditorPanel({
  draft,
  onChange,
  profileName,
}: {
  draft: PersonaDraft;
  onChange: (next: PersonaDraft) => void;
  profileName: string;
}) {
  const t = useTranslations("JourneyReview");
  const tj = useTranslations("Journeys");
  const [section, setSection] = useState<EditorSection>("message");
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const baseId = useId();

  const insertVariable = (name: string) => {
    const el = messageRef.current;
    const token = `{${name}}`;
    const start = el?.selectionStart ?? draft.message.length;
    const end = el?.selectionEnd ?? draft.message.length;
    onChange({ ...draft, message: draft.message.slice(0, start) + token + draft.message.slice(end) });
    requestAnimationFrame(() => {
      el?.focus();
      el?.setSelectionRange(start + token.length, start + token.length);
    });
  };

  const sections: { id: EditorSection; icon: Icon; label: string; summary: string }[] = [
    { id: "image", icon: IconPhoto, label: t("sectionImage"), summary: draft.image ? t("imageCount", { count: 1 }) : t("imageCount", { count: 0 }) },
    { id: "message", icon: IconMessage, label: t("sectionMessage"), summary: t("charsCount", { count: draft.message.length }) },
    { id: "button", icon: IconLink, label: t("sectionButton"), summary: draft.ctaLabel },
  ];

  return (
    <div className="flex w-full flex-col gap-4 @3xl/drawer:w-75 @3xl/drawer:shrink-0">
      <div className="space-y-1">
        <h3 className="text-base font-semibold">{t("editTitle")}</h3>
        <p className="text-xs text-muted-foreground">{t("editSubtitle", { profile: profileName })}</p>
      </div>
      <div className="divide-y rounded-lg border bg-card">
        {sections.map(({ id, icon: SectionIcon, label, summary }) => {
          const open = section === id;
          return (
            <div key={id}>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`${baseId}-${id}`}
                onClick={() => setSection(id)}
                className="flex w-full items-center gap-2 px-4 py-3.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <SectionIcon className={cn("size-5 shrink-0", open ? "text-brand" : "text-muted-foreground")} aria-hidden />
                <span className={cn("flex-1 text-sm", open ? "font-semibold" : "font-medium")}>{label}</span>
                {!open && <span className="max-w-28 truncate text-xs text-muted-foreground">{summary}</span>}
                {open ? <IconChevronUp className="size-4 text-muted-foreground" aria-hidden /> : <IconChevronDown className="size-4 text-muted-foreground" aria-hidden />}
              </button>
              {open && (
                <div id={`${baseId}-${id}`} className="flex flex-col gap-3 px-4 pb-4">
                  {id === "image" && (
                    <>
                      {draft.image ? (
                        // eslint-disable-next-line @next/next/no-img-element -- pratinjau gambar demo atau object URL
                        <img src={draft.image} alt="" className="aspect-[1.91/1] w-full rounded-md object-cover" />
                      ) : (
                        <div className="flex aspect-[1.91/1] w-full items-center justify-center rounded-md border border-dashed text-xs text-muted-foreground">
                          {t("noImage")}
                        </div>
                      )}
                      <input
                        ref={fileRef}
                        type="file"
                        accept="image/png,image/jpeg"
                        className="sr-only"
                        tabIndex={-1}
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) onChange({ ...draft, image: URL.createObjectURL(file) });
                          e.target.value = "";
                        }}
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <Button type="button" variant="outline" size="sm" onClick={() => fileRef.current?.click()}>
                          <IconRefresh aria-hidden />
                          {t("replaceImage")}
                        </Button>
                        <Button type="button" variant="destructive" size="sm" disabled={!draft.image} onClick={() => onChange({ ...draft, image: null })}>
                          <IconTrash aria-hidden />
                          {t("removeImage")}
                        </Button>
                      </div>
                      <p className="text-xs text-muted-foreground">{t("imageHint")}</p>
                      <Field label={t("previewTitle")} counter={`${draft.title.length} / ${TITLE_MAX}`}>
                        <Input value={draft.title} maxLength={TITLE_MAX} onChange={(e) => onChange({ ...draft, title: e.target.value })} />
                      </Field>
                      <p className="text-xs text-muted-foreground">{t("domainHint")}</p>
                    </>
                  )}
                  {id === "message" && (
                    <>
                      <Field label={t("messageBody")} counter={`${draft.message.length} / ${MESSAGE_MAX}`}>
                        <textarea
                          ref={messageRef}
                          autoFocus
                          rows={8}
                          maxLength={MESSAGE_MAX}
                          aria-label={t("editingLabel", { profile: profileName })}
                          value={draft.message}
                          onChange={(e) => onChange({ ...draft, message: e.target.value })}
                          className="w-full resize-y rounded-lg border bg-card px-3 py-2 text-sm leading-relaxed outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                        />
                      </Field>
                      <div className="flex flex-col gap-1.5">
                        <span className="text-xs font-medium">{tj("insertVariable")}</span>
                        <div className="flex flex-wrap gap-1.5">
                          {VARIABLES.map((name) => (
                            <button
                              key={name}
                              type="button"
                              title={tj(`variable.${name}`)}
                              onClick={() => insertVariable(name)}
                              className="rounded-full border bg-muted px-2.5 py-1 text-xs font-medium outline-none hover:bg-muted/70 focus-visible:ring-2 focus-visible:ring-ring"
                            >
                              {`{${name}}`}
                            </button>
                          ))}
                        </div>
                        <p className="text-xs text-muted-foreground">{tj("guideVariablesHint")}</p>
                      </div>
                    </>
                  )}
                  {id === "button" && (
                    <>
                      <Field label={t("buttonText")} counter={`${draft.ctaLabel.length} / ${CTA_MAX}`}>
                        <Input value={draft.ctaLabel} maxLength={CTA_MAX} onChange={(e) => onChange({ ...draft, ctaLabel: e.target.value })} />
                      </Field>
                      <Field label={t("linkUrl")}>
                        <Input
                          type="url"
                          value={draft.ctaUrl}
                          aria-invalid={!isValidUrl(draft.ctaUrl) || undefined}
                          onChange={(e) => onChange({ ...draft, ctaUrl: e.target.value })}
                        />
                      </Field>
                      {!isValidUrl(draft.ctaUrl) && <p className="text-xs text-destructive">{t("urlInvalid")}</p>}
                    </>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Isi drawer segmen: tab profil + pratinjau pesan WhatsApp di kiri, ringkasan campaign di kanan (tujuan,
 * strategi, profil, perkiraan pendapatan dan biaya, lama campaign), dan footer Recreate / Edit / Approve.
 * Edit mengganti kolom kanan dengan panel edit (gambar, teks pesan, tombol & link) dan footer jadi Cancel / Save.
 * Dirender sebagai bagian dari kolom flex drawer: area isi menggulir, footer tetap di bawah.
 */
export function StrategyReview({
  stat,
  journey,
  recommendation,
}: {
  stat: SegmentStatV2;
  journey: SegmentJourney;
  recommendation?: RecommendationV2;
}) {
  const t = useTranslations("JourneyReview");
  const tj = useTranslations("Journeys");
  const t2 = useTranslations("Journeys2");
  const locale = useLocale() as "id" | "en";
  const { business, role, plan } = useWorkspace();
  const scope = `${business.id}:${stat.id}`;
  const stored = useReviewDrafts((state) => state.drafts[scope]);
  const save = useReviewDrafts((state) => state.save);
  const approved = stored?.approved ?? false;
  const [activeId, setActiveId] = useState(journey.personas[0].id);
  const [editing, setEditing] = useState(false);
  const [pending, setPending] = useState<PersonaDraft | null>(null);
  const [error, setError] = useState(false);
  const baseId = useId();


  const persona = journey.personas.find((profile) => profile.id === activeId) ?? journey.personas[0];
  const original = originalDraft(persona, journey.goal);
  const draftOf = (profile: JourneyPersona) => stored?.personas[profile.id] ?? originalDraft(profile, journey.goal);
  const saved = draftOf(persona);
  const shown = editing && pending ? pending : saved;
  const personaName = persona.name.replace(/^The /, "");

  const allowed = can(role, plan, "campaign.write") && planAtLeast(plan, "pro");
  const lockedReason = !allowed ? t2("lockedRole") : null;
  const draftValid = (draft: PersonaDraft) => draft.message.trim() !== "" && draft.ctaLabel.trim() !== "" && isValidUrl(draft.ctaUrl);
  const invalid = journey.personas.some((profile) => !draftValid(draftOf(profile)));
  const pendingValid = pending ? draftValid(pending) : false;
  const changed = !sameDraft(saved, original);

  const counts = journey.personas.map((profile, index) =>
    index === journey.personas.length - 1
      ? stat.customers - journey.personas.slice(0, index).reduce((sum, item) => sum + Math.round((stat.customers * item.share) / 100), 0)
      : Math.round((stat.customers * profile.share) / 100),
  );

  const writeDraft = (profileId: string, draft: PersonaDraft) => {
    const personas = Object.fromEntries(journey.personas.map((profile) => [profile.id, draftOf(profile)]));
    save(scope, { personas: { ...personas, [profileId]: draft }, approved: false });
    setError(false);
  };

  const startEdit = () => {
    setPending({ ...saved });
    setEditing(true);
  };
  const cancelEdit = () => {
    setEditing(false);
    setPending(null);
  };
  const saveEdit = () => {
    if (!pending || !pendingValid) return;
    writeDraft(persona.id, { ...pending, message: pending.message.trim(), title: pending.title.trim(), ctaLabel: pending.ctaLabel.trim(), ctaUrl: pending.ctaUrl.trim() });
    cancelEdit();
  };
  const recreate = () => {
    if (!window.confirm(t("recreateConfirm"))) return;
    writeDraft(persona.id, original);
  };

  const approve = () => {
    if (lockedReason || invalid || editing || approved) return;
    if (!window.confirm(t("approveConfirm"))) return;
    const profileMessages = journey.personas.map((profile) => ({ profileId: profile.id, ...draftOf(profile) }));
    try {
      // Snapshot persetujuan lokal, sengaja bukan permintaan kirim atau status campaign yang sedang berjalan.
      localStorage.setItem(
        `retensi-journey-approval:${scope}`,
        JSON.stringify({
          businessId: business.id,
          segmentId: stat.id,
          goal: journey.goal,
          strategy: t(`strategySummary.${journey.goal}`),
          profileMessages,
          approvedAt: new Date().toISOString(),
          mode: "local-demo",
        }),
      );
      save(scope, { personas: Object.fromEntries(journey.personas.map((profile) => [profile.id, draftOf(profile)])), approved: true });
      setError(false);
    } catch {
      setError(true);
    }
  };

  const money = (value: number) => formatIDRTight(value, locale);
  const note = lockedReason
    ? lockedReason
    : editing && !pendingValid
      ? t("fixBeforeSave")
      : editing
        ? t("unsaved")
        : invalid
          ? t("emptyMessage")
          : error
            ? t("storageError")
            : approved
              ? t("approvedNote")
              : null;

  return (
    <>
      {/* Container bernama: layout dua kolom mengikuti lebar drawer, bukan lebar halaman. */}
      <div className="min-h-0 flex-1 overflow-y-auto bg-card p-6">
        <div className="flex min-w-0 flex-col gap-8 @3xl/drawer:flex-row">
          <LockedSection requires="pro" className="min-w-0 flex-1 self-start">
            <div className="flex min-w-0 flex-1 flex-col gap-4">
              <div role="tablist" aria-label={t("profiles")} className="flex gap-5 border-b">
                {journey.personas.map((profile) => {
                  const on = profile.id === persona.id;
                  return (
                    <button
                      key={profile.id}
                      type="button"
                      role="tab"
                      id={`${baseId}-tab-${profile.id}`}
                      aria-selected={on}
                      aria-controls={`${baseId}-panel`}
                      disabled={editing && !on}
                      onClick={() => setActiveId(profile.id)}
                      className={cn(
                        "-mb-px border-b-2 px-1 py-2.5 text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50",
                        on ? "border-brand text-foreground" : "border-transparent text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {profile.name.replace(/^The /, "")}
                    </button>
                  );
                })}
              </div>
              <div role="tabpanel" id={`${baseId}-panel`} aria-labelledby={`${baseId}-tab-${persona.id}`} className="flex flex-col gap-4">
                <p className="text-sm">{PERSONA_DESCRIPTION[persona.id] ?? persona.tone}</p>
                <MessageBubble draft={shown} label={`${t("preview")}: ${persona.name}`} />
              </div>
            </div>
          </LockedSection>

          {editing && pending ? (
            <EditorPanel draft={pending} onChange={setPending} profileName={personaName} />
          ) : (
            <div className="flex w-full flex-col gap-4 @3xl/drawer:w-75 @3xl/drawer:shrink-0">
              <InfoBlock icon={IconTarget} title={t("goal")} hint={t(`goalSummary.${journey.goal}`)}>
                <p className="text-sm">{tj(`goal.${journey.goal}`)}</p>
              </InfoBlock>
              <InfoBlock icon={IconCompass} title={t("campaignStrategy")} hint={t("strategyHint")}>
                <p className="text-sm">{t(`strategySummary.${journey.goal}`)}</p>
              </InfoBlock>
              <LockedSection requires="pro">
                <div className="flex flex-col gap-4">
                  <InfoBlock icon={IconUsers} title={t("profiles")} hint={t("profilesHint")}>
                    <div
                      role="img"
                      aria-label={journey.personas.map((profile) => `${profile.name.replace(/^The /, "")} ${profile.share}%`).join(", ")}
                      className="flex h-2 overflow-hidden rounded-xl bg-border"
                    >
                      {journey.personas.map((profile, index) => (
                        <div key={profile.id} className={PROFILE_COLORS[index % PROFILE_COLORS.length]} style={{ width: `${profile.share}%` }} />
                      ))}
                    </div>
                    <ul className="flex flex-col gap-3">
                      {journey.personas.map((profile, index) => (
                        <li key={profile.id} className="flex items-center gap-1.5 text-xs">
                          <span aria-hidden className={cn("size-2 shrink-0 rounded-full", PROFILE_COLORS[index % PROFILE_COLORS.length])} />
                          <span className="min-w-0 flex-1 truncate">{profile.name.replace(/^The /, "")}</span>
                          <span className="tabular-nums">{formatNumber(counts[index], locale)}</span>
                          <span className="text-muted-foreground tabular-nums">{profile.share}%</span>
                        </li>
                      ))}
                    </ul>
                  </InfoBlock>
                  {recommendation && (
                    <>
                      <InfoBlock icon={IconCoin} title={t("potentialRevenue")} hint={t("revenueHint")}>
                        <p className="text-sm tabular-nums">{money(recommendation.potentialRevenue)}</p>
                      </InfoBlock>
                      <InfoBlock icon={IconCoin} title={t("estimatedCost")} hint={t("costHint")}>
                        <p className="text-sm tabular-nums">{money(recommendation.estCost)}</p>
                      </InfoBlock>
                      <InfoBlock icon={IconCalendarTime} title={t("duration")} hint={t("durationHint")}>
                        <p className="text-sm">{t("daysValue", { count: recommendation.days })}</p>
                      </InfoBlock>
                    </>
                  )}
                </div>
              </LockedSection>
            </div>
          )}
        </div>
      </div>

      <footer className="flex shrink-0 flex-wrap items-center gap-3 border-t bg-card p-6">
        {editing ? (
          <>
            <p role="status" className="min-w-0 flex-1 text-xs text-muted-foreground">{note}</p>
            <Button variant="outline" className="h-10 px-4 text-base" onClick={cancelEdit}>{t("cancel")}</Button>
            <Button variant="brand" className="h-10 px-4 text-base" disabled={!pendingValid} onClick={saveEdit}>{t("save")}</Button>
          </>
        ) : (
          <>
            <Button variant="outline" className="h-10 px-4 text-base" disabled={!allowed || approved || !changed} title={t("recreateHint")} onClick={recreate}>
              <IconSparkles className="size-4" aria-hidden />
              {t("recreate")}
            </Button>
            {note ? (
              <p role="status" className="min-w-0 flex-1 text-xs text-muted-foreground">
                {note}
              </p>
            ) : (
              <div className="min-w-0 flex-1" />
            )}
            <Button variant="outline" className="h-10 px-4 text-base" disabled={!allowed || approved} onClick={startEdit}>
              <IconPencil className="size-4" aria-hidden />
              {t("editShort")}
            </Button>
            <Button variant="brand" className="h-10 px-4 text-base" disabled={approved || !!lockedReason || invalid} onClick={approve}>
              <IconCircleCheck className="size-4" aria-hidden />
              {approved ? t("approvedShort") : t("approveShort")}
            </Button>
          </>
        )}
      </footer>
    </>
  );
}
