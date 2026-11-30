"use client";

import { useTranslations } from "next-intl";
import { SegmentBadge } from "@/components/shared/badges";
import { TABLE_WRAP, TD, TH } from "@/components/shared/data-parts";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { commandCenterRepository } from "@/data/command-center";
import { SEGMENT_SALES, type Comparator, type PromoLimits, type TierRule } from "@/data/tiering";
import { formatNumber } from "@/lib/format";
import { RFM_SEGMENTS } from "@/lib/rfm-segments";
import { cn } from "@/lib/utils";

const FIELDS = [
  { key: "recencyDays", op: "recencyOp", label: "recency", unit: "days" },
  { key: "frequency", op: "frequencyOp", label: "frequency", unit: "purchases" },
  { key: "monetary", op: "monetaryOp", label: "monetary", unit: "rupiah" },
] as const;

const digits = (v: string) => v.replace(/\D/g, "");

/** Tabel aturan RFM per skor. Tanpa `onChange` tampil sebagai ringkasan baca-saja. */
export function TierTable({
  tiers,
  invalid = [],
  onChange,
}: {
  tiers: TierRule[];
  invalid?: string[];
  onChange?: (tiers: TierRule[]) => void;
}) {
  const t = useTranslations("Tiering");
  return (
    <div className={TABLE_WRAP}>
      <Table>
        <TableHeader className="bg-muted">
          <TableRow>
            <TableHead className={TH}>{t("score")}</TableHead>
            {FIELDS.map((f) => (
              <TableHead key={f.key} className={TH}>
                {t(f.label)}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {tiers.map((tier) => (
            <TableRow key={tier.score}>
              <TableCell className={cn(TD, "min-w-44 whitespace-normal")}>
                <p className="font-semibold">{tier.score}</p>
                <p className="text-2xs text-muted-foreground">{tier.description}</p>
              </TableCell>
              {FIELDS.map((f) => {
                const set = (patch: Partial<TierRule>) =>
                  onChange?.(tiers.map((r) => (r.score === tier.score ? { ...r, ...patch } : r)));
                const name = t("inputLabel", { field: t(f.label), score: tier.score });
                return (
                  <TableCell key={f.key} className={TD}>
                    {onChange ? (
                      <div className="flex items-center gap-1">
                        <div className="relative">
                          <Input
                            inputMode="numeric"
                            aria-label={name}
                            aria-invalid={invalid.includes(`${tier.score}.${f.key}`)}
                            value={tier[f.key]}
                            className={cn("h-10 text-xs md:text-xs", f.key === "monetary" ? "w-32 pl-8" : "w-28 pr-16")}
                            onChange={(e) => set({ [f.key]: digits(e.target.value) })}
                          />
                          <span
                            className={cn(
                              "pointer-events-none absolute top-1/2 -translate-y-1/2 text-2xs text-muted-foreground",
                              f.key === "monetary" ? "left-2.5" : "right-2",
                            )}
                          >
                            {t(`units.${f.unit}`)}
                          </span>
                        </div>
                        <Select value={tier[f.op]} onValueChange={(v) => set({ [f.op]: v as Comparator })}>
                          <SelectTrigger
                            aria-label={`${name}: ${t("comparator")}`}
                            className="text-2xs data-[size=default]:h-10"
                          >
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent position="popper">
                            <SelectItem value="less" className="text-2xs">
                              {t("less")}
                            </SelectItem>
                            <SelectItem value="more" className="text-2xs">
                              {t("more")}
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    ) : (
                      <span className="whitespace-nowrap">
                        <span className="text-muted-foreground">
                          {tier[f.op] === "less" ? t("lessThan") : t("moreThan")}{" "}
                        </span>
                        <strong>
                          {f.key === "monetary" ? `Rp${formatNumber(Number(tier[f.key]), "en")}` : tier[f.key]}
                        </strong>
                        {f.key !== "monetary" && <span className="text-muted-foreground"> {t(`units.${f.unit}`)}</span>}
                      </span>
                    )}
                  </TableCell>
                );
              })}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

/** Batas diskon per segmen; `showStats` menambah kolom customer, transaksi, dan penjualan. */
export function PromoTable({
  promo,
  invalid = [],
  showStats,
  onChange,
}: {
  promo: PromoLimits;
  invalid?: string[];
  showStats?: boolean;
  onChange?: (promo: PromoLimits) => void;
}) {
  const t = useTranslations("Tiering");
  const segments = commandCenterRepository.get("").segments;
  return (
    <div className={TABLE_WRAP}>
      <Table>
        <TableHeader className="bg-muted">
          <TableRow>
            <TableHead className={TH}>{t("segment")}</TableHead>
            {showStats && (
              <>
                <TableHead className={TH}>{t("totalCustomer")}</TableHead>
                <TableHead className={TH}>{t("totalTransaction")}</TableHead>
                <TableHead className={TH}>{t("totalSales")}</TableHead>
              </>
            )}
            <TableHead className={cn(TH, "w-full")}>{t("maxDiscount")}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {RFM_SEGMENTS.map((s) => {
            const [transactions, sales] = SEGMENT_SALES[s.id];
            return (
              <TableRow key={s.id}>
                <TableCell className={TD}>
                  <SegmentBadge id={s.id} />
                </TableCell>
                {showStats && (
                  <>
                    <TableCell className={TD}>
                      {formatNumber(segments.find((x) => x.id === s.id)?.customers ?? 0, "en")}
                    </TableCell>
                    <TableCell className={TD}>{formatNumber(transactions, "en")}</TableCell>
                    <TableCell className={TD}>Rp {formatNumber(sales, "en")}</TableCell>
                  </>
                )}
                <TableCell className={TD}>
                  {onChange ? (
                    <div className="relative min-w-28">
                      <Input
                        inputMode="numeric"
                        maxLength={3}
                        aria-label={t("discountFor", { segment: s.name })}
                        aria-invalid={invalid.includes(s.id)}
                        value={promo[s.id]}
                        className="h-10 pr-8 text-xs md:text-xs"
                        onChange={(e) => onChange({ ...promo, [s.id]: digits(e.target.value) })}
                      />
                      <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-2xs text-muted-foreground">
                        %
                      </span>
                    </div>
                  ) : (
                    <strong>{promo[s.id]}%</strong>
                  )}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
