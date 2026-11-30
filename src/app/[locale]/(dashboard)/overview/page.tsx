import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CommandCenterView } from "@/components/features/command-center/command-center-view";
import { routing } from "@/i18n/routing";

export default async function OverviewPage({
  params,
}: PageProps<"/[locale]/overview">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <Suspense>
      <CommandCenterView />
    </Suspense>
  );
}
