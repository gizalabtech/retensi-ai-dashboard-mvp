import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { TieringStepView } from "@/components/features/setup/later-steps";
import { routing } from "@/i18n/routing";

export default async function Page({ params }: PageProps<"/[locale]/setup/tiering-matrix">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return <TieringStepView />;
}
