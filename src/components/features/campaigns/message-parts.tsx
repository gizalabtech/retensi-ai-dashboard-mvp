"use client";

import { useId, useRef } from "react";
import { useTranslations } from "next-intl";
import { IconCalendarTime, IconClock, IconMessage2, IconMinus, IconPlus } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const VARIABLES = ["{{CustomerName}}", "{product}", "{last_purchase}", "{store}"];

export function formatSendTime(time: string) {
  const [h, m] = time.split(":").map(Number);
  return `${String(h % 12 || 12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

export function MessagePreview({ message }: { message: string }) {
  const t = useTranslations("CampaignDetail");
  return (
    <section className="space-y-2">
      <h3 className="text-sm font-semibold">{t("preview")}</h3>
      <div className="rounded-xl bg-[#efeae2] p-3">
        <p className="rounded-lg bg-[#d9fdd3] p-3 text-xs whitespace-pre-wrap wrap-break-word">{message}</p>
      </div>
    </section>
  );
}

export function ScheduleSummary({ days, time }: { days: number; time: string }) {
  const t = useTranslations("CampaignDetail");
  return (
    <section className="space-y-2">
      <h3 className="text-sm font-semibold">{t("scheduleTitle")}</h3>
      <dl className="space-y-1 rounded-xl border p-4 text-xs">
        <dt className="text-muted-foreground">{t("countDays")}</dt>
        <dd className="flex items-center gap-2 pb-2">
          <IconCalendarTime className="size-4 text-brand" aria-hidden />
          {t("afterTransactions", { days })}
        </dd>
        <dt className="text-muted-foreground">{t("timeSent")}</dt>
        <dd className="flex items-center gap-2">
          <IconClock className="size-4 text-brand" aria-hidden />
          {formatSendTime(time)}
        </dd>
      </dl>
    </section>
  );
}

export interface Draft {
  message: string;
  days: string;
  hour: string;
  minute: string;
  period: "AM" | "PM";
}

export function toDraft(message: string, days: number, time: string): Draft {
  const [h, m] = time.split(":").map(Number);
  return {
    message,
    days: String(days),
    hour: String(h % 12 || 12).padStart(2, "0"),
    minute: String(m).padStart(2, "0"),
    period: h < 12 ? "AM" : "PM",
  };
}

export function draftErrors(d: Draft) {
  const inRange = (v: string, min: number, max: number) => /^\d+$/.test(v) && Number(v) >= min && Number(v) <= max;
  return [
    !d.message.trim() && "message",
    !inRange(d.days, 0, 365) && "days",
    !(inRange(d.hour, 1, 12) && inRange(d.minute, 0, 59)) && "time",
  ].filter((v): v is string => Boolean(v));
}

export function fromDraft(d: Draft) {
  const hour = (Number(d.hour) % 12) + (d.period === "PM" ? 12 : 0);
  return {
    message: d.message.trim(),
    sendAfterDays: Number(d.days),
    sendTime: `${String(hour).padStart(2, "0")}:${d.minute.padStart(2, "0")}`,
  };
}

export function MessageEditor({ draft, profile, onChange }: { draft: Draft; profile: string; onChange: (d: Draft) => void }) {
  const t = useTranslations("CampaignDetail");
  const textRef = useRef<HTMLTextAreaElement>(null);
  const messageId = useId();
  const daysId = useId();
  const errors = draftErrors(draft);
  const set = (patch: Partial<Draft>) => onChange({ ...draft, ...patch });
  const digits = (v: string, max: number) => v.replace(/\D/g, "").slice(0, max);

  function insert(variable: string) {
    const el = textRef.current;
    const start = el?.selectionStart ?? draft.message.length;
    const end = el?.selectionEnd ?? start;
    set({ message: draft.message.slice(0, start) + variable + draft.message.slice(end) });
    requestAnimationFrame(() => {
      el?.focus();
      el?.setSelectionRange(start + variable.length, start + variable.length);
    });
  }

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <h3 className="text-sm font-semibold">{t("editTitle")}</h3>
      <div className="space-y-3 rounded-xl border p-4">
        <p className="flex items-center gap-2 text-xs font-medium">
          <IconMessage2 className="size-4 text-brand" aria-hidden />
          {t("messageText")}
        </p>
        <div className="space-y-1">
          <div className="flex justify-between text-2xs">
            <label htmlFor={messageId}>{t("messageText")}</label>
            <span className="text-muted-foreground tabular-nums">{t("chars", { count: draft.message.length })}</span>
          </div>
          <textarea
            id={messageId}
            ref={textRef}
            rows={6}
            maxLength={1024}
            value={draft.message}
            aria-invalid={errors.includes("message")}
            className="w-full rounded-lg border border-input bg-background p-3 text-xs outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive"
            onChange={(e) => set({ message: e.target.value })}
          />
          {errors.includes("message") && <p className="text-2xs text-destructive">{t("messageRequired")}</p>}
        </div>
        <div className="space-y-1.5">
          <p className="text-2xs">{t("insertVariable")}</p>
          <div className="flex flex-wrap gap-2">
            {VARIABLES.map((v) => (
              <button key={v} type="button" onClick={() => insert(v)} className="rounded-full bg-muted px-3 py-1 text-2xs hover:bg-accent">
                {v}
              </button>
            ))}
          </div>
        </div>
        <p className="text-center text-2xs text-muted-foreground">{t("editNote", { name: profile })}</p>
      </div>

      <div className="space-y-3 rounded-xl border p-4">
        <p className="flex items-center gap-2 text-xs font-medium">
          <IconCalendarTime className="size-4 text-brand" aria-hidden />
          {t("scheduleTitle")}
        </p>
        <div className="flex flex-wrap items-start gap-4">
          <div className="space-y-1">
            <label htmlFor={daysId} className="text-2xs">
              {t("countDays")}
            </label>
            <div className="flex items-center gap-1">
              <Input
                id={daysId}
                inputMode="numeric"
                value={draft.days}
                aria-invalid={errors.includes("days")}
                className="h-10 w-24 text-xs md:text-xs"
                onChange={(e) => set({ days: digits(e.target.value, 3) })}
              />
              <Button type="button" variant="outline" size="icon" aria-label={t("lessDays")} onClick={() => set({ days: String(Math.max(0, Number(draft.days) - 1)) })}>
                <IconMinus />
              </Button>
              <Button type="button" variant="outline" size="icon" aria-label={t("moreDays")} onClick={() => set({ days: String(Math.min(365, Number(draft.days) + 1)) })}>
                <IconPlus />
              </Button>
            </div>
            <p className="max-w-56 text-2xs text-muted-foreground">{t("daysHelp")}</p>
          </div>
          <div className="space-y-1">
            <p className="text-2xs">{t("timeSent")}</p>
            <div className="flex items-center gap-1">
              <Input inputMode="numeric" aria-label={t("hour")} aria-invalid={errors.includes("time")} value={draft.hour} className="h-10 w-14 text-center text-xs md:text-xs" onChange={(e) => set({ hour: digits(e.target.value, 2) })} />
              <span aria-hidden>:</span>
              <Input inputMode="numeric" aria-label={t("minute")} aria-invalid={errors.includes("time")} value={draft.minute} className="h-10 w-14 text-center text-xs md:text-xs" onChange={(e) => set({ minute: digits(e.target.value, 2) })} />
              <Select value={draft.period} onValueChange={(v) => set({ period: v as Draft["period"] })}>
                <SelectTrigger aria-label={t("amPm")} className="text-xs data-[size=default]:h-10">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent position="popper">
                  <SelectItem value="AM">AM</SelectItem>
                  <SelectItem value="PM">PM</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <p className="text-2xs text-muted-foreground">{t("timeHelp")}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
