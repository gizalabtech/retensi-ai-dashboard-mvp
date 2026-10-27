import type { NextConfig } from "next";

// Pengganti `createNextIntlPlugin()`: plugin itu memuat @swc/core, yang menolak
// berjalan di mesin ini (validasi ACL cache native). Alias ini adalah satu-satunya
// yang dibutuhkan next-intl untuk menemukan konfigurasi request di Turbopack.
const nextConfig: NextConfig = {
  turbopack: {
    resolveAlias: {
      "next-intl/config": "./src/i18n/request.ts",
    },
  },
  experimental: {
    cpus: 4,
  },
};

export default nextConfig;
