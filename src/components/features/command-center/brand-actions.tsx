"use client";

import { useTranslations } from "next-intl";
import { IconCheck, IconChevronDown, IconPlus } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useWorkspace, useWorkspaceStore } from "@/store/workspace";

export function BrandActions() {
  const t = useTranslations("CommandCenter");
  const tw = useTranslations("Workspace");
  const { business, businesses } = useWorkspace();
  const setActiveBusiness = useWorkspaceStore((s) => s.setActiveBusiness);

  return (
    <div className="flex items-center gap-2">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm" aria-label={`${tw("switch")}: ${business.name}`} className="max-w-56 text-xs">
            <IconChevronDown className="size-4!" />
            <span className="truncate">{business.name}</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          {businesses.map((b) => (
            <DropdownMenuItem key={b.id} onSelect={() => setActiveBusiness(b.id)}>
              <span className="min-w-0 flex-1 truncate">{b.name}</span>
              {b.id === business.id && <IconCheck className="size-4" aria-hidden />}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      {/* Alur tambah brand belum dibuat; menunggu onboarding. */}
      <Button
        size="sm"
        aria-disabled="true"
        title={t("comingSoon")}
        className="bg-brand text-xs text-brand-foreground hover:bg-brand-dark"
      >
        <IconPlus className="size-4!" />
        {t("addBrand")}
      </Button>
    </div>
  );
}
