"use client";

import { useId } from "react";
import { useTranslations } from "next-intl";
import { IconBuildingStore, IconPackage, IconPencil, IconSend, IconTag, type Icon } from "@tabler/icons-react";
import { PromoTable } from "@/components/features/data/tiering-editors";
import { TABLE_WRAP, TD, TH } from "@/components/shared/data-parts";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { OnboardingData } from "@/data/onboarding";
import { Link } from "@/i18n/navigation";

type EditTarget = string | (() => void);

function Section({
  icon: Icon,
  title,
  editHref,
  children,
}: {
  icon: Icon;
  title: string;
  editHref: EditTarget;
  children: React.ReactNode;
}) {
  const t = useTranslations("Common");
  const id = useId();
  return (
    <section aria-labelledby={id} className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h3 id={id} className="flex items-center gap-2 text-sm font-semibold">
          <Icon className="size-4.5 text-brand" aria-hidden />
          {title}
        </h3>
        {typeof editHref === "string" ? (
          <Button asChild variant="outline" size="sm" className="text-xs">
            <Link href={editHref}>
              <IconPencil />
              {t("edit")}
              <span className="sr-only"> {title}</span>
            </Link>
          </Button>
        ) : (
          <Button type="button" variant="outline" size="sm" className="text-xs" onClick={editHref}>
            <IconPencil />
            {t("edit")}
            <span className="sr-only"> {title}</span>
          </Button>
        )}
      </div>
      {children}
    </section>
  );
}

/** Tabel ringkasan; baris yang seluruh selnya kosong tidak ditampilkan. */
function ReadTable({ head, rows }: { head: string[]; rows: string[][] }) {
  const t = useTranslations("Common");
  const filled = rows.filter((r) => r.some((c) => c.trim()));
  return (
    <div className={TABLE_WRAP}>
      <Table>
        <TableHeader className="bg-muted">
          <TableRow>
            {head.map((h) => (
              <TableHead key={h} className={TH}>
                {h}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {filled.length === 0 && (
            <TableRow>
              <TableCell colSpan={head.length} className="py-4 text-center text-xs text-muted-foreground">
                {t("notFilled")}
              </TableCell>
            </TableRow>
          )}
          {filled.map((row, i) => (
            <TableRow key={i}>
              {row.map((cell, j) => (
                <TableCell key={j} className={`${TD} whitespace-normal`}>
                  {cell || "—"}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

/** Ringkasan profil: dipakai langkah Review onboarding dan halaman Company Profile. */
export function ProfileSections({
  data,
  editHrefs,
  showPromo,
}: {
  data: OnboardingData;
  editHrefs: { general: EditTarget; target: EditTarget; lifecycle: EditTarget; promo?: EditTarget };
  showPromo?: boolean;
}) {
  const t = useTranslations("Profile");
  const { general, targetCustomer, products } = data;
  const custom = general.customFields.map((f) => f.name.trim()).filter(Boolean);
  const facts: [string, string][] = [
    [t("brandName"), general.brandName],
    [t("industry"), general.industry],
    [t("posPlatform"), general.posPlatform],
    [t("bspProvider"), general.bspProvider],
    [t("totalContacts"), general.brandName ? general.totalContacts : ""],
    [t("customData"), custom.join(", ")],
  ];

  return (
    <div className="flex flex-col gap-6">
      <Section icon={IconBuildingStore} title={t("company")} editHref={editHrefs.general}>
        <dl className="grid gap-x-6 gap-y-1.5 text-xs sm:grid-cols-[12rem_1fr]">
          {facts.map(([label, value]) => (
            <div key={label} className="contents">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="mb-2 wrap-break-word sm:mb-0">{value || "—"}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section icon={IconSend} title={t("blueprints")} editHref={editHrefs.target}>
        <p className="text-xs">
          <span className="text-muted-foreground">{t("targeting")}: </span>
          {targetCustomer.demographics || "—"}
        </p>
        <ReadTable head={[t("profile"), t("chatStyle")]} rows={targetCustomer.profiles.map((p) => [p.name, p.chatStyle])} />
      </Section>
      <Section icon={IconPackage} title={t("lifecycle")} editHref={editHrefs.lifecycle}>
        <ReadTable
          head={[t("product"), t("cycle"), t("action")]}
          rows={products.map((p) => [p.product, p.cycleDays && t("days", { count: p.cycleDays }), p.action])}
        />
      </Section>
      {showPromo && editHrefs.promo && (
        <Section icon={IconTag} title={t("promo")} editHref={editHrefs.promo}>
          <PromoTable promo={data.promo} />
        </Section>
      )}
    </div>
  );
}
