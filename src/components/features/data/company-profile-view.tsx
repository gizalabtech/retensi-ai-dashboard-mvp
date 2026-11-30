"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { GeneralFields, ProductFields, TargetFields } from "@/components/features/setup/profile-fields";
import { EditCard, PageTitle } from "@/components/shared/page-parts";
import { toast } from "@/components/shared/toast";
import type { OnboardingData } from "@/data/onboarding";
import { generalErrors, productErrors, targetCustomerErrors } from "@/lib/setup-steps";
import { useOnboardingStore } from "@/store/onboarding";
import { useHydrated } from "@/store/use-hydrated";
import { ProfileSections } from "./profile-sections";

type Section = "general" | "target" | "lifecycle";

export function CompanyProfileView() {
  const t = useTranslations("CompanyProfile");
  const data = useOnboardingStore();
  const ready = useHydrated(useOnboardingStore);
  const [editing, setEditing] = useState<Section | null>(null);

  if (!ready) return null;
  if (editing) return <ProfileEditor section={editing} onClose={() => setEditing(null)} />;

  return (
    <div className="flex flex-col gap-5">
      <PageTitle title={t("title")} />
      <div className="rounded-2xl border bg-background p-4 md:p-6">
        <ProfileSections
          data={data}
          editHrefs={{
            general: () => setEditing("general"),
            target: () => setEditing("target"),
            lifecycle: () => setEditing("lifecycle"),
          }}
        />
      </div>
    </div>
  );
}

/** Perubahan disimpan ke draf dulu; Cancel membuangnya. */
function ProfileEditor({ section, onClose }: { section: Section; onClose: () => void }) {
  const t = useTranslations("CompanyProfile");
  const tp = useTranslations("Profile");
  const update = useOnboardingStore((s) => s.update);
  const [draft, setDraft] = useState<Pick<OnboardingData, "general" | "targetCustomer" | "products">>(() => {
    const s = useOnboardingStore.getState();
    return { general: s.general, targetCustomer: s.targetCustomer, products: s.products };
  });

  const config = {
    general: { title: tp("company"), errors: generalErrors(draft.general), patch: { general: draft.general } },
    target: {
      title: tp("blueprints"),
      errors: targetCustomerErrors(draft.targetCustomer),
      patch: { targetCustomer: draft.targetCustomer },
    },
    lifecycle: { title: tp("lifecycle"), errors: productErrors(draft.products), patch: { products: draft.products } },
  }[section];

  return (
    <EditCard
      title={config.title}
      backLabel={t("back")}
      errorCount={config.errors.length}
      onCancel={onClose}
      onSave={() => {
        update(config.patch);
        toast(t("saved"));
        onClose();
      }}
    >
      {(show) => {
        const invalid = show ? config.errors : [];
        if (section === "general")
          return <GeneralFields value={draft.general} invalid={invalid} onChange={(general) => setDraft({ ...draft, general })} />;
        if (section === "target")
          return (
            <TargetFields
              value={draft.targetCustomer}
              invalid={invalid}
              onChange={(targetCustomer) => setDraft({ ...draft, targetCustomer })}
            />
          );
        return <ProductFields value={draft.products} invalid={invalid} onChange={(products) => setDraft({ ...draft, products })} />;
      }}
    </EditCard>
  );
}
