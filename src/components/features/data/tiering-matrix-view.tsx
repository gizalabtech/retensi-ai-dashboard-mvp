"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { IconPencil } from "@tabler/icons-react";
import { RegenerateButton } from "@/components/features/setup/later-steps";
import { EditCard, PageTitle } from "@/components/shared/page-parts";
import { toast } from "@/components/shared/toast";
import { Button } from "@/components/ui/button";
import { promoErrors, SUGGESTED_TIERS, tierErrors } from "@/data/tiering";
import { useOnboardingStore } from "@/store/onboarding";
import { useHydrated } from "@/store/use-hydrated";
import { PromoTable, TierTable } from "./tiering-editors";

export function TieringMatrixView() {
  const t = useTranslations("TieringPage");
  const tc = useTranslations("Common");
  const tiers = useOnboardingStore((s) => s.tiers);
  const promo = useOnboardingStore((s) => s.promo);
  const update = useOnboardingStore((s) => s.update);
  const ready = useHydrated(useOnboardingStore);
  const [editing, setEditing] = useState<"tiers" | "promo" | null>(null);

  if (!ready) return null;
  if (editing === "tiers") return <TierEditor onClose={() => setEditing(null)} />;
  if (editing === "promo") return <PromoEditor onClose={() => setEditing(null)} />;

  const editButton = (target: "tiers" | "promo", name: string) => (
    <Button type="button" variant="outline" size="sm" className="text-xs" onClick={() => setEditing(target)}>
      <IconPencil />
      {tc("edit")}
      <span className="sr-only"> {name}</span>
    </Button>
  );

  return (
    <div className="flex flex-col gap-5">
      <PageTitle title={t("title")} />
      <section aria-labelledby="cluster-title" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="cluster-title" className="text-lg font-semibold">
            {t("cluster")}
          </h2>
          <div className="flex flex-wrap gap-2">
            <RegenerateButton onConfirm={() => update({ tiers: SUGGESTED_TIERS })} />
            {editButton("tiers", t("cluster"))}
          </div>
        </div>
        <TierTable tiers={tiers} />
      </section>
      <section aria-labelledby="promo-title" className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 id="promo-title" className="text-lg font-semibold">
            {t("promo")}
          </h2>
          {editButton("promo", t("promo"))}
        </div>
        <PromoTable promo={promo} showStats />
      </section>
    </div>
  );
}

function TierEditor({ onClose }: { onClose: () => void }) {
  const t = useTranslations("TieringPage");
  const update = useOnboardingStore((s) => s.update);
  const [draft, setDraft] = useState(() => useOnboardingStore.getState().tiers);
  const errors = tierErrors(draft);
  return (
    <EditCard
      title={t("cluster")}
      backLabel={t("back")}
      errorCount={errors.length}
      onCancel={onClose}
      onSave={() => {
        update({ tiers: draft });
        toast(t("saved"));
        onClose();
      }}
    >
      {(show) => <TierTable tiers={draft} invalid={show ? errors : []} onChange={setDraft} />}
    </EditCard>
  );
}

function PromoEditor({ onClose }: { onClose: () => void }) {
  const t = useTranslations("TieringPage");
  const update = useOnboardingStore((s) => s.update);
  const [draft, setDraft] = useState(() => useOnboardingStore.getState().promo);
  const errors = promoErrors(draft);
  return (
    <EditCard
      title={t("promo")}
      backLabel={t("back")}
      errorCount={errors.length}
      onCancel={onClose}
      onSave={() => {
        update({ promo: draft });
        toast(t("saved"));
        onClose();
      }}
    >
      {(show) => <PromoTable promo={draft} invalid={show ? errors : []} showStats onChange={setDraft} />}
    </EditCard>
  );
}
