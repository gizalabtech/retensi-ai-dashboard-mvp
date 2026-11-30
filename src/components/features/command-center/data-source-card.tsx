"use client";

import { useTranslations } from "next-intl";
import { IconCircleCheck, IconDatabase } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { POS_PROVIDERS } from "@/data/data-sources";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { useDataSourceStore } from "@/store/data-source";
import { useSetupProgress } from "@/store/onboarding";

/** Pintu masuk "Connect your data" dari Command Center. */
export function DataSourceCard() {
  const t = useTranslations("DataSourceCard");
  // Juga memulihkan status sumber data dari browser.
  const { resumeHref, isFinished, completed } = useSetupProgress();
  const connectedPos = useDataSourceStore((s) => s.connectedPos);
  const files = useDataSourceStore((s) => s.files);

  const sources = [
    ...POS_PROVIDERS.filter((p) => connectedPos.includes(p.id)).map((p) => p.name),
    ...files.map((f) => f.name),
  ];
  const connected = sources.length > 0;
  // Sumber data sudah ada tetapi setup belum rampung: arahkan untuk melanjutkan.
  const unfinished = connected && !isFinished && completed.includes("connectData");
  const Icon = connected ? IconCircleCheck : IconDatabase;

  return (
    <section
      aria-labelledby="data-source-title"
      className={cn(
        "flex flex-wrap items-center gap-4 rounded-lg border p-4 shadow-xs",
        connected ? "border-line bg-background" : "border-brand-light bg-[#f3fcfb]",
      )}
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-line bg-background text-brand">
        <Icon className="size-5" aria-hidden />
      </span>
      <div className="min-w-0 flex-1 basis-60">
        <h2 id="data-source-title" className="text-xs font-semibold text-heading">
          {connected ? t("connectedTitle") : t("emptyTitle")}
        </h2>
        <p className="text-xs text-subtle wrap-break-word">
          {connected ? t("connectedBody", { sources: sources.join(", ") }) : t("emptyBody")}
        </p>
      </div>
      <Button
        asChild
        size="sm"
        variant={connected ? "outline" : "default"}
        className={cn("text-xs", !connected && "bg-brand text-brand-foreground hover:bg-brand-dark")}
      >
        <Link href={connected && !unfinished ? "/setup/connect-data" : resumeHref}>
          {unfinished ? t("continueSetup") : connected ? t("manage") : t("connect")}
        </Link>
      </Button>
    </section>
  );
}
