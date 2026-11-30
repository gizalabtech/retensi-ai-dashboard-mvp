"use client";

import { useId, useState } from "react";
import { useTranslations } from "next-intl";
import type { Icon } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export interface TextPrompt {
  label: string;
  help: string;
  max: number;
  required?: boolean;
}

interface BodyProps {
  icon: Icon;
  title: string;
  description: string;
  confirmLabel: string;
  destructive?: boolean;
  prompt?: TextPrompt;
  children?: React.ReactNode;
  onOpenChange: (open: boolean) => void;
  onConfirm: (text: string) => void;
}

/** Dialog konfirmasi sesuai desain; opsional dengan satu isian teks (alasan / arahan AI). */
export function ConfirmDialog({ open, ...props }: BodyProps & { open: boolean }) {
  return (
    <Dialog open={open} onOpenChange={props.onOpenChange}>
      {/* Isi dialog di-mount ulang tiap dibuka, jadi isian selalu mulai kosong. */}
      <DialogContent>
        <Body {...props} />
      </DialogContent>
    </Dialog>
  );
}

function Body({
  icon: Icon,
  title,
  description,
  confirmLabel,
  destructive,
  prompt,
  children,
  onOpenChange,
  onConfirm,
}: BodyProps) {
  const t = useTranslations("Common");
  const [text, setText] = useState("");
  const id = useId();
  const blocked = Boolean(prompt?.required && !text.trim());

  return (
    <form
      className="flex flex-col gap-3"
      onSubmit={(e) => {
        e.preventDefault();
        if (blocked) return;
        onOpenChange(false);
        onConfirm(text.trim());
      }}
    >
      <span
        className={cn(
          "flex size-9 items-center justify-center rounded-lg",
          destructive ? "bg-destructive/10 text-destructive" : "bg-[#f3fcfb] text-brand",
        )}
      >
        <Icon className="size-4.5" aria-hidden />
      </span>
      <DialogTitle>{title}</DialogTitle>
      <DialogDescription>{description}</DialogDescription>
      {prompt && (
        <div className="space-y-1">
          <div className="flex justify-between gap-2 text-2xs">
            <label htmlFor={id} className="font-medium">
              {prompt.label}
            </label>
            <span className="text-muted-foreground tabular-nums">
              {text.length}/{prompt.max}
            </span>
          </div>
          <Input
            id={id}
            value={text}
            maxLength={prompt.max}
            required={prompt.required}
            className="h-10 text-xs md:text-xs"
            onChange={(e) => setText(e.target.value)}
          />
          <p className="text-2xs text-muted-foreground">{prompt.help}</p>
        </div>
      )}
      {children}
      <div className="flex justify-end gap-2 pt-1">
        <DialogClose asChild>
          <Button type="button" variant="outline" size="sm" className="text-xs">
            {t("cancel")}
          </Button>
        </DialogClose>
        <Button
          type="submit"
          size="sm"
          disabled={blocked}
          className={cn(
            "text-xs",
            destructive
              ? "bg-[#dc2626] text-white hover:bg-[#b91c1c]"
              : "bg-brand text-brand-foreground hover:bg-brand-dark",
          )}
        >
          {confirmLabel}
        </Button>
      </div>
    </form>
  );
}
