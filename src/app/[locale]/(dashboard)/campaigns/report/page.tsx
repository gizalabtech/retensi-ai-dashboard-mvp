import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CampaignReportView } from "@/components/features/campaigns/report-view";
import { routing } from "@/i18n/routing";

export default async function Page({ params }: PageProps<"/[locale]/campaigns/report">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  // Filter periode membaca query URL.
  return (
    <Suspense>
      <CampaignReportView />
    </Suspense>
  );
}
