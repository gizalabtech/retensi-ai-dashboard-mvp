"use client";

import { useTranslations } from "next-intl";
import { IconBell } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { DemoMenu } from "./demo-menu";
import { ThemeToggle } from "./theme-toggle";
import { UserMenu } from "./user-menu";
import { WorkspaceSwitcher } from "./workspace-switcher";

export function Topbar() {
  const t = useTranslations("Topbar");
  const tn = useTranslations("Nav");

  return (
    <header className="flex h-16 shrink-0 items-center gap-3 border-b bg-background px-6">
      {/* Area klik 32px, tapi ikon 20px tetap sejajar dengan padding 24px dan berjarak 12px dari pemisah. */}
      <SidebarTrigger aria-label={tn("toggleSidebar")} className="-mx-1.5 size-8 [&_svg]:size-5" />
      <div aria-hidden className="h-6 w-px shrink-0 bg-border" />
      <WorkspaceSwitcher />
      <div className="ml-auto flex items-center gap-3">
        <DemoMenu />
        <Button variant="ghost" size="icon" aria-label={t("notifications")} className="size-9 rounded-xl">
          <IconBell />
        </Button>
        <ThemeToggle />
        <UserMenu />
      </div>
    </header>
  );
}
