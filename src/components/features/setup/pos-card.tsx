"use client";

import { useTranslations } from "next-intl";
import { IconCheck, IconDatabase, IconUnlink } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function PosCard({
  name,
  available,
  connected,
  onConnect,
  onDisconnect,
}: {
  name: string;
  available: boolean;
  connected: boolean;
  onConnect: () => void;
  onDisconnect: () => void;
}) {
  const t = useTranslations("ConnectData");

  return (
    <li
      className={cn(
        "flex flex-col gap-3 rounded-xl border-2 p-4",
        connected || available ? "border-brand-light bg-[#f3fcfb]" : "bg-sidebar",
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <h4 className="flex items-center gap-2 text-sm font-semibold">
          <span className="flex size-8 items-center justify-center rounded-lg bg-[#f3fcfb] text-brand">
            <IconDatabase className="size-4.5" aria-hidden />
          </span>
          {name}
        </h4>
        <span
          className={cn(
            "rounded-full px-2 py-0.5 text-2xs",
            connected ? "bg-[#f0fdf4] text-[#15803d]" : "bg-[#fff7ed] text-[#c2410c]",
          )}
        >
          {connected ? t("connected") : t("notConnected")}
        </span>
      </div>
      <p className="flex-1 text-xs text-muted-foreground">{t("posBody", { name })}</p>
      {connected ? (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 rounded-lg bg-[#f0fdf4] px-2.5 py-1.5 text-2xs font-medium text-[#15803d]">
            <IconCheck className="size-3.5" aria-hidden />
            {t("activeConnected")}
          </span>
          <Button variant="outline" size="sm" className="text-xs text-destructive hover:text-destructive" onClick={onDisconnect}>
            <IconUnlink />
            {t("disconnect")}
            <span className="sr-only"> {name}</span>
          </Button>
        </div>
      ) : (
        <Button
          size="sm"
          disabled={!available}
          title={available ? undefined : t("unavailable")}
          className="self-end bg-brand text-xs text-brand-foreground hover:bg-brand-dark"
          onClick={onConnect}
        >
          <IconDatabase />
          {t("connect")}
          <span className="sr-only"> {name}</span>
        </Button>
      )}
    </li>
  );
}
