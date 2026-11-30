import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  // MVP: UI bahasa Inggris dulu. Untuk mengaktifkan bahasa Indonesia, tambahkan "id" di sini
  // dan lengkapi src/messages/id.json.
  locales: ["en"],
  defaultLocale: "en",
});

export type Locale = (typeof routing.locales)[number];
