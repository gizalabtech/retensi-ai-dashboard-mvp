import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ReportDetailView } from "@/components/features/campaigns/report-detail-view";
import { routing } from "@/i18n/routing";

export default async function Page({ params }: PageProps<"/[locale]/campaigns/report/[id]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  // Filter periode membaca query URL.
  return (
    <Suspense>
      <ReportDetailView />
    </Suspense>
  );
}
