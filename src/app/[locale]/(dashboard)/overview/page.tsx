import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { OverviewV2View } from "@/components/features/overview-v2/overview-v2-view";
import { routing } from "@/i18n/routing";

export default async function OverviewPage({
  params,
}: PageProps<"/[locale]/overview">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <Suspense>
      <OverviewV2View />
    </Suspense>
  );
}
