"use client";

import { useTranslations } from "next-intl";
import { IconCheck, IconSelector } from "@tabler/icons-react";
import { PlanBadge } from "@/components/plan-badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useWorkspace, useWorkspaceStore } from "@/store/workspace";

function Monogram({ name }: { name: string }) {
  return (
    <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-muted text-2xs font-medium">
      {name.slice(0, 1)}
    </span>
  );
}

export function WorkspaceSwitcher() {
  const t = useTranslations("Workspace");
  const tr = useTranslations("Roles");
  const { business, businesses } = useWorkspace();
  const setActiveBusiness = useWorkspaceStore((s) => s.setActiveBusiness);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          aria-label={t("switch")}
          className="h-10 max-w-64 justify-start gap-2 rounded-lg px-3 shadow-xs"
        >
          <Monogram name={business.name} />
          <span className="truncate text-xs font-medium">{business.name}</span>
          <IconSelector className="ml-auto size-4 text-muted-foreground" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-80">
        <DropdownMenuLabel className="text-xs text-muted-foreground">
          {t("switch")}
        </DropdownMenuLabel>
        {businesses.map((b) => (
          <DropdownMenuItem
            key={b.id}
            onSelect={() => setActiveBusiness(b.id)}
            className="gap-3 py-2"
          >
            <Monogram name={b.name} />
            <span className="min-w-0 flex-1">
              <span className="block truncate font-medium">{b.name}</span>
              <span className="block text-xs text-muted-foreground">
                {tr(b.role)}
              </span>
            </span>
            <PlanBadge plan={b.plan} />
            {b.id === business.id && <IconCheck className="size-4" aria-hidden />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
