import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { CompanyProfileView } from "@/components/features/data/company-profile-view";
import { routing } from "@/i18n/routing";

export default async function Page({ params }: PageProps<"/[locale]/data/company-profile">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return <CompanyProfileView />;
}
