"use client";

import { useTranslations } from "next-intl";
import { IconLock } from "@tabler/icons-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { Link, usePathname } from "@/i18n/navigation";
import { access } from "@/lib/access";
import { NAV_ITEMS } from "@/lib/nav";
import { useWorkspace } from "@/store/workspace";

export function AppSidebar() {
  const t = useTranslations("Nav");
  const pathname = usePathname();
  const { role, plan } = useWorkspace();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild tooltip="Retensi AI">
              <Link href="/overview">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary text-base font-bold text-primary-foreground">
                  R
                </span>
                <span className="text-base font-semibold">Retensi AI</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu aria-label={t("main")}>
              {NAV_ITEMS.map((item) => {
                const active =
                  pathname === item.href || pathname.startsWith(`${item.href}/`);
                const Icon = active ? item.iconActive : item.icon;
                const locked =
                  item.gate !== undefined &&
                  access(role, plan, item.gate) === "plan_locked";
                return (
                  <SidebarMenuItem key={item.key}>
                    <SidebarMenuButton
                      asChild
                      isActive={active}
                      tooltip={t(item.key)}
                    >
                      <Link href={item.href} aria-current={active ? "page" : undefined}>
                        <Icon />
                        <span>{t(item.key)}</span>
                        {locked && (
                          <IconLock className="ml-auto size-4 text-muted-foreground" />
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
