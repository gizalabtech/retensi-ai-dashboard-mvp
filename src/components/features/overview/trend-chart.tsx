"use client";

import { useLocale, useTranslations } from "next-intl";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import type { OverviewData } from "@/data/overview";
import { formatCompactIDR, formatIDR } from "@/lib/format";

export function TrendChart({ data }: { data: OverviewData }) {
  const t = useTranslations("Overview");
  const locale = useLocale() as "id" | "en";

  const config = {
    repeatOrder: { label: t("pillarRepeat"), color: "var(--chart-1)" },
    crossSell: { label: t("pillarCross"), color: "var(--chart-2)" },
    winback: { label: t("pillarWinback"), color: "var(--chart-3)" },
  } satisfies ChartConfig;

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-xl">{t("trendTitle")}</CardTitle>
        <CardDescription>{t("trendDescription")}</CardDescription>
        <ul className="flex flex-wrap gap-x-5 gap-y-1 pt-2">
          {(Object.keys(config) as Array<keyof typeof config>).map((key) => (
            <li key={key} className="flex items-center gap-2 text-sm">
              <span
                aria-hidden
                className="size-2.5 rounded-full"
                style={{ backgroundColor: config[key].color }}
              />
              {config[key].label}
            </li>
          ))}
        </ul>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="aspect-auto h-72 w-full">
          <BarChart data={data.trend} margin={{ left: 4, right: 4, top: 8 }}>
            <CartesianGrid vertical={false} strokeDasharray="0" />
            <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} fontSize={13} />
            <YAxis
              width={64}
              tickLine={false}
              axisLine={false}
              fontSize={13}
              tickFormatter={(v: number) => formatCompactIDR(v, locale)}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  formatter={(value, name) => (
                    <div className="flex w-full items-center justify-between gap-4">
                      <span className="flex items-center gap-2 text-muted-foreground">
                        <span
                          aria-hidden
                          className="size-2.5 rounded-full"
                          style={{ backgroundColor: `var(--color-${String(name)})` }}
                        />
                        {config[name as keyof typeof config]?.label}
                      </span>
                      <span className="font-medium tabular-nums">
                        {formatIDR(Number(value), locale)}
                      </span>
                    </div>
                  )}
                />
              }
            />
            {/* Celah 2px warna permukaan memisahkan segmen; hanya ujung atas yang membulat. */}
            <Bar dataKey="repeatOrder" stackId="s" fill="var(--color-repeatOrder)" stroke="var(--card)" strokeWidth={2} maxBarSize={24} />
            <Bar dataKey="crossSell" stackId="s" fill="var(--color-crossSell)" stroke="var(--card)" strokeWidth={2} maxBarSize={24} />
            <Bar dataKey="winback" stackId="s" fill="var(--color-winback)" stroke="var(--card)" strokeWidth={2} radius={[4, 4, 0, 0]} maxBarSize={24} />
          </BarChart>
        </ChartContainer>

        <table className="sr-only">
          <caption>{t("trendTable")}</caption>
          <thead>
            <tr>
              <th scope="col" />
              <th scope="col">{t("pillarRepeat")}</th>
              <th scope="col">{t("pillarCross")}</th>
              <th scope="col">{t("pillarWinback")}</th>
            </tr>
          </thead>
          <tbody>
            {data.trend.map((p) => (
              <tr key={p.label}>
                <th scope="row">{p.label}</th>
                <td>{formatIDR(p.repeatOrder, locale)}</td>
                <td>{formatIDR(p.crossSell, locale)}</td>
                <td>{formatIDR(p.winback, locale)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}
