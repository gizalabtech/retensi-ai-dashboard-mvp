import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { IconCompass } from "@tabler/icons-react";
import { LockedSection } from "@/components/locked-section";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { routing } from "@/i18n/routing";

export default async function JourneysPage({ params }: PageProps<"/[locale]/journeys">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Pages" });
  const tj = await getTranslations({ locale, namespace: "Journeys" });
  return (
    <>
      <PageHeader title={t("journeys.title")} description={t("journeys.description")} />
      <LockedSection requires="pro">
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-16 text-center">
            <IconCompass className="size-10 text-muted-foreground" />
            <p className="text-lg font-medium">{tj("soonTitle")}</p>
            <p className="max-w-md text-muted-foreground">{tj("soonBody")}</p>
          </CardContent>
        </Card>
      </LockedSection>
    </>
  );
}
