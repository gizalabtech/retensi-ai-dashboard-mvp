"use client";

import { Fragment } from "react";
import { useTranslations } from "next-intl";
import { IconBold, IconChevronDown, IconCode, IconItalic, IconStrikethrough } from "@tabler/icons-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { MESSAGE_VARIABLES } from "@/data/message-variables";
import { cn } from "@/lib/utils";

// Format teks WhatsApp: *tebal*, _miring_, ~coret~, ```monospace```, `kode`, plus variabel {token}.
const INLINE = /(```[^`]+```|`[^`\n]+`|\*[^*\n]+\*|_[^_\n]+_|~[^~\n]+~|\{[a-z_]+\})/g;

function renderInline(line: string) {
  return line.split(INLINE).map((part, i) => {
    if (!part) return null;
    if (part.startsWith("```") && part.endsWith("```") && part.length > 6)
      return <code key={i} className="font-mono">{part.slice(3, -3)}</code>;
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2)
      return <code key={i} className="rounded bg-neutral-100 px-1 font-mono">{part.slice(1, -1)}</code>;
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) return <strong key={i}>{part.slice(1, -1)}</strong>;
    if (part.startsWith("_") && part.endsWith("_") && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
    if (part.startsWith("~") && part.endsWith("~") && part.length > 2) return <s key={i}>{part.slice(1, -1)}</s>;
    if (/^\{[a-z_]+\}$/.test(part))
      return (
        <span key={i} className="rounded bg-brand/10 px-0.5 font-medium text-brand">
          {part}
        </span>
      );
    return <Fragment key={i}>{part}</Fragment>;
  });
}

/** Preview pesan dengan format WhatsApp; variabel disorot supaya mudah dicek sebelum dikirim. */
export function WhatsAppText({ text }: { text: string }) {
  return (
    <div className="text-xs [overflow-wrap:anywhere]">
      {text.split("\n").map((line, i) => {
        if (line.startsWith("> "))
          return (
            <p key={i} className="border-l-2 border-neutral-300 pl-2 text-neutral-600">
              {renderInline(line.slice(2))}
            </p>
          );
        const bullet = /^[-*] /.test(line);
        return (
          <p key={i} className={cn("min-h-5", bullet && "pl-3 -indent-3")}>
            {bullet ? <>• {renderInline(line.slice(2))}</> : renderInline(line)}
          </p>
        );
      })}
    </div>
  );
}

const FORMATS = [
  { id: "bold", marker: "*", icon: IconBold },
  { id: "italic", marker: "_", icon: IconItalic },
  { id: "strike", marker: "~", icon: IconStrikethrough },
  { id: "mono", marker: "```", icon: IconCode },
] as const;

/**
 * Toolbar saat mengedit pesan: tombol format membungkus teks terpilih dengan penanda WhatsApp,
 * chip variabel menyisipkan `{token}` di posisi kursor.
 */
export function FormatToolbar({ onWrap, onInsert }: { onWrap: (marker: string) => void; onInsert: (token: string) => void }) {
  const t = useTranslations("Journeys");
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <div role="toolbar" aria-label={t("formatToolbar")} className="flex gap-0.5 rounded-lg border bg-card p-0.5">
        {FORMATS.map(({ id, marker, icon: Icon }) => (
          <button
            key={id}
            type="button"
            // Jangan ambil fokus dari textarea supaya seleksi teks tetap ada.
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => onWrap(marker)}
            aria-label={t(`format.${id}`)}
            title={t(`format.${id}`)}
            className="flex size-7 items-center justify-center rounded-md outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Icon className="size-4" aria-hidden />
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-2xs text-muted-foreground">{t("insertVariable")}</span>
        {MESSAGE_VARIABLES.map((v) => (
          <button
            key={v.token}
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => onInsert(`{${v.token}}`)}
            title={t(`variable.${v.token}`)}
            className="rounded-md border bg-card px-1.5 py-0.5 font-mono text-2xs outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
          >
            {`{${v.token}}`}
          </button>
        ))}
      </div>
    </div>
  );
}

const GUIDE_FORMATS = [
  { id: "bold", syntax: "*text*", result: <strong>text</strong> },
  { id: "italic", syntax: "_text_", result: <em>text</em> },
  { id: "strike", syntax: "~text~", result: <s>text</s> },
  { id: "mono", syntax: "```text```", result: <code className="font-mono">text</code> },
  { id: "list", syntax: "- text", result: <>• text</> },
  { id: "quote", syntax: "> text", result: <span className="border-l-2 pl-2">text</span> },
] as const;

/** Panduan ringkas (bisa dibuka-tutup): format teks WhatsApp dan variabel customer yang tersedia. */
export function MessageGuide() {
  const t = useTranslations("Journeys");
  return (
    <Collapsible className="rounded-[10px] border">
      <CollapsibleTrigger className="group flex w-full items-center gap-2 rounded-[10px] px-3 py-2 text-left text-2xs font-medium outline-none hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring">
        <span className="flex-1">{t("guideTitle")}</span>
        <IconChevronDown className="size-4 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" aria-hidden />
      </CollapsibleTrigger>
      <CollapsibleContent className="grid gap-4 border-t px-3 py-3 @2xl/drawer:grid-cols-2 @4xl/main:grid-cols-2">
        <div className="space-y-2">
          <p className="text-2xs font-medium text-muted-foreground">{t("guideFormatting")}</p>
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-2xs">
            {GUIDE_FORMATS.map((f) => (
              <Fragment key={f.id}>
                <dt>
                  <code className="rounded bg-muted px-1 py-0.5 font-mono">{f.syntax}</code>
                </dt>
                <dd className="flex items-center gap-1.5">
                  <span className="text-muted-foreground">{t(`format.${f.id}`)}:</span> {f.result}
                </dd>
              </Fragment>
            ))}
          </dl>
        </div>
        <div className="space-y-2">
          <p className="text-2xs font-medium text-muted-foreground">{t("guideVariables")}</p>
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-2xs">
            {MESSAGE_VARIABLES.map((v) => (
              <Fragment key={v.token}>
                <dt>
                  <code className="rounded bg-brand/10 px-1 py-0.5 font-mono text-brand">{`{${v.token}}`}</code>
                </dt>
                <dd>
                  {t(`variable.${v.token}`)} <span className="text-muted-foreground">({t("guideExample", { value: v.example })})</span>
                </dd>
              </Fragment>
            ))}
          </dl>
          <p className="text-2xs text-muted-foreground">{t("guideVariablesHint")}</p>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
