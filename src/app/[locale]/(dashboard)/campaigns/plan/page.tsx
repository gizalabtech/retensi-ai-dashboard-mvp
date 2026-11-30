import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { CampaignPlanView } from "@/components/features/campaigns/campaign-list-views";
import { routing } from "@/i18n/routing";

export default async function Page({ params }: PageProps<"/[locale]/campaigns/plan">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return <CampaignPlanView />;
}
