"use client";

import { useTranslations } from "next-intl";
import { productErrors, STEP_ROUTES } from "@/lib/setup-steps";
import { useOnboardingStore } from "@/store/onboarding";
import { StepForm } from "./form-parts";
import { ProductFields } from "./profile-fields";
import { SetupShell } from "./setup-shell";

export function ProductLifecycleView() {
  const t = useTranslations("ProductLifecycleStep");
  const products = useOnboardingStore((s) => s.products);
  const update = useOnboardingStore((s) => s.update);
  const submit = useOnboardingStore((s) => s.submit);
  const errors = productErrors(products);

  return (
    <SetupShell step="productLifecycle">
      <StepForm
        title={t("title")}
        description={t("description")}
        backHref={STEP_ROUTES.targetCustomer}
        nextHref={STEP_ROUTES.connectData}
        errorCount={errors.length}
        onComplete={() => submit("productLifecycle")}
      >
        {(show) => (
          <ProductFields
            value={products}
            invalid={show ? errors : []}
            onChange={(next) => update({ products: next })}
          />
        )}
      </StepForm>
    </SetupShell>
  );
}
