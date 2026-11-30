import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { DataTransactionsView } from "@/components/features/data/data-transactions-view";
import { routing } from "@/i18n/routing";

export default async function Page({ params }: PageProps<"/[locale]/data/transactions">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return <DataTransactionsView />;
}
