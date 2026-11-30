import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { TargetCustomerView } from "@/components/features/setup/target-customer-view";
import { routing } from "@/i18n/routing";

export default async function Page({ params }: PageProps<"/[locale]/setup/target-customer">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return <TargetCustomerView />;
}
