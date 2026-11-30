import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { FinalReviewView } from "@/components/features/setup/final-review-view";
import { routing } from "@/i18n/routing";

export default async function Page({ params }: PageProps<"/[locale]/setup/review">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return <FinalReviewView />;
}
