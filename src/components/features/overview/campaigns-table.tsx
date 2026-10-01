"use client";

import { useLocale, useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { CampaignStatus, OverviewData } from "@/data/overview";
import { Link } from "@/i18n/navigation";
import { formatCompactIDR, formatNumber, formatPercent } from "@/lib/format";

const STATUS_VARIANT: Record<CampaignStatus, "default" | "secondary" | "outline"> = {
  running: "default",
  scheduled: "secondary",
  paused: "outline",
  completed: "outline",
};

export function CampaignsTable({ data }: { data: OverviewData }) {
  const t = useTranslations("Overview");
  const ts = useTranslations("Segments");
  const locale = useLocale() as "id" | "en";
  const dash = "—";

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div className="space-y-1">
          <CardTitle className="text-xl">{t("campaignsTitle")}</CardTitle>
          <CardDescription>{t("campaignsDescription")}</CardDescription>
        </div>
        <Button variant="outline" size="sm" asChild>
          <Link href="/campaigns">{t("viewCampaigns")}</Link>
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t("colCampaign")}</TableHead>
              <TableHead className="hidden md:table-cell">{t("colSegment")}</TableHead>
              <TableHead>{t("colStatus")}</TableHead>
              <TableHead className="hidden text-right lg:table-cell">{t("colSent")}</TableHead>
              <TableHead className="hidden text-right lg:table-cell">{t("colRead")}</TableHead>
              <TableHead className="hidden text-right lg:table-cell">{t("colReply")}</TableHead>
              <TableHead className="text-right">{t("colRevenue")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.campaigns.map((c) => {
              const started = c.sent > 0;
              return (
                <TableRow key={c.id}>
                  <TableCell>
                    <span className="block font-medium">{c.name}</span>
                    <span className="text-sm text-muted-foreground">{t(`goal.${c.goal}`)}</span>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">{ts(`${c.segment}.name`)}</TableCell>
                  <TableCell>
                    <Badge variant={STATUS_VARIANT[c.status]}>{t(`status.${c.status}`)}</Badge>
                  </TableCell>
                  <TableCell className="hidden text-right tabular-nums lg:table-cell">
                    {started ? formatNumber(c.sent, locale) : dash}
                  </TableCell>
                  <TableCell className="hidden text-right tabular-nums lg:table-cell">
                    {started ? formatPercent(c.readRate, locale) : dash}
                  </TableCell>
                  <TableCell className="hidden text-right tabular-nums lg:table-cell">
                    {started ? formatPercent(c.replyRate, locale) : dash}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {started ? formatCompactIDR(c.revenue, locale) : dash}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
