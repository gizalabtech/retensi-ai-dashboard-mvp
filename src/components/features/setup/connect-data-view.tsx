"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { POS_PROVIDERS } from "@/data/data-sources";
import { Link } from "@/i18n/navigation";
import { STEP_ROUTES } from "@/lib/setup-steps";
import { useDataSourceStore, useHydrateDataSource } from "@/store/data-source";
import { useOnboardingStore } from "@/store/onboarding";
import { FileUpload } from "./file-upload";
import { PosCard } from "./pos-card";
import { SetupShell } from "./setup-shell";

export function ConnectDataView() {
  const t = useTranslations("ConnectData");
  const ts = useTranslations("Setup");
  useHydrateDataSource();
  const submit = useOnboardingStore((s) => s.submit);
  const { connectedPos, files, connect, disconnect } = useDataSourceStore();
  const ready = connectedPos.length > 0 || files.length > 0;

  return (
    <SetupShell step="connectData">
      <section aria-labelledby="connect-title" className="flex flex-col gap-6 rounded-2xl border bg-background p-4 md:p-6">
        <div className="space-y-1 border-b pb-6">
          <h2 id="connect-title" className="text-xl font-semibold">
            {t("title")}
          </h2>
          <p className="text-xs text-muted-foreground">{t("description")}</p>
        </div>

        <div className="space-y-3">
          <h3 className="text-2xs font-semibold tracking-wide uppercase">{t("posHeading")}</h3>
          <ul className="grid gap-3 md:grid-cols-2">
            {POS_PROVIDERS.map((pos) => (
              <PosCard
                key={pos.id}
                name={pos.name}
                available={pos.available}
                connected={connectedPos.includes(pos.id)}
                onConnect={() => connect(pos.id)}
                onDisconnect={() => disconnect(pos.id)}
              />
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-3">
          <span aria-hidden className="h-px flex-1 bg-border" />
          <span className="text-xs font-medium text-muted-foreground">{t("or")}</span>
          <span aria-hidden className="h-px flex-1 bg-border" />
        </div>

        <FileUpload />

        <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-6">
          <Button variant="outline" asChild>
            <Link href={STEP_ROUTES.productLifecycle!}>{ts("back")}</Link>
          </Button>
          <div className="flex flex-wrap items-center justify-end gap-3">
            {!ready && (
              <p id="next-hint" className="text-2xs text-muted-foreground">
                {t("nextHint")}
              </p>
            )}
            {ready ? (
              <Button asChild className="bg-brand text-brand-foreground hover:bg-brand-dark">
                <Link href={STEP_ROUTES.reviewData} onClick={() => submit("connectData")}>
                  {ts("next")}
                </Link>
              </Button>
            ) : (
              <Button disabled aria-describedby="next-hint" className="bg-brand text-brand-foreground">
                {ts("next")}
              </Button>
            )}
          </div>
        </div>
      </section>
    </SetupShell>
  );
}
