"use client";

import { useTranslations } from "next-intl";
import { Input } from "@/components/ui/input";
import {
  BSP_OPTIONS,
  INDUSTRY_OPTIONS,
  POS_PLATFORM_OPTIONS,
  type GeneralInfo,
  type LifecycleProduct,
  type TargetCustomer,
} from "@/data/onboarding";
import { localId } from "@/lib/local-id";
import { CONTROL_CLASS, Field, RowList, SelectField } from "./form-parts";

/* Isian profil yang dipakai bersama oleh onboarding dan Company Profile. */

export function GeneralFields({
  value,
  invalid,
  onChange,
}: {
  value: GeneralInfo;
  /** Kosong sampai user mencoba menyimpan. */
  invalid: string[];
  onChange: (value: GeneralInfo) => void;
}) {
  const t = useTranslations("GeneralInfo");
  const ts = useTranslations("Setup");
  const set = (patch: Partial<GeneralInfo>) => onChange({ ...value, ...patch });
  const error = (key: string) => (invalid.includes(key) ? ts("required") : undefined);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label={t("brandName")} error={error("brandName")} className="md:col-span-2">
          {(props) => (
            <Input
              {...props}
              value={value.brandName}
              placeholder={t("brandPlaceholder")}
              autoComplete="organization"
              className={CONTROL_CLASS}
              onChange={(e) => set({ brandName: e.target.value })}
            />
          )}
        </Field>
        <SelectField
          label={t("industry")}
          placeholder={t("selectPlaceholder")}
          value={value.industry}
          options={INDUSTRY_OPTIONS}
          error={error("industry")}
          onChange={(industry) => set({ industry })}
        />
        <SelectField
          label={t("posPlatform")}
          placeholder={t("selectPlaceholder")}
          value={value.posPlatform}
          options={POS_PLATFORM_OPTIONS}
          error={error("posPlatform")}
          onChange={(posPlatform) => set({ posPlatform })}
        />
        <SelectField
          label={t("bspProvider")}
          placeholder={t("selectPlaceholder")}
          value={value.bspProvider}
          options={BSP_OPTIONS}
          error={error("bspProvider")}
          onChange={(bspProvider) => set({ bspProvider })}
        />
        <Field label={t("totalContacts")} error={error("totalContacts")}>
          {(props) => (
            <Input
              {...props}
              type="number"
              min={0}
              step={1}
              inputMode="numeric"
              value={value.totalContacts}
              className={CONTROL_CLASS}
              onChange={(e) => set({ totalContacts: e.target.value })}
            />
          )}
        </Field>
      </div>
      <div className="space-y-3">
        <h3 className="text-sm font-semibold">{t("customData")}</h3>
        <RowList
          caption={t("customData")}
          rows={value.customFields}
          columns={[{ key: "name", label: t("customField"), placeholder: t("customPlaceholder") }]}
          invalid={[]}
          errorText={ts("required")}
          onChange={(customFields) => set({ customFields })}
          createRow={() => ({ id: localId(), name: "" })}
        />
      </div>
    </div>
  );
}

export function TargetFields({
  value,
  invalid,
  onChange,
}: {
  value: TargetCustomer;
  invalid: string[];
  onChange: (value: TargetCustomer) => void;
}) {
  const t = useTranslations("TargetCustomerStep");
  const ts = useTranslations("Setup");

  return (
    <div className="flex flex-col gap-6">
      <div className="space-y-2">
        <h3 className="text-sm font-semibold">{t("targetingHeading")}</h3>
        <Field label={t("demographics")} error={invalid.includes("demographics") ? ts("required") : undefined}>
          {(props) => (
            <textarea
              {...props}
              rows={4}
              value={value.demographics}
              placeholder={t("demographicsPlaceholder")}
              className="w-full rounded-lg border border-input bg-background p-3 text-xs transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20"
              onChange={(e) => onChange({ ...value, demographics: e.target.value })}
            />
          )}
        </Field>
      </div>
      <div className="space-y-3">
        <h3 className="text-sm font-semibold">{t("profilesHeading")}</h3>
        <RowList
          caption={t("profilesHeading")}
          rows={value.profiles}
          columns={[
            { key: "name", label: t("profileName"), placeholder: t("profilePlaceholder") },
            { key: "chatStyle", label: t("chatStyle"), placeholder: t("chatStylePlaceholder"), width: "minmax(0,2fr)" },
          ]}
          invalid={invalid}
          errorText={ts("required")}
          onChange={(profiles) => onChange({ ...value, profiles })}
          createRow={() => ({ id: localId(), name: "", chatStyle: "" })}
        />
      </div>
    </div>
  );
}

export function ProductFields({
  value,
  invalid,
  onChange,
}: {
  value: LifecycleProduct[];
  invalid: string[];
  onChange: (value: LifecycleProduct[]) => void;
}) {
  const t = useTranslations("ProductLifecycleStep");
  const ts = useTranslations("Setup");

  return (
    <RowList
      caption={t("title")}
      rows={value}
      columns={[
        { key: "product", label: t("product"), placeholder: t("productPlaceholder") },
        { key: "cycleDays", label: t("cycle"), placeholder: "0", suffix: t("days"), numeric: true, width: "8rem" },
        { key: "action", label: t("action"), placeholder: t("actionPlaceholder"), width: "minmax(0,1.5fr)" },
      ]}
      invalid={invalid}
      errorText={ts("required")}
      onChange={onChange}
      createRow={() => ({ id: localId(), product: "", cycleDays: "", action: "" })}
    />
  );
}
