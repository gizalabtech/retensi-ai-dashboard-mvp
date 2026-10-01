import { hasLocale, useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { routing } from "@/i18n/routing";
import { IconChartBar } from "@tabler/icons-react";

export default async function OverviewPage({
  params,
}: PageProps<"/[locale]/overview">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return <OverviewContent />;
}

function OverviewContent() {
  const t = useTranslations("Overview");
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-semibold tracking-tight">{t("title")}</h1>
      <p className="text-muted-foreground">{t("description")}</p>
      <p>{t("placeholder")}</p>
      <Button>
        <IconChartBar />
        Retention Sales
      </Button>
    </div>
  );
}
