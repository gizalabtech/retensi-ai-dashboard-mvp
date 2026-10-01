import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { PlaceholderPage } from "@/components/placeholder-page";
import { routing } from "@/i18n/routing";

export default async function Page({ params }: PageProps<"/[locale]/settings/integrations">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  return <PlaceholderPage locale={locale} pageKey="settingsIntegrations" />;
}
