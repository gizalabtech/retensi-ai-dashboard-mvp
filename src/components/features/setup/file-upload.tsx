"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { IconFileSpreadsheet, IconFileUpload, IconShieldCheck, IconUpload, IconX } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { UPLOAD_EXTENSIONS, UPLOAD_MAX_BYTES } from "@/data/data-sources";
import { localId } from "@/lib/local-id";
import { cn } from "@/lib/utils";
import { useDataSourceStore } from "@/store/data-source";

interface PendingFile {
  id: string;
  name: string;
  size: number;
  progress: number;
}

const formatSize = (bytes: number) =>
  bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

function FileRow({
  name,
  size,
  progress,
  onRemove,
}: {
  name: string;
  size: number;
  progress?: number;
  onRemove: () => void;
}) {
  const t = useTranslations("ConnectData");
  const uploading = progress !== undefined;

  return (
    <li className="rounded-xl border p-3">
      <div className="flex items-center gap-3">
        <IconFileSpreadsheet className="size-5 shrink-0 text-brand" aria-hidden />
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-medium">{name}</p>
          <p className="text-2xs text-muted-foreground">{formatSize(size)}</p>
        </div>
        <Button variant="ghost" size="icon-sm" aria-label={t("remove", { name })} onClick={onRemove}>
          <IconX className="text-destructive" />
        </Button>
      </div>
      {uploading && (
        <div className="mt-2 flex items-center gap-3">
          <div
            role="progressbar"
            aria-label={t("uploading", { name })}
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted"
          >
            <div className="h-full rounded-full bg-brand transition-[width]" style={{ width: `${progress}%` }} />
          </div>
          <span className="text-2xs text-brand tabular-nums">{progress}%</span>
        </div>
      )}
    </li>
  );
}

/** Pilih/seret file transaksi. Progres masih simulasi; BE mengganti dengan upload nyata. */
export function FileUpload() {
  const t = useTranslations("ConnectData");
  const files = useDataSourceStore((s) => s.files);
  const addFile = useDataSourceStore((s) => s.addFile);
  const removeFile = useDataSourceStore((s) => s.removeFile);
  const inputRef = useRef<HTMLInputElement>(null);
  const timers = useRef(new Map<string, ReturnType<typeof setInterval>>());
  const [pending, setPending] = useState<PendingFile[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const active = timers.current;
    return () => active.forEach(clearInterval);
  }, []);

  const stopTimer = (id: string) => {
    clearInterval(timers.current.get(id));
    timers.current.delete(id);
  };

  function startUpload(file: File) {
    const id = localId();
    const entry = { id, name: file.name, size: file.size };
    setPending((list) => [...list, { ...entry, progress: 0 }]);
    let progress = 0;
    timers.current.set(
      id,
      setInterval(() => {
        progress = Math.min(progress + 10, 100);
        if (progress < 100) {
          setPending((list) => list.map((f) => (f.id === id ? { ...f, progress } : f)));
          return;
        }
        stopTimer(id);
        setPending((list) => list.filter((f) => f.id !== id));
        addFile(entry);
      }, 150),
    );
  }

  function handleFiles(list: FileList | null) {
    const rejected: string[] = [];
    for (const file of Array.from(list ?? [])) {
      const name = file.name.toLowerCase();
      if (!UPLOAD_EXTENSIONS.some((ext) => name.endsWith(ext))) {
        rejected.push(t("errorType", { name: file.name }));
      } else if (file.size > UPLOAD_MAX_BYTES) {
        rejected.push(t("errorSize", { name: file.name }));
      } else {
        startUpload(file);
      }
    }
    setErrors(rejected);
  }

  return (
    <div className="space-y-3">
      <h3 className="text-xs font-semibold">{t("uploadHeading")}</h3>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={cn(
          "flex flex-wrap items-center gap-5 rounded-xl border-[1.5px] border-dashed border-brand-light p-5",
          dragging ? "bg-brand-wash" : "bg-[#f3fcfb]",
        )}
      >
        <span className="flex size-14 shrink-0 items-center justify-center rounded-xl border border-brand-light bg-background text-brand">
          <IconUpload className="size-6" aria-hidden />
        </span>
        <div className="flex-1 basis-60 space-y-1">
          <p className="text-sm font-semibold">{t("dropTitle")}</p>
          <p className="text-2xs text-muted-foreground">{t("dropHint")}</p>
          <ul aria-hidden className="flex gap-1.5">
            {UPLOAD_EXTENSIONS.map((ext) => (
              <li key={ext} className="rounded-sm border bg-background px-2 py-0.5 text-[0.6875rem] font-medium text-muted-foreground uppercase">
                {ext}
              </li>
            ))}
          </ul>
        </div>
        <Button variant="brand" size="sm" className="text-xs" onClick={() => inputRef.current?.click()}>
          <IconFileUpload />
          {t("browse")}
        </Button>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept={UPLOAD_EXTENSIONS.join(",")}
          className="hidden"
          onChange={(e) => {
            handleFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </div>
      <p className="flex items-center gap-1.5 text-2xs text-muted-foreground">
        <IconShieldCheck className="size-3.5 shrink-0 text-brand" aria-hidden />
        {t("uploadNote")}
      </p>

      {errors.length > 0 && (
        <ul role="alert" className="space-y-1 rounded-lg bg-destructive/10 p-3 text-xs text-destructive">
          {errors.map((message) => (
            <li key={message}>{message}</li>
          ))}
        </ul>
      )}

      {(pending.length > 0 || files.length > 0) && (
        <ul className="space-y-2">
          {files.map((f) => (
            <FileRow key={f.id} name={f.name} size={f.size} onRemove={() => removeFile(f.id)} />
          ))}
          {pending.map((f) => (
            <FileRow
              key={f.id}
              name={f.name}
              size={f.size}
              progress={f.progress}
              onRemove={() => {
                stopTimer(f.id);
                setPending((list) => list.filter((p) => p.id !== f.id));
              }}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
