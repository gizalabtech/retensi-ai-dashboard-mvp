import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { TieringMatrixView } from "@/components/features/data/tiering-matrix-view";
import { routing } from "@/i18n/routing";

export default async function Page({ params }: PageProps<"/[locale]/data/tiering-matrix">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return <TieringMatrixView />;
}
