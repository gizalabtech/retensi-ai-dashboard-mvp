import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { JourneyListView } from "@/components/features/journeys-v2/journey-list-view";
import { routing } from "@/i18n/routing";

export default async function JourneysPage({ params }: PageProps<"/[locale]/journeys">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <Suspense>
      <JourneyListView />
    </Suspense>
  );
}
