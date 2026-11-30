"use client";

import { useTranslations } from "next-intl";
import { IconInfoCircle, IconSparkles } from "@tabler/icons-react";
import { useState } from "react";
import { TransactionReview } from "@/components/features/data/transaction-review";
import { PromoTable, TierTable } from "@/components/features/data/tiering-editors";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { toast } from "@/components/shared/toast";
import { Button } from "@/components/ui/button";
import { promoErrors, SUGGESTED_TIERS, tierErrors } from "@/data/tiering";
import { Link } from "@/i18n/navigation";
import { STEP_ROUTES } from "@/lib/setup-steps";
import { useDataSourceStore } from "@/store/data-source";
import { useOnboardingStore } from "@/store/onboarding";
import { useTransactionStore } from "@/store/transactions";
import { useHydrated } from "@/store/use-hydrated";
import { StepForm } from "./form-parts";
import { SetupShell } from "./setup-shell";

export function ReviewDataView() {
  const t = useTranslations("ReviewDataStep");
  const submit = useOnboardingStore((s) => s.submit);
  const ready = useHydrated(useTransactionStore);
  const hasSource = useDataSourceStore((s) => s.connectedPos.length > 0 || s.files.length > 0);

  return (
    <SetupShell step="reviewData">
      <StepForm
        title={t("title")}
        description={t("description")}
        backHref={STEP_ROUTES.connectData}
        nextHref={STEP_ROUTES.tieringMatrix!}
        errorCount={hasSource ? 0 : 1}
        errorMessage={t("needSource")}
        onComplete={() => submit("reviewData")}
      >
        {() =>
          hasSource ? (
            ready && <TransactionReview />
          ) : (
            <div className="flex flex-col items-start gap-3 rounded-xl border border-dashed p-6">
              <p className="flex items-center gap-2 text-xs">
                <IconInfoCircle className="size-4 shrink-0 text-brand" aria-hidden />
                {t("needSource")}
              </p>
              <Button asChild variant="outline" size="sm" className="text-xs">
                <Link href={STEP_ROUTES.connectData!}>{t("goConnect")}</Link>
              </Button>
            </div>
          )
        }
      </StepForm>
    </SetupShell>
  );
}

export function TieringStepView() {
  const t = useTranslations("TieringStep");
  const ts = useTranslations("Setup");
  const tiers = useOnboardingStore((s) => s.tiers);
  const update = useOnboardingStore((s) => s.update);
  const submit = useOnboardingStore((s) => s.submit);
  const errors = tierErrors(tiers);

  return (
    <SetupShell step="tieringMatrix">
      <StepForm
        title={t("title")}
        description={t("description")}
        backHref={STEP_ROUTES.reviewData}
        nextHref={STEP_ROUTES.promoGovernance!}
        errorCount={errors.length}
        errorMessage={ts("fixErrors")}
        onComplete={() => submit("tieringMatrix")}
      >
        {(show) => (
          <div className="flex flex-col gap-3">
            <TierTable tiers={tiers} invalid={show ? errors : []} onChange={(next) => update({ tiers: next })} />
            <RegenerateButton onConfirm={() => update({ tiers: SUGGESTED_TIERS })} />
          </div>
        )}
      </StepForm>
    </SetupShell>
  );
}

/** "Re-Generate Matrix". Di BE ini dijalankan AI; di FE kembali ke nilai saran contoh. */
export function RegenerateButton({ onConfirm }: { onConfirm: () => void }) {
  const t = useTranslations("Tiering");
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" variant="outline" size="sm" className="self-end border-brand-light text-xs" onClick={() => setOpen(true)}>
        <IconSparkles />
        {t("regenerate")}
      </Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        icon={IconSparkles}
        title={t("regenerateTitle")}
        description={t("regenerateBody")}
        confirmLabel={t("regenerate")}
        onConfirm={() => {
          onConfirm();
          toast(t("regenerated"));
        }}
      />
    </>
  );
}

export function PromoStepView() {
  const t = useTranslations("PromoStep");
  const promo = useOnboardingStore((s) => s.promo);
  const update = useOnboardingStore((s) => s.update);
  const submit = useOnboardingStore((s) => s.submit);
  const errors = promoErrors(promo);

  return (
    <SetupShell step="promoGovernance">
      <StepForm
        title={t("title")}
        description={t("description")}
        backHref={STEP_ROUTES.tieringMatrix}
        nextHref={STEP_ROUTES.review!}
        errorCount={errors.length}
        errorMessage={t("range")}
        onComplete={() => submit("promoGovernance")}
      >
        {(show) => <PromoTable promo={promo} invalid={show ? errors : []} onChange={(next) => update({ promo: next })} />}
      </StepForm>
    </SetupShell>
  );
}
