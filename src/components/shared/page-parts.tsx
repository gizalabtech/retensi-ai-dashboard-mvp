"use client";

import { useId, useState } from "react";
import { useTranslations } from "next-intl";
import { IconArrowLeft, IconCheck, IconX } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { useWorkspace } from "@/store/workspace";

/** Judul halaman dashboard dengan nama workspace di bawahnya. */
export function PageTitle({ title, actions }: { title: string; actions?: React.ReactNode }) {
  const t = useTranslations("CommandCenter");
  const { business } = useWorkspace();
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        <p className="text-xs text-subtle">{t("workspace", { brand: business.name })}</p>
      </div>
      {actions}
    </div>
  );
}

/** Kartu edit sesuai desain: tautan kembali, judul, serta Cancel dan Save di kanan atas. */
export function EditCard({
  title,
  backLabel,
  errorCount,
  onCancel,
  onSave,
  children,
}: {
  title: string;
  backLabel: string;
  errorCount: number;
  onCancel: () => void;
  onSave: () => void;
  children: (showErrors: boolean) => React.ReactNode;
}) {
  const t = useTranslations("Common");
  const ts = useTranslations("Setup");
  const [attempted, setAttempted] = useState(false);
  const id = useId();
  const show = attempted && errorCount > 0;

  return (
    <form
      noValidate
      aria-labelledby={id}
      className="flex flex-col gap-4 rounded-2xl border bg-background p-4 md:p-6"
      onSubmit={(e) => {
        e.preventDefault();
        if (errorCount === 0) onSave();
        else setAttempted(true);
      }}
    >
      <button type="button" onClick={onCancel} className="flex items-center gap-2 self-start text-2xs text-muted-foreground hover:text-foreground">
        <IconArrowLeft className="size-4" aria-hidden />
        {backLabel}
      </button>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id={id} className="text-lg font-semibold">
          {title}
        </h2>
        <div className="flex gap-2">
          <Button type="button" variant="outline" size="sm" className="text-xs text-destructive" onClick={onCancel}>
            <IconX />
            {t("cancel")}
          </Button>
          <Button type="submit" size="sm" className="bg-brand text-xs text-brand-foreground hover:bg-brand-dark">
            <IconCheck />
            {t("save")}
          </Button>
        </div>
      </div>
      {show && (
        <p role="alert" className="text-xs text-destructive">
          {ts("fixErrors")}
        </p>
      )}
      {children(show)}
    </form>
  );
}
