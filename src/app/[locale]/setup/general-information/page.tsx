import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { GeneralInfoView } from "@/components/features/setup/general-info-view";
import { routing } from "@/i18n/routing";

export default async function Page({ params }: PageProps<"/[locale]/setup/general-information">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return <GeneralInfoView />;
}
