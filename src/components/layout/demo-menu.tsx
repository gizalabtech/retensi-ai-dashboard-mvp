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
import type { Role } from "@/data/types";
import { ROLES } from "@/lib/access";
import { useWorkspace, useWorkspaceStore } from "@/store/workspace";

/** Simulasi role untuk demo (mis. admin sebagai reviewer campaign); bukan fitur produk. */
export function DemoMenu() {
  const t = useTranslations("Demo");
  const tr = useTranslations("Roles");
  const { role, isDemoOverride } = useWorkspace();
  const { setDemoRole, resetDemo } = useWorkspaceStore();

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
      <DropdownMenuContent align="start" className="w-52">
        <DropdownMenuLabel>{t("role")}</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={role} onValueChange={(v) => setDemoRole(v as Role)}>
          {ROLES.map((r) => (
            <DropdownMenuRadioItem key={r} value={r}>
              {tr(r)}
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
