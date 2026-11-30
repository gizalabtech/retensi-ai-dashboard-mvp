"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  IconAlertCircle,
  IconArchive,
  IconArrowLeft,
  IconCash,
  IconChartBar,
  IconCheck,
  IconInfoCircle,
  IconMessageCircle,
  IconPencil,
  IconPlayerPause,
  IconPlayerPlay,
  IconPlayerStop,
  IconRefresh,
  IconSend,
  IconSparkles,
  IconTrash,
  IconUsers,
  IconX,
  type Icon,
} from "@tabler/icons-react";
import { SegmentBadge } from "@/components/shared/badges";
import { ConfirmDialog, type TextPrompt } from "@/components/shared/confirm-dialog";
import { toast } from "@/components/shared/toast";
import { Button } from "@/components/ui/button";
import { goalLabel, type Campaign } from "@/data/campaigns";
import { Link, useRouter } from "@/i18n/navigation";
import { can } from "@/lib/access";
import type { CampaignAction } from "@/lib/campaign-machine";
import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useCampaignStore } from "@/store/campaigns";
import { useHydrated } from "@/store/use-hydrated";
import { useWorkspace } from "@/store/workspace";
import { MessageFunnel } from "./message-funnel";
import {
  draftErrors,
  fromDraft,
  MessageEditor,
  MessagePreview,
  ScheduleSummary,
  toDraft,
  type Draft,
} from "./message-parts";
import { StatusPill } from "./status-pill";

type DialogKey = "approve" | "reject" | "delete" | "revision" | "newVersion" | "stop" | "archive" | "reactivate";

const PRIMARY = "bg-brand text-brand-foreground hover:bg-brand-dark";

export function CampaignDetailView({ origin }: { origin: "list" | "plan" }) {
  const t = useTranslations("CampaignDetail");
  const { id } = useParams<{ id: string }>();
  const ready = useHydrated(useCampaignStore);
  const campaign = useCampaignStore((s) => s.campaigns.find((c) => c.id === id));
  const backHref = origin === "plan" ? "/campaigns/plan" : "/campaigns";

  if (!ready) return null;
  if (!campaign) {
    return (
      <div className="flex flex-col items-start gap-3 rounded-2xl border bg-background p-6">
        <p className="text-sm">{t("notFound")}</p>
        <Button asChild variant="outline" size="sm" className="text-xs">
          <Link href={backHref}>{t(`back.${origin}`)}</Link>
        </Button>
      </div>
    );
  }
  return <Detail key={campaign.id} campaign={campaign} origin={origin} backHref={backHref} />;
}

function Detail({ campaign: c, origin, backHref }: { campaign: Campaign; origin: "list" | "plan"; backHref: string }) {
  const t = useTranslations("CampaignDetail");
  const router = useRouter();
  const { role, plan } = useWorkspace();
  const { apply, saveMessage, remove } = useCampaignStore.getState();
  const write = can(role, plan, "campaign.write");
  const reviewer = can(role, plan, "campaign.reject");

  const [draft, setDraft] = useState<Draft | null>(null);
  const [dialog, setDialog] = useState<DialogKey | null>(null);
  /** Campaign arsip yang sedang disiapkan untuk diaktifkan lagi lewat "Edit or save as draft". */
  const [preparing, setPreparing] = useState(false);
  const [reactivateMode, setReactivateMode] = useState<"now" | "edit">("now");

  const run = (action: CampaignAction, message: string, reason?: string) => {
    apply(c.id, action, reason);
    toast(message);
  };

  const sent = c.status === "scheduled" || c.status === "active" || c.status === "paused" || c.status === "completed" || (c.status === "archived" && !preparing);
  const dirty = draft && JSON.stringify(fromDraft(draft)) !== JSON.stringify({ message: c.message, sendAfterDays: c.sendAfterDays, sendTime: c.sendTime });

  const button = (label: string, Icon: Icon, onClick: () => void, className?: string, disabled?: boolean) => (
    <Button
      key={label}
      type="button"
      size="sm"
      variant="outline"
      disabled={disabled}
      className={cn("text-xs", className)}
      onClick={onClick}
    >
      <Icon />
      {label}
    </Button>
  );
  const edit = () => button(t("editMessage"), IconPencil, () => setDraft(toDraft(c.message, c.sendAfterDays, c.sendTime)));
  const approval = () => button(t("requestApproval"), IconSend, () => setDialog("approve"), PRIMARY);
  const report = () => (
    <Button asChild key="report" size="sm" className={cn("text-xs", PRIMARY)}>
      <Link href={`/campaigns/report/${c.id}`}>
        <IconChartBar />
        {t("viewReport")}
      </Link>
    </Button>
  );

  let actions: React.ReactNode = null;
  if (draft) {
    actions = (
      <>
        <Button type="button" variant="outline" size="sm" className="text-xs text-destructive" onClick={() => setDraft(null)}>
          {t("cancel")}
        </Button>
        <Button
          type="button"
          size="sm"
          className={cn("text-xs", PRIMARY)}
          disabled={!dirty || draftErrors(draft).length > 0}
          onClick={() => {
            saveMessage(c.id, fromDraft(draft));
            setDraft(null);
            toast(t("toast.saved"));
          }}
        >
          <IconCheck />
          {t("saveChanges")}
        </Button>
      </>
    );
  } else if (write) {
    if (c.status === "draft") actions = [edit(), approval()];
    if (c.status === "rejected") {
      actions = [
        edit(),
        c.editedAfterReject
          ? approval()
          : button(t("requestRevision"), IconSparkles, () => setDialog("revision"), "border-brand-light"),
      ];
    }
    if (c.status === "scheduled") {
      // Mengikuti desain: Stop dan Pause tampil nonaktif sampai pengiriman dimulai.
      actions = [
        button(t("stop"), IconPlayerStop, () => {}, "text-destructive", true),
        button(t("pause"), IconPlayerPause, () => {}, undefined, true),
      ];
    }
    if (c.status === "active") {
      actions = [
        button(t("stop"), IconPlayerStop, () => setDialog("stop"), "text-destructive"),
        button(t("pause"), IconPlayerPause, () => run("pause", t("toast.paused"))),
        report(),
      ];
    }
    if (c.status === "paused") {
      actions = [
        button(t("stop"), IconPlayerStop, () => setDialog("stop"), "text-destructive"),
        button(t("continue"), IconPlayerPlay, () => run("resume", t("toast.resumed"))),
        button(t("requestNew"), IconSparkles, () => setDialog("newVersion"), "border-brand-light"),
        report(),
      ];
    }
    if (c.status === "completed") actions = [button(t("archive"), IconArchive, () => setDialog("archive")), report()];
    if (c.status === "archived") {
      actions = preparing
        ? [
            button(t("saveAsDraft"), IconArchive, () => {
              run("saveAsDraft", t("toast.savedDraft"));
              setPreparing(false);
            }),
            edit(),
            approval(),
          ]
        : [button(t("reactivate"), IconRefresh, () => setDialog("reactivate"), PRIMARY)];
    }
  } else if (c.status === "active" || c.status === "paused" || c.status === "completed") {
    actions = [report()];
  }

  const dialogs: Record<DialogKey, { icon: Icon; destructive?: boolean; prompt?: TextPrompt; onConfirm: (text: string) => void }> = {
    approve: { icon: IconSend, onConfirm: () => run("requestApproval", t("toast.submitted")) },
    reject: {
      icon: IconX,
      destructive: true,
      prompt: { label: t("dialog.reject.label"), help: t("dialog.reject.help"), max: 200, required: true },
      onConfirm: (reason) => run("reject", t("toast.rejected"), reason),
    },
    delete: {
      icon: IconTrash,
      destructive: true,
      onConfirm: () => {
        router.push("/campaigns");
        remove(c.id);
        toast(t("toast.deleted"));
      },
    },
    revision: {
      icon: IconSparkles,
      prompt: { label: t("dialog.revision.label"), help: t("dialog.revision.help"), max: 300 },
      onConfirm: () => {
        run("requestRevision", t("toast.revision"));
        router.push("/campaigns");
      },
    },
    newVersion: {
      icon: IconSparkles,
      prompt: { label: t("dialog.newVersion.label"), help: t("dialog.newVersion.help"), max: 300 },
      onConfirm: () => {
        run("requestNewVersion", t("toast.newVersion"));
        router.push("/campaigns");
      },
    },
    stop: { icon: IconPlayerStop, destructive: true, onConfirm: () => run("stop", t("toast.stopped")) },
    archive: { icon: IconArchive, onConfirm: () => run("archive", t("toast.archived")) },
    reactivate: {
      icon: IconRefresh,
      onConfirm: () => {
        if (reactivateMode === "now") run("reactivate", t("toast.reactivated"));
        else setPreparing(true);
      },
    },
  };

  const facts: [string, React.ReactNode][] = [
    [t("segment"), <SegmentBadge key="s" id={c.segment} />],
    [t("customers"), <Fact key="c" icon={IconUsers}>{formatNumber(c.customers, "en")}</Fact>],
    [t("goal"), <Fact key="g" icon={IconSend}>{goalLabel(c.goal)}</Fact>],
    [t("estimatedCost"), <Fact key="e" icon={IconCash}>Rp {formatNumber(c.estimatedCost, "en")}</Fact>],
  ];
  const note = ["metaReview", "scheduled", "active", "paused", "completed", "archived"].includes(c.status) ? (c.status as "active") : null;

  return (
    <div className="flex flex-col gap-4">
      <article className="flex flex-col gap-4 rounded-2xl border bg-background p-4 md:p-6">
        <Link href={backHref} className="flex items-center gap-2 self-start text-2xs text-muted-foreground hover:text-foreground">
          <IconArrowLeft className="size-4" aria-hidden />
          {t(`back.${origin}`)}
        </Link>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <IconMessageCircle className="size-5 text-brand" aria-hidden />
              <h1 className="text-xl font-semibold">{c.profile}</h1>
              <StatusPill status={c.status} />
            </div>
            <p className="text-xs text-muted-foreground">{c.objective}</p>
          </div>
          <div className="flex flex-wrap gap-2">{actions}</div>
        </div>
        <dl className="flex flex-wrap gap-x-10 gap-y-3">
          {facts.map(([label, value]) => (
            <div key={label} className="space-y-1">
              <dt className="text-2xs text-muted-foreground">{label}</dt>
              <dd className="text-xs">{value}</dd>
            </div>
          ))}
        </dl>

        {c.status === "rejected" && c.rejection && (
          <div className="flex gap-2 rounded-lg border border-[#fca5a5] bg-[#fef2f2] p-3 text-xs">
            <IconAlertCircle className="size-4 shrink-0 text-[#b91c1c]" aria-hidden />
            <div className="space-y-0.5">
              <p className="font-semibold text-[#b91c1c]">{t(`rejected.${c.rejection.by}.title`)}</p>
              {c.rejection.reason && <p className="wrap-break-word">{t("rejected.reason", { reason: c.rejection.reason })}</p>}
              <p className="text-2xs text-muted-foreground">{t(`rejected.${c.rejection.by}.body`)}</p>
            </div>
          </div>
        )}
        {note && (
          <div className="flex gap-2 rounded-lg bg-muted p-3 text-xs">
            <IconInfoCircle className="size-4 shrink-0 text-muted-foreground" aria-hidden />
            <div>
              <p className="font-medium">{t(`note.${note}.title`)}</p>
              <p className="text-2xs text-muted-foreground">{t(`note.${note}.body`)}</p>
            </div>
          </div>
        )}

        {draft ? (
          <div className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:items-start">
            <MessageEditor draft={draft} profile={c.profile} onChange={setDraft} />
            <MessagePreview message={draft.message} />
          </div>
        ) : (
          <>
            {sent && <MessageFunnel title={t("dataMessage")} stats={c.stats} total={c.customers} />}
            <div className="grid gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
              <ScheduleSummary days={c.sendAfterDays} time={c.sendTime} />
              <MessagePreview message={c.message} />
            </div>
          </>
        )}

        {!draft && c.status === "draft" && reviewer && (
          <Footer text={t("rejectHint")}>{button(t("reject"), IconX, () => setDialog("reject"), "text-destructive")}</Footer>
        )}
        {!draft && c.status === "rejected" && write && (
          <Footer text={t("deleteHint")}>{button(t("deleteDraft"), IconTrash, () => setDialog("delete"), "text-destructive")}</Footer>
        )}
      </article>

      <DemoControls campaign={c} onRun={run} />

      {dialog && (
        <ConfirmDialog
          open
          onOpenChange={(open) => !open && setDialog(null)}
          title={t(`dialog.${dialog}.title`)}
          description={t(`dialog.${dialog}.body`, { name: c.profile })}
          confirmLabel={
            dialog === "reactivate" ? t(`dialog.reactivate.${reactivateMode}Confirm`) : t(`dialog.${dialog}.confirm`)
          }
          {...dialogs[dialog]}
        >
          {dialog === "reactivate" && (
            <fieldset className="space-y-2">
              <legend className="sr-only">{t("dialog.reactivate.title")}</legend>
              {(["now", "edit"] as const).map((mode) => (
                <label key={mode} className="flex cursor-pointer gap-3 rounded-lg border p-3 has-checked:border-brand has-checked:bg-[#f3fcfb]">
                  <input type="radio" name="reactivate" checked={reactivateMode === mode} onChange={() => setReactivateMode(mode)} className="mt-1 accent-brand" />
                  <span>
                    <span className="block text-xs font-medium">{t(`dialog.reactivate.${mode}Title`)}</span>
                    <span className="block text-2xs text-muted-foreground">{t(`dialog.reactivate.${mode}Body`)}</span>
                  </span>
                </label>
              ))}
            </fieldset>
          )}
        </ConfirmDialog>
      )}
    </div>
  );
}

function Fact({ icon: Icon, children }: { icon: Icon; children: React.ReactNode }) {
  return (
    <span className="flex items-center gap-1.5">
      <Icon className="size-4" aria-hidden />
      {children}
    </span>
  );
}

function Footer({ text, children }: { text: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-end gap-3 border-t pt-4">
      <p className="text-2xs text-muted-foreground">{text}</p>
      {children}
    </div>
  );
}

/** Menggantikan kejadian yang sebenarnya datang dari Meta atau penjadwal di BE, untuk demo. */
function DemoControls({ campaign, onRun }: { campaign: Campaign; onRun: (action: CampaignAction, message: string) => void }) {
  const t = useTranslations("CampaignDetail.demo");
  const options: { action: CampaignAction; label: string; message: string }[] =
    campaign.status === "metaReview"
      ? [
          { action: "metaApprove", label: t("metaApprove"), message: t("approved") },
          { action: "metaReject", label: t("metaReject"), message: t("declined") },
        ]
      : campaign.status === "scheduled"
        ? [{ action: "start", label: t("start"), message: t("started") }]
        : [];
  if (options.length === 0) return null;

  return (
    <aside aria-label={t("title")} className="flex flex-wrap items-center gap-3 rounded-xl border border-dashed bg-background p-3">
      <p className="flex-1 basis-56 text-2xs text-muted-foreground">
        <strong className="text-foreground">{t("title")}.</strong> {t("body")}
      </p>
      {options.map((o) => (
        <Button key={o.action} type="button" variant="outline" size="sm" className="text-xs" onClick={() => onRun(o.action, o.message)}>
          {o.label}
        </Button>
      ))}
    </aside>
  );
}
