"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Link } from "@/i18n/navigation";
import type { SetupStepKey } from "@/lib/setup-steps";
import { SetupProgress } from "./setup-progress";

/** Layout fokus onboarding: logo di tengah, konten di kiri, progres di kanan. */
export function SetupShell({ step, children }: { step: SetupStepKey; children: React.ReactNode }) {
  const t = useTranslations("Setup");

  return (
    <TooltipProvider>
      <div className="min-h-svh bg-sidebar pb-8">
        <header className="flex h-16 items-center justify-center">
          <Link href="/overview" aria-label="Retensi AI">
            <Image src="/logo-retensi.svg" alt="" width={129} height={24} priority />
          </Link>
        </header>
        <main className="mx-auto mt-8 flex max-w-7xl flex-col gap-6 px-4 md:px-5">
          <div className="space-y-1">
            <h1 className="text-2xl font-semibold">{t("title")}</h1>
            <p className="text-xs text-muted-foreground">{t("subtitle")}</p>
          </div>
          <div className="flex flex-col-reverse gap-6 lg:flex-row lg:items-start">
            <div className="min-w-0 flex-1">{children}</div>
            <SetupProgress current={step} />
          </div>
        </main>
      </div>
    </TooltipProvider>
  );
}
