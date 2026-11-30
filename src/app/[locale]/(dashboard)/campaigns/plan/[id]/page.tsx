import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { CampaignDetailView } from "@/components/features/campaigns/campaign-detail-view";
import { routing } from "@/i18n/routing";

export default async function Page({ params }: PageProps<"/[locale]/campaigns/plan/[id]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return <CampaignDetailView origin="plan" />;
}
