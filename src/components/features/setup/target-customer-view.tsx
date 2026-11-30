"use client";

import { useTranslations } from "next-intl";
import { STEP_ROUTES, targetCustomerErrors } from "@/lib/setup-steps";
import { useOnboardingStore } from "@/store/onboarding";
import { StepForm } from "./form-parts";
import { TargetFields } from "./profile-fields";
import { SetupShell } from "./setup-shell";

export function TargetCustomerView() {
  const t = useTranslations("TargetCustomerStep");
  const target = useOnboardingStore((s) => s.targetCustomer);
  const update = useOnboardingStore((s) => s.update);
  const submit = useOnboardingStore((s) => s.submit);
  const errors = targetCustomerErrors(target);

  return (
    <SetupShell step="targetCustomer">
      <StepForm
        title={t("title")}
        description={t("description")}
        backHref={STEP_ROUTES.general}
        nextHref={STEP_ROUTES.productLifecycle}
        errorCount={errors.length}
        onComplete={() => submit("targetCustomer")}
      >
        {(show) => (
          <TargetFields
            value={target}
            invalid={show ? errors : []}
            onChange={(next) => update({ targetCustomer: next })}
          />
        )}
      </StepForm>
    </SetupShell>
  );
}
