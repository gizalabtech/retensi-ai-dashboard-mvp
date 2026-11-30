import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import type { Locale } from "@/i18n/routing";

export type PageKey =
  | "campaignList"
  | "campaignPlan"
  | "campaignReport"
  | "dataTransactions"
  | "tieringMatrix"
  | "companyProfile"
  | "overview"
  | "segments"
  | "customers"
  | "campaigns"
  | "journeys"
  | "reports"
  | "help"
  | "settings"
  | "settingsBusiness"
  | "settingsIntegrations"
  | "settingsMembers"
  | "settingsPlan"
  | "settingsPreferences";

/** Halaman kosong ber-shell untuk fase berikutnya. */
export async function PlaceholderPage({
  locale,
  pageKey,
}: {
  locale: Locale;
  pageKey: PageKey;
}) {
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Pages" });
  const tp = await getTranslations({ locale, namespace: "Placeholder" });
  return (
    <>
      <PageHeader
        title={t(`${pageKey}.title`)}
        description={t(`${pageKey}.description`)}
      />
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-lg font-medium">{tp("soon")}</p>
          <p className="text-muted-foreground">{tp("body")}</p>
        </CardContent>
      </Card>
    </>
  );
}
