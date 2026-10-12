import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

/** "1 of 4" + bar tipis: campaign yang sedang berjalan dari total campaign segmen. */
export function CampaignProgress({
  running,
  total,
  className,
  barClassName,
}: {
  running: number;
  total: number;
  className?: string;
  barClassName?: string;
}) {
  const t = useTranslations("Journeys2");
  const percent = total > 0 ? Math.min(100, (running / total) * 100) : 0;

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <p className="text-xs tabular-nums">
        <span className="font-medium">{running}</span>{" "}
        <span className="text-muted-foreground">{t("ofTotal", { total })}</span>
      </p>
      <div
        role="progressbar"
        aria-label={t("campaignProgressLabel", { running, total })}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={running}
        className={cn("h-1 w-full overflow-hidden rounded-full bg-muted", barClassName)}
      >
        <div className="h-full rounded-full bg-brand" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
