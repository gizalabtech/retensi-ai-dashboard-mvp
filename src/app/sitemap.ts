import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://dashboard.retensi.id";
  const routes = ["", "/overview", "/journeys", "/customers", "/reports", "/settings"];
  const locales = ["id", "en"];

  return locales.flatMap((locale) =>
    routes.map((route) => ({
      url: `${baseUrl}/${locale}${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: route === "" || route === "/overview" ? 1 : 0.8,
    }))
  );
}
