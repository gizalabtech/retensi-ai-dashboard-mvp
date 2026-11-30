"use client";

import { useTranslations } from "next-intl";
import { ProfileSections } from "@/components/features/data/profile-sections";
import { toast } from "@/components/shared/toast";
import { Link } from "@/i18n/navigation";
import { SETUP_STEPS, STEP_ROUTES } from "@/lib/setup-steps";
import { useOnboardingStore, useSetupProgress } from "@/store/onboarding";
import { StepForm } from "./form-parts";
import { SetupShell } from "./setup-shell";

export function FinalReviewView() {
  const t = useTranslations("FinalReviewStep");
  const ts = useTranslations("Setup");
  const data = useOnboardingStore();
  const { completed } = useSetupProgress();
  const missing = SETUP_STEPS.filter((step) => step !== "review" && !completed.includes(step));

  return (
    <SetupShell step="review">
      <StepForm
        title={t("title")}
        description={t("description")}
        backHref={STEP_ROUTES.promoGovernance}
        nextHref="/overview"
        nextLabel={t("finish")}
        errorCount={missing.length}
        errorMessage={t("incomplete")}
        onComplete={() => {
          data.submit("review");
          toast(t("finished"));
        }}
      >
        {(show) => (
          <div className="flex flex-col gap-6">
            {show && missing.length > 0 && (
              <div role="alert" className="rounded-lg bg-destructive/10 p-3 text-xs text-destructive">
                <p className="font-medium">{t("incomplete")}</p>
                <ul className="mt-1 list-disc pl-5">
                  {missing.map((step) => (
                    <li key={step}>
                      <Link href={STEP_ROUTES[step]!} className="underline">
                        {ts(`steps.${step}`)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <ProfileSections
              data={data}
              showPromo
              editHrefs={{
                general: STEP_ROUTES.general!,
                target: STEP_ROUTES.targetCustomer!,
                lifecycle: STEP_ROUTES.productLifecycle!,
                promo: STEP_ROUTES.promoGovernance!,
              }}
            />
          </div>
        )}
      </StepForm>
    </SetupShell>
  );
}
