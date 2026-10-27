import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ThemeProvider } from "@/components/theme-provider";
import { routing } from "@/i18n/routing";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as "id" | "en", namespace: "App" });
  const tSeo = await getTranslations({ locale: locale as "id" | "en", namespace: "SEO" });

  const title = tSeo("title");
  const description = tSeo("description");
  const siteUrl = "https://dashboard.retensi.id";
  const ogLocale = locale === "id" ? "id_ID" : "en_US";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: `%s | ${t("name")}`,
    },
    description,
    keywords: tSeo("keywords").split(", "),
    authors: [{ name: "Gizalab", url: "https://gizalab.co" }],
    creator: "Gizalab",
    publisher: "Gizalab",
    applicationName: t("name"),
    generator: "Next.js",
    alternates: {
      canonical: `/${locale}`,
      languages: {
        id: "/id",
        en: "/en",
      },
    },
    icons: {
      icon: [
        { url: "/favicon.svg", type: "image/svg+xml" },
        { url: "/favicon.ico", sizes: "any" },
        { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: [
        { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      ],
      shortcut: ["/favicon.svg"],
    },
    openGraph: {
      type: "website",
      url: `${siteUrl}/${locale}`,
      siteName: t("name"),
      title,
      description,
      locale: ogLocale,
      alternateLocale: locale === "id" ? ["en_US"] : ["id_ID"],
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: "Retensi AI - Autonomous Customer Retention Dashboard",
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: "@gizalabtech",
      site: "@gizalabtech",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: "Retensi AI - Autonomous Customer Retention Dashboard",
        },
      ],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    category: "technology",
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <NextIntlClientProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
