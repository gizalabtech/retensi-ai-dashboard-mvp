import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { JourneyListView } from "@/components/features/journeys-v2/journey-list-view";
import { routing } from "@/i18n/routing";

/** Alternatif flow Customer Journey: daftar 9 segmen, detail dibuka di drawer dari kanan. */
export default async function CustomerJourney2Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <Suspense>
      <JourneyListView />
    </Suspense>
  );
}
