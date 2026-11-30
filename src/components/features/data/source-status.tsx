"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  IconAlertCircle,
  IconCheck,
  IconClock,
  IconDatabase,
  IconDownload,
  IconPhone,
  IconReceipt,
  IconRefresh,
  IconUpload,
} from "@tabler/icons-react";
import { Pill, type Tone } from "@/components/shared/badges";
import { toast } from "@/components/shared/toast";
import { Button } from "@/components/ui/button";
import { UPLOAD_EXTENSIONS, UPLOAD_MAX_BYTES } from "@/data/data-sources";
import { cn } from "@/lib/utils";

export const SOURCE_STATES = [
  "posConnected",
  "posFailed",
  "empty",
  "upToDate",
  "stale",
  "uploading",
  "uploaded",
  "uploadFailed",
] as const;
export type SourceState = (typeof SOURCE_STATES)[number];

const PILL: Record<SourceState, Tone> = {
  posConnected: "success",
  posFailed: "danger",
  empty: "neutral",
  upToDate: "success",
  stale: "warning",
  uploading: "info",
  uploaded: "success",
  uploadFailed: "danger",
};

const BANNER: Partial<Record<SourceState, { tone: string; icon: typeof IconCheck }>> = {
  stale: { tone: "border-[#fdba74] bg-[#fff7ed] text-[#c2410c]", icon: IconClock },
  uploaded: { tone: "border-[#86efac] bg-[#f0fdf4] text-[#15803d]", icon: IconCheck },
  uploadFailed: { tone: "border-[#fca5a5] bg-[#fef2f2] text-[#b91c1c]", icon: IconAlertCircle },
};

const supported = (file: File) =>
  UPLOAD_EXTENSIONS.some((e) => file.name.toLowerCase().endsWith(e)) && file.size <= UPLOAD_MAX_BYTES;

/**
 * Kartu status sumber data di Data Transactions. Sinkronisasi dan upload masih simulasi;
 * status sebenarnya nanti berasal dari BE.
 */
export function SourceStatus({
  state,
  posName,
  onStateChange,
  onExport,
}: {
  state: SourceState;
  posName: string;
  onStateChange: (state: SourceState) => void;
  onExport: () => void;
}) {
  const t = useTranslations("SourceStatus");
  const inputRef = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [fileName, setFileName] = useState("");
  const isPos = state === "posConnected" || state === "posFailed";
  const banner = BANNER[state];

  useEffect(() => () => void (timer.current && clearTimeout(timer.current)), []);

  const later = (fn: () => void) => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(fn, 1500);
  };

  function upload(file: File) {
    setFileName(file.name);
    if (!supported(file)) {
      onStateChange("uploadFailed");
      return;
    }
    onStateChange("uploading");
    later(() => onStateChange("uploaded"));
  }

  const Icon = isPos ? IconDatabase : IconReceipt;

  return (
    <section aria-label={t("label")} className="space-y-3 rounded-xl border bg-background p-4">
      <div className="flex flex-wrap items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-lg bg-[#f3fcfb] text-brand">
          <Icon className="size-5" aria-hidden />
        </span>
        <div className="min-w-0 flex-1 basis-56">
          <p className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            {isPos ? posName : t("myTransactions")}
            <Pill tone={PILL[state]}>{t(`${state}.badge`)}</Pill>
          </p>
          <p className="text-2xs text-muted-foreground">{t(`${state}.detail`, { file: fileName || t("sampleFile") })}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {state === "posFailed" && (
            <Button
              size="sm"
              className="bg-brand text-xs text-brand-foreground hover:bg-brand-dark"
              onClick={() =>
                later(() => {
                  onStateChange("posConnected");
                  toast(t("synced"));
                })
              }
            >
              <IconRefresh />
              {t("retry")}
            </Button>
          )}
          {!isPos && (
            <Button
              size="sm"
              disabled={state === "uploading"}
              className="bg-brand text-xs text-brand-foreground hover:bg-brand-dark"
              onClick={() => inputRef.current?.click()}
            >
              <IconUpload />
              {t("upload")}
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            className="text-xs"
            disabled={state === "empty" || state === "uploading"}
            onClick={onExport}
          >
            <IconDownload />
            {t("export")}
          </Button>
          {/* Kanal kontak belum ditentukan. */}
          <Button variant="outline" size="sm" className="text-xs" aria-disabled="true" title={t("comingSoon")}>
            <IconPhone />
            {t("contact")}
          </Button>
        </div>
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          accept={UPLOAD_EXTENSIONS.join(",")}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) upload(file);
            e.target.value = "";
          }}
        />
      </div>
      {banner && (
        <div className={cn("flex flex-wrap items-center gap-2 rounded-lg border px-3 py-2.5 text-2xs", banner.tone)}>
          <banner.icon className="size-4 shrink-0" aria-hidden />
          <p className="min-w-0 flex-1 basis-48">{t(`${state as "stale"}.banner`)}</p>
          {state !== "stale" && (
            <button type="button" className="font-medium underline" onClick={() => onStateChange("upToDate")}>
              {t("dismiss")}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
