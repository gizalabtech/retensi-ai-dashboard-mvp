"use client";

import { useTranslations } from "next-intl";
import { IconLock } from "@tabler/icons-react";
import { PlanBadge } from "@/components/plan-badge";
import { Button } from "@/components/ui/button";
import type { Plan } from "@/data/types";
import { Link } from "@/i18n/navigation";
import { planAtLeast } from "@/lib/access";
import { useWorkspace } from "@/store/workspace";

interface LockedSectionProps {
  /** Paket minimum yang membuka section ini. */
  requires: Plan;
  children: React.ReactNode;
  className?: string;
}

/**
 * Menampilkan konten bila paket cukup. Bila tidak: preview blur + badge paket + CTA upgrade.
 * Owner diarahkan ke Settings > Plan; role lain diminta menghubungi Owner.
 */
export function LockedSection({ requires, children, className }: LockedSectionProps) {
  const t = useTranslations("Locked");
  const tp = useTranslations("Plans");
  const { plan, role } = useWorkspace();

  if (planAtLeast(plan, requires)) return <>{children}</>;

  return (
    <div className={`relative isolate overflow-hidden rounded-xl ${className ?? ""}`}>
      <div aria-hidden inert className="pointer-events-none select-none opacity-60 blur-sm">
        {children}
      </div>
      <div className="absolute inset-0 z-10 flex items-center justify-center bg-background/60 p-4">
        <div className="flex max-w-md flex-col items-center gap-3 rounded-xl border bg-card p-6 text-center shadow-sm">
          <span className="flex size-12 items-center justify-center rounded-full bg-muted">
            <IconLock className="size-6" />
          </span>
          <PlanBadge plan={requires} />
          <p className="text-lg font-semibold">{t("title", { plan: tp(requires) })}</p>
          <p className="text-muted-foreground">
            {role === "owner" ? t("ownerBody") : t("memberBody")}
          </p>
          {role === "owner" ? (
            <Button asChild>
              <Link href="/settings/plan">{t("viewPlans")}</Link>
            </Button>
          ) : (
            <Button variant="outline">{t("requestUpgrade")}</Button>
          )}
        </div>
      </div>
    </div>
  );
}
