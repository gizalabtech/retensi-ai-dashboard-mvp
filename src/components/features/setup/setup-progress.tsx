"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { IconCheck, IconChevronsLeft, IconChevronsRight, IconHelpCircleFilled } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Link } from "@/i18n/navigation";
import { SETUP_STEPS, STEP_ROUTES, type SetupStepKey } from "@/lib/setup-steps";
import { cn } from "@/lib/utils";
import { useSetupProgress } from "@/store/onboarding";

const HINTS: Partial<Record<SetupStepKey, "productLifecycle" | "tieringMatrix">> = {
  productLifecycle: "productLifecycle",
  tieringMatrix: "tieringMatrix",
};

export function SetupProgress({ current }: { current: SetupStepKey }) {
  const t = useTranslations("Setup");
  const { completed } = useSetupProgress();
  const [collapsed, setCollapsed] = useState(false);
  const currentIndex = SETUP_STEPS.indexOf(current);
  const stepLabel = t("stepOf", { current: currentIndex + 1, total: SETUP_STEPS.length });

  return (
    <aside
      aria-label={t("progressTitle")}
      className={cn(
        "flex shrink-0 flex-col gap-4 rounded-2xl border bg-background p-5 shadow-xl",
        collapsed ? "lg:w-19 lg:items-center lg:px-3" : "lg:w-75",
      )}
    >
      <div className="flex items-center gap-2">
        <div className={cn("min-w-0 flex-1", collapsed && "lg:hidden")}>
          <p className="text-sm font-semibold">{t("progressTitle")}</p>
          <p className="text-2xs font-medium text-brand">{stepLabel}</p>
        </div>
        <Button
          variant="secondary"
          size="icon"
          className="hidden size-9 lg:inline-flex"
          aria-expanded={!collapsed}
          aria-label={collapsed ? t("expand") : t("collapse")}
          onClick={() => setCollapsed((v) => !v)}
        >
          {collapsed ? <IconChevronsRight /> : <IconChevronsLeft />}
        </Button>
      </div>

      <div aria-hidden className={cn("h-1.5 overflow-hidden rounded-full bg-border", collapsed && "lg:hidden")}>
        <div
          className="h-full rounded-full bg-linear-to-r from-brand to-brand-light"
          style={{ width: `${((currentIndex + 1) / SETUP_STEPS.length) * 100}%` }}
        />
      </div>

      {/* Di layar kecil daftar disembunyikan; cukup judul dan bar progres. */}
      <ol className="hidden flex-col lg:flex">
        {SETUP_STEPS.map((key, i) => {
          const active = key === current;
          const done = !active && completed.includes(key);
          const hint = HINTS[key];
          const href = STEP_ROUTES[key];
          // Langkah yang sudah selesai bisa dibuka lagi untuk diubah.
          const clickable = done;
          const labelClass = cn(
            "text-xs",
            collapsed && "sr-only",
            active ? "font-semibold" : "font-medium",
            !done && !active && "text-muted-foreground",
          );
          return (
            <li key={key} aria-current={active ? "step" : undefined} className="relative flex items-center gap-3 py-2.5">
              {i < SETUP_STEPS.length - 1 && (
                <span
                  aria-hidden
                  className={cn("absolute top-1/2 left-[11px] h-full w-0.5", done ? "bg-brand" : "bg-border")}
                />
              )}
              <span
                aria-hidden
                className={cn(
                  "relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full text-2xs font-medium",
                  done || active
                    ? "bg-brand text-brand-foreground"
                    : "border-[1.5px] bg-card text-muted-foreground",
                )}
              >
                {done ? <IconCheck className="size-3.5" /> : i + 1}
              </span>
              {clickable ? (
                <Link href={href} className={cn(labelClass, "hover:underline")}>
                  {t(`steps.${key}`)}
                  <span className="sr-only"> ({t("completed")})</span>
                </Link>
              ) : (
                <span className={labelClass}>{t(`steps.${key}`)}</span>
              )}
              {hint && !collapsed && (
                <Tooltip>
                  <TooltipTrigger type="button" aria-label={t(`hints.${hint}`)} className="-ml-1 text-muted-foreground">
                    <IconHelpCircleFilled className="size-3" />
                  </TooltipTrigger>
                  <TooltipContent className="max-w-56">{t(`hints.${hint}`)}</TooltipContent>
                </Tooltip>
              )}
            </li>
          );
        })}
      </ol>
    </aside>
  );
}
