"use client";

import { useTranslations } from "next-intl";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Plan, Role } from "@/data/types";
import { PLAN_ORDER, ROLES } from "@/lib/access";
import { useWorkspace, useWorkspaceStore } from "@/store/workspace";

/** Simulasi role & paket untuk demo gating; bukan fitur produk. */
export function DemoMenu() {
  const t = useTranslations("Demo");
  const tr = useTranslations("Roles");
  const tp = useTranslations("Plans");
  const { role, plan, isDemoOverride } = useWorkspace();
  const { setDemoRole, setDemoPlan, resetDemo } = useWorkspaceStore();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={t("title")}
          className="flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
        >
          {t("label")}
          {isDemoOverride && (
            <>
              <span aria-hidden className="size-1.5 rounded-full bg-brand" />
              <span className="sr-only">{t("active")}</span>
            </>
          )}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuLabel>{t("role")}</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={role} onValueChange={(v) => setDemoRole(v as Role)}>
          {ROLES.map((r) => (
            <DropdownMenuRadioItem key={r} value={r}>
              {tr(r)}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuLabel>{t("plan")}</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={plan} onValueChange={(v) => setDemoPlan(v as Plan)}>
          {PLAN_ORDER.map((p) => (
            <DropdownMenuRadioItem key={p} value={p}>
              {tp(p)}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={resetDemo} disabled={!isDemoOverride}>
          {t("reset")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
