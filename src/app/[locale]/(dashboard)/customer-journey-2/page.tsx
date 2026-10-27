import { hasLocale } from "next-intl";
import { notFound, redirect } from "next/navigation";
import { routing } from "@/i18n/routing";

/** Mengalihkan rute lama Customer Journey 2 ke Customer Journey utama. */
export default async function CustomerJourney2Page({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const sp = searchParams ? await searchParams : {};
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(sp)) {
    if (typeof v === "string") qs.set(k, v);
    else if (Array.isArray(v)) v.forEach((item) => qs.append(k, item));
  }
  const qStr = qs.toString();

  redirect(`/${locale}/journeys${qStr ? `?${qStr}` : ""}`);
}
