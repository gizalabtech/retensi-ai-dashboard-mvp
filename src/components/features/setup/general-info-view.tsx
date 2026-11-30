"use client";

import { useTranslations } from "next-intl";
import { generalErrors, STEP_ROUTES } from "@/lib/setup-steps";
import { useOnboardingStore } from "@/store/onboarding";
import { StepForm } from "./form-parts";
import { GeneralFields } from "./profile-fields";
import { SetupShell } from "./setup-shell";

export function GeneralInfoView() {
  const t = useTranslations("GeneralInfo");
  const general = useOnboardingStore((s) => s.general);
  const update = useOnboardingStore((s) => s.update);
  const submit = useOnboardingStore((s) => s.submit);
  const errors = generalErrors(general);

  return (
    <SetupShell step="general">
      <StepForm
        title={t("title")}
        description={t("description")}
        nextHref={STEP_ROUTES.targetCustomer}
        errorCount={errors.length}
        onComplete={() => submit("general")}
      >
        {(show) => (
          <GeneralFields value={general} invalid={show ? errors : []} onChange={(next) => update({ general: next })} />
        )}
      </StepForm>
    </SetupShell>
  );
}
