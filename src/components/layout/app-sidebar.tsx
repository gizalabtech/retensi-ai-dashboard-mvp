"use client";

import Image from "next/image";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { IconChevronDown, IconLogout } from "@tabler/icons-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import { Link, usePathname } from "@/i18n/navigation";
import { NAV_ITEMS, type NavItem } from "@/lib/nav";
import { useWorkspace } from "@/store/workspace";
import { DemoMenu } from "./demo-menu";

/** Item menu 36px sesuai desain; item aktif berlatar hijau brand. */
const ITEM_CLASS =
  "h-9 gap-3 rounded-md px-3 text-xs font-medium text-muted-foreground [&_svg]:size-5 data-active:bg-brand data-active:text-brand-foreground data-active:hover:bg-brand-dark data-active:hover:text-brand-foreground";

const SUB_ITEM_CLASS =
  "h-9 gap-3 rounded-md px-3 text-xs font-medium text-muted-foreground [&>svg]:text-current data-active:bg-brand data-active:text-brand-foreground data-active:hover:bg-brand-dark data-active:hover:text-brand-foreground";

type NavGroupItem = Extract<NavItem, { children: unknown }>;

const ALL_HREFS = NAV_ITEMS.flatMap((item) => ("children" in item ? item.children.map((c) => c.href) : [item.href]));

/** Href menu yang paling cocok dengan halaman saat ini, termasuk halaman detail di bawahnya. */
const currentHref = (pathname: string) =>
  ALL_HREFS.filter((href) => pathname === href || pathname.startsWith(`${href}/`)).sort((a, b) => b.length - a.length)[0] ?? "";

function NavGroup({ item, pathname }: { item: NavGroupItem; pathname: string }) {
  const t = useTranslations("Nav");
  const hasActive = item.children.some((c) => c.href === pathname);
  const [open, setOpen] = useState(hasActive);
  const Icon = item.icon;

  return (
    <Collapsible open={open} onOpenChange={setOpen} asChild>
      <SidebarMenuItem>
        <CollapsibleTrigger asChild>
          <SidebarMenuButton className={ITEM_CLASS}>
            <Icon />
            <span>{t(item.key)}</span>
            <IconChevronDown
              className={`ml-auto size-4! transition-transform ${open ? "rotate-180" : ""}`}
              aria-hidden
            />
          </SidebarMenuButton>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <SidebarMenuSub className="mt-1 mr-0 pr-0">
            {item.children.map((child) => {
              const active = child.href === pathname;
              return (
                <SidebarMenuSubItem key={child.key}>
                  <SidebarMenuSubButton asChild size="sm" isActive={active} className={SUB_ITEM_CLASS}>
                    <Link href={child.href} aria-current={active ? "page" : undefined}>
                      <span>{t(child.key)}</span>
                    </Link>
                  </SidebarMenuSubButton>
                </SidebarMenuSubItem>
              );
            })}
          </SidebarMenuSub>
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  );
}

export function AppSidebar() {
  const t = useTranslations("Nav");
  const tf = useTranslations("SidebarFooter");
  const pathname = currentHref(usePathname());
  const { business } = useWorkspace();

  return (
    <Sidebar className="group-data-[side=left]:border-r-0">
      <SidebarHeader className="p-4">
        <Link href="/overview" aria-label="Retensi AI" className="flex h-10 w-38 items-center justify-center">
          <Image src="/logo-retensi.svg" alt="" width={138} height={26} priority />
        </Link>
      </SidebarHeader>
      <SidebarContent className="px-4 pt-2">
        <nav aria-label={t("main")}>
          <SidebarMenu>
            {NAV_ITEMS.map((item) => {
              if ("children" in item) {
                // `key` ikut pathname supaya grup terbuka otomatis saat halamannya diakses.
                const hasActive = item.children.some((c) => c.href === pathname);
                return <NavGroup key={`${item.key}-${hasActive}`} item={item} pathname={pathname} />;
              }
              const active = pathname === item.href;
              const Icon = item.icon;
              return (
                <SidebarMenuItem key={item.key}>
                  <SidebarMenuButton asChild isActive={active} className={ITEM_CLASS}>
                    <Link href={item.href} aria-current={active ? "page" : undefined}>
                      <Icon />
                      <span>{t(item.key)}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
            <SidebarMenuItem>
              {/* Autentikasi ditangani BE; tombol ini belum punya aksi. */}
              <SidebarMenuButton className={`${ITEM_CLASS} text-destructive hover:text-destructive`}>
                <IconLogout />
                <span>{t("logout")}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </nav>
      </SidebarContent>
      <SidebarFooter className="items-start gap-3 p-4 pb-5">
        <DemoMenu />
        <p className="text-2xs leading-5 text-subtle">
          {tf("workspace", { brand: business.name })}
          <br />
          {tf("engine")}
        </p>
      </SidebarFooter>
    </Sidebar>
  );
}
