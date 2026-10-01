"use client";

import { useTranslations } from "next-intl";
import { IconBell } from "@tabler/icons-react";
import { PlanBadge } from "@/components/plan-badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useWorkspace } from "@/store/workspace";
import { DemoMenu } from "./demo-menu";
import { LocaleSwitcher } from "./locale-switcher";
import { ThemeToggle } from "./theme-toggle";
import { UserMenu } from "./user-menu";
import { WorkspaceSwitcher } from "./workspace-switcher";

export function Topbar() {
  const t = useTranslations("Topbar");
  const tn = useTranslations("Nav");
  const { plan } = useWorkspace();

  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center gap-3 border-b bg-background/95 px-4 backdrop-blur">
      <SidebarTrigger aria-label={tn("toggleSidebar")} className="size-10" />
      <Separator orientation="vertical" className="h-6" />
      <WorkspaceSwitcher />
      <PlanBadge plan={plan} className="hidden sm:inline-flex" />
      <div className="ml-auto flex items-center gap-1">
        <DemoMenu />
        <Button variant="ghost" size="icon" aria-label={t("notifications")}>
          <IconBell />
        </Button>
        <LocaleSwitcher />
        <ThemeToggle />
        <UserMenu />
      </div>
    </header>
  );
}
