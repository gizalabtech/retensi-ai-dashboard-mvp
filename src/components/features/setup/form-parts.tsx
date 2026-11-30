"use client";

import { useId, useState } from "react";
import { useTranslations } from "next-intl";
import { IconPlus, IconTrash } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Link, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export const CONTROL_CLASS = "h-11 bg-background px-3 text-xs md:text-xs";

/** Kartu satu langkah: judul, isi form, dan tombol Back/Next. Next hanya lanjut bila isian valid. */
export function StepForm({
  title,
  description,
  backHref,
  nextHref,
  errorCount,
  errorMessage,
  nextLabel,
  onComplete,
  children,
}: {
  title: string;
  description: string;
  backHref?: string;
  nextHref: string;
  errorCount: number;
  errorMessage?: string;
  nextLabel?: string;
  onComplete: () => void;
  children: (showErrors: boolean) => React.ReactNode;
}) {
  const t = useTranslations("Setup");
  const router = useRouter();
  const [attempted, setAttempted] = useState(false);
  const titleId = useId();
  const showErrors = attempted && errorCount > 0;

  return (
    <form
      noValidate
      aria-labelledby={titleId}
      className="flex flex-col gap-6 rounded-2xl border bg-background p-4 md:p-6"
      onSubmit={(e) => {
        e.preventDefault();
        if (errorCount === 0) {
          onComplete();
          router.push(nextHref);
          return;
        }
        setAttempted(true);
        const form = e.currentTarget;
        // Tunggu render supaya aria-invalid sudah terpasang.
        requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      }}
    >
      <div className="space-y-1 border-b pb-6">
        <h2 id={titleId} className="text-xl font-semibold">
          {title}
        </h2>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>

      {children(showErrors)}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-6">
        {backHref ? (
          <Button variant="outline" asChild>
            <Link href={backHref}>{t("back")}</Link>
          </Button>
        ) : (
          // Langkah pertama tidak punya Back; Cancel kembali ke Overview. Isian tetap tersimpan.
          <Button variant="outline" asChild>
            <Link href="/overview">{t("cancel")}</Link>
          </Button>
        )}
        <div className="ml-auto flex flex-wrap items-center justify-end gap-3">
          {showErrors && (
            <p role="alert" className="text-2xs text-destructive">
              {errorMessage ?? t("fixErrors")}
            </p>
          )}
          <Button type="submit" className="bg-brand text-brand-foreground hover:bg-brand-dark">
            {nextLabel ?? t("next")}
          </Button>
        </div>
      </div>
    </form>
  );
}

export function Field({
  label,
  error,
  className,
  children,
}: {
  label: string;
  error?: string;
  className?: string;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby"?: string }) => React.ReactNode;
}) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <label htmlFor={id} className="text-xs text-muted-foreground">
        {label}
      </label>
      {children({ id, "aria-invalid": Boolean(error), "aria-describedby": error ? errorId : undefined })}
      {error && (
        <p id={errorId} className="text-2xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

export function SelectField({
  label,
  placeholder,
  value,
  options,
  error,
  onChange,
}: {
  label: string;
  placeholder: string;
  value: string;
  options: readonly string[];
  error?: string;
  onChange: (value: string) => void;
}) {
  return (
    <Field label={label} error={error}>
      {(props) => (
        <Select value={value} onValueChange={onChange}>
          <SelectTrigger {...props} className={cn(CONTROL_CLASS, "w-full data-[size=default]:h-11")}>
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
          <SelectContent position="popper">
            {options.map((option) => (
              <SelectItem key={option} value={option} className="py-2 text-xs">
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
    </Field>
  );
}

export interface Column<T> {
  key: keyof T & string;
  label: string;
  placeholder: string;
  /** Teks satuan di dalam input, mis. "days". */
  suffix?: string;
  numeric?: boolean;
  /** Lebar kolom di layar lebar (nilai grid-template-columns). */
  width?: string;
}

/** Tabel input yang barisnya bisa ditambah dan dihapus. */
export function RowList<T extends { id: string }>({
  caption,
  rows,
  columns,
  invalid,
  errorText,
  onChange,
  createRow,
}: {
  caption: string;
  rows: T[];
  columns: Column<T>[];
  /** Kunci field tidak valid berformat `${rowId}.${key}`. */
  invalid: string[];
  errorText: string;
  onChange: (rows: T[]) => void;
  createRow: () => T;
}) {
  const t = useTranslations("Setup");
  const template = columns.map((c) => c.width ?? "minmax(0,1fr)").join(" ");
  const removable = rows.length > 1;
  const style = { "--cols": removable ? `${template} 2.75rem` : template } as React.CSSProperties;

  return (
    <fieldset className="overflow-hidden rounded-xl border">
      <legend className="sr-only">{caption}</legend>
      <div
        aria-hidden
        style={style}
        className="hidden gap-2 border-b bg-muted px-3 py-2.5 text-2xs text-muted-foreground md:grid md:grid-cols-(--cols)"
      >
        {columns.map((c) => (
          <span key={c.key}>{c.label}</span>
        ))}
      </div>
      <div className="flex flex-col gap-2 p-3">
        {rows.map((row, index) => (
          <div key={row.id} style={style} className="grid items-start gap-2 md:grid-cols-(--cols)">
            {columns.map((c) => {
              const bad = invalid.includes(`${row.id}.${c.key}`);
              return (
                <label key={c.key} className="flex flex-col gap-1">
                  <span className="text-2xs text-muted-foreground md:sr-only">
                    {c.label} <span className="sr-only">{index + 1}</span>
                  </span>
                  <span className="relative">
                    <Input
                      value={String(row[c.key])}
                      placeholder={c.placeholder}
                      inputMode={c.numeric ? "numeric" : undefined}
                      aria-invalid={bad}
                      className={cn(CONTROL_CLASS, c.suffix && "pr-14")}
                      onChange={(e) => {
                        const value = c.numeric ? e.target.value.replace(/\D/g, "") : e.target.value;
                        onChange(rows.map((r) => (r.id === row.id ? { ...r, [c.key]: value } : r)));
                      }}
                    />
                    {c.suffix && (
                      <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-2xs text-muted-foreground">
                        {c.suffix}
                      </span>
                    )}
                  </span>
                  {bad && <span className="text-2xs text-destructive">{errorText}</span>}
                </label>
              );
            })}
            {removable && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-11 justify-self-end"
                aria-label={t("removeRow", { number: index + 1 })}
                onClick={() => onChange(rows.filter((r) => r.id !== row.id))}
              >
                <IconTrash className="text-destructive" />
              </Button>
            )}
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-full text-xs text-brand hover:text-brand"
          onClick={() => onChange([...rows, createRow()])}
        >
          <IconPlus />
          {t("add")}
        </Button>
      </div>
    </fieldset>
  );
}
