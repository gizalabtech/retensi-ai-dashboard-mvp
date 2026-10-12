"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import {
  IconAlertTriangle,
  IconBook,
  IconLifebuoy,
  IconLock,
  IconRocket,
  IconSparkles,
  IconUsers,
  type Icon,
} from "@tabler/icons-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Link, usePathname } from "@/i18n/navigation";
import { access } from "@/lib/access";
import { NAV_ITEMS } from "@/lib/nav";
import { usageRepository } from "@/data/overview-v2";
import { PLAN_LIMITS } from "@/data/plans";
import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useWorkspace } from "@/store/workspace";

/**
 * Gaya item menu sesuai desain: 36px, ikon 20px, teks 14px abu-abu; aktif = latar muted + teks gelap.
 * Saat sidebar diciutkan: kotak 40×36 dengan ikon di tengah (padding 10px).
 */
const ITEM_CLASS =
  "gap-3 rounded-lg px-3 text-muted-foreground data-active:text-foreground group-data-[collapsible=icon]:size-auto! group-data-[collapsible=icon]:h-9! group-data-[collapsible=icon]:w-10! group-data-[collapsible=icon]:p-2.5!";

/** Satu baris kuota: `limit` null = tanpa batas (Enterprise). ≥90% dianggap hampir penuh. */
interface Quota {
  used: number;
  limit: number | null;
  label: string;
}

const NEAR_FULL = 90;

const percentOf = ({ used, limit }: Quota) => (limit ? Math.min((used / limit) * 100, 100) : 0);

function QuotaBar({ quota, nearLabel }: { quota: Quota; nearLabel: string }) {
  const pct = percentOf(quota);
  const near = pct >= NEAR_FULL;
  return (
    <div className="space-y-2">
      {quota.limit !== null && (
        <div className="h-1 overflow-hidden rounded-full bg-muted" aria-hidden>
          <div
            className={cn("h-full rounded-full", near ? "bg-bad" : "bg-brand")}
            style={{ width: `${pct}%` }}
          />
        </div>
      )}
      <p className="text-2xs text-muted-foreground tabular-nums">{quota.label}</p>
      {near && (
        <p className="flex items-center gap-1 text-2xs font-medium text-bad">
          <IconAlertTriangle className="size-3.5" aria-hidden />
          {nearLabel}
        </p>
      )}
    </div>
  );
}

/** Busur 280° dengan celah di atas; sudut dalam derajat, 0° = arah jam 3, searah jarum jam. */
const ARC_START = 230;
const ARC_SWEEP = 280;
const RING_R = 10.8;

function point(deg: number) {
  const rad = (deg * Math.PI) / 180;
  // Dibulatkan supaya hasil trigonometri server dan browser identik (mencegah hydration mismatch).
  const r = (n: number) => Math.round(n * 100) / 100;
  return `${r(12 + RING_R * Math.cos(rad))} ${r(12 + RING_R * Math.sin(rad))}`;
}

/** Busur dari kiri atas, berlawanan arah jarum jam (lewat bawah) sepanjang `sweep` derajat. */
function arc(sweep: number) {
  return `M ${point(ARC_START)} A ${RING_R} ${RING_R} 0 ${sweep > 180 ? 1 : 0} 0 ${point(ARC_START - sweep)}`;
}

/** Versi ringkas kuota untuk sidebar yang diciutkan: cincin progres 24px dengan ikon di tengah. */
function QuotaRing({ icon: Icon, quota, nearLabel }: { icon: Icon; quota: Quota; nearLabel: string }) {
  const pct = percentOf(quota);
  const near = pct >= NEAR_FULL;
  const label = near ? `${quota.label} · ${nearLabel}` : quota.label;
  return (
    <Tooltip>
      <TooltipTrigger
        className="relative flex size-6 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label={label}
      >
        <svg viewBox="0 0 24 24" className="absolute inset-0 size-6" aria-hidden>
          <path d={arc(ARC_SWEEP)} fill="none" strokeWidth={2.4} strokeLinecap="round" className="stroke-muted" />
          {pct > 0 && (
            <path
              d={arc((ARC_SWEEP * pct) / 100)}
              fill="none"
              strokeWidth={2.4}
              strokeLinecap="round"
              className={near ? "stroke-bad" : "stroke-brand"}
            />
          )}
        </svg>
        <Icon className={cn("size-3", near ? "text-bad" : "text-muted-foreground")} aria-hidden />
      </TooltipTrigger>
      <TooltipContent side="right">{label}</TooltipContent>
    </Tooltip>
  );
}

/** Kartu paket bisnis aktif: kuota kontak CDP dan pesan AI vs batas paket (PRD D7). */
function PlanCard() {
  const t = useTranslations("SidebarPlan");
  const tp = useTranslations("Plans");
  const locale = useLocale() as "id" | "en";
  const { business, plan } = useWorkspace();
  const num = (n: number) => formatNumber(n, locale);
  const usage = usageRepository.get(business.id);
  const limits = PLAN_LIMITS[plan];
  const quota = (used: number, limit: number | null, key: "contacts" | "ai"): Quota => ({
    used,
    limit,
    label: limit
      ? t(key, { used: num(used), limit: num(limit) })
      : t(`${key}Unlimited`, { used: num(used) }),
  });
  const contacts = quota(usage.contacts, limits.contacts, "contacts");
  const ai = quota(usage.aiMessages, limits.aiMessages, "ai");
  const nearLabel = t("near");

  return (
    <>
      <div className="space-y-3 rounded-xl border bg-background p-4 shadow-xs group-data-[collapsible=icon]:hidden">
        <p className="flex items-center gap-1 text-xs font-medium">
          <IconRocket className="size-4" aria-hidden />
          {t("title", { plan: tp(plan) })}
        </p>
        <QuotaBar quota={contacts} nearLabel={nearLabel} />
        <QuotaBar quota={ai} nearLabel={nearLabel} />
        <Button variant="brand" asChild className="h-9 w-full text-xs">
          <Link href="/settings/plan">{t("upgrade")}</Link>
        </Button>
      </div>
      <div className="hidden flex-col items-center gap-3 rounded-xl border bg-background p-4 shadow-xs group-data-[collapsible=icon]:flex">
        <QuotaRing icon={IconUsers} quota={contacts} nearLabel={nearLabel} />
        <QuotaRing icon={IconSparkles} quota={ai} nearLabel={nearLabel} />
      </div>
    </>
  );
}

export function AppSidebar() {
  const t = useTranslations("Nav");
  const pathname = usePathname();
  const { role, plan } = useWorkspace();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Sidebar collapsible="icon" className="group-data-[side=left]:border-r-0">
      <SidebarHeader className="p-4">
        <Link href="/overview" aria-label="Retensi AI" className="flex h-10 w-38 items-center justify-center group-data-[collapsible=icon]:w-10">
          <Image
            src="/logo-retensi.svg"
            alt=""
            width={138}
            height={26}
            priority
            className="group-data-[collapsible=icon]:hidden"
          />
          <Image
            src="/logo-retensi-mark.svg"
            alt=""
            width={35}
            height={24}
            priority
            className="hidden group-data-[collapsible=icon]:block"
          />
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup className="px-4">
          <SidebarGroupContent>
            <SidebarMenu aria-label={t("main")}>
              {NAV_ITEMS.filter((item) => item.key !== "help").map((item) => {
                const active = isActive(item.href);
                const Icon = active ? item.iconActive : item.icon;
                const locked =
                  item.gate !== undefined &&
                  access(role, plan, item.gate) === "plan_locked";
                return (
                  <SidebarMenuItem key={item.key}>
                    <SidebarMenuButton
                      asChild
                      size="sm"
                      isActive={active}
                      tooltip={t(item.key)}
                      className={ITEM_CLASS}
                    >
                      <Link href={item.href} aria-current={active ? "page" : undefined}>
                        <Icon />
                        <span>{t(item.key)}</span>
                        {locked && <IconLock className="ml-auto size-4" />}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="gap-4 p-0 pb-4">
        {/* Saat diciutkan, kartu menyempit dengan jarak 12px dari tepi sidebar. */}
        <div className="px-4 group-data-[collapsible=icon]:px-3">
          <PlanCard />
        </div>
        <SidebarMenu className="px-4">
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              size="sm"
              isActive={isActive("/help")}
              tooltip={t("helpCenter")}
              className={ITEM_CLASS}
            >
              <Link href="/help">
                <IconLifebuoy />
                <span>{t("helpCenter")}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild size="sm" tooltip={t("documentation")} className={ITEM_CLASS}>
              {/* Halaman dokumentasi belum ada; sementara diarahkan ke Help Center. */}
              <Link href="/help">
                <IconBook />
                <span>{t("documentation")}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
