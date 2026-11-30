"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { SidebarTrigger } from "@/components/ui/sidebar";

/** Hanya tampil di layar kecil, tempat sidebar menjadi drawer. */
export function MobileBar() {
  const t = useTranslations("Nav");
  return (
    <header className="flex h-14 shrink-0 items-center gap-3 border-b bg-background px-4 md:hidden">
      <SidebarTrigger aria-label={t("toggleSidebar")} className="size-8" />
      <Image src="/logo-retensi.svg" alt="Retensi AI" width={112} height={21} />
    </header>
  );
}
