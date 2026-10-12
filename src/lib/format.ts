const INTL_LOCALE = { id: "id-ID", en: "en-US" } as const;

type AppLocale = keyof typeof INTL_LOCALE;

/** Rp 248.600.000 (id) / IDR 248,600,000 (en). */
export function formatIDR(amount: number, locale: AppLocale) {
  return new Intl.NumberFormat(INTL_LOCALE[locale], {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replace(/ /g, " ");
}

/** Seperti `formatIDR`, tanpa spasi setelah "Rp" (Rp980.000); dipakai kartu KPI sesuai desain. */
export function formatIDRTight(amount: number, locale: AppLocale) {
  return formatIDR(amount, locale).replace(/^Rp\s/, "Rp");
}

/** Rp 248,6 jt (id) / IDR 248.6M (en). */
export function formatCompactIDR(amount: number, locale: AppLocale) {
  return new Intl.NumberFormat(INTL_LOCALE[locale], {
    style: "currency",
    currency: "IDR",
    notation: "compact",
    maximumFractionDigits: 1,
  })
    .format(amount)
    .replace(/ /g, " ");
}

export function formatNumber(value: number, locale: AppLocale) {
  return new Intl.NumberFormat(INTL_LOCALE[locale]).format(value);
}

export function formatPercent(value: number, locale: AppLocale, digits = 1) {
  return `${new Intl.NumberFormat(INTL_LOCALE[locale], {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value)}%`;
}

/** Bilangan bertanda untuk delta: +12,8 / −0,9. */
export function formatSigned(value: number, locale: AppLocale, digits = 1) {
  const abs = new Intl.NumberFormat(INTL_LOCALE[locale], {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(Math.abs(value));
  return `${value < 0 ? "−" : "+"}${abs}`;
}

/**
 * Waktu sinkron terakhir dalam format Inggris tetap, mis. "Tue, Oct 6 2026, 9:12" (WIB).
 * Zona waktu dikunci supaya server dan klien menghasilkan teks yang sama.
 */
export function formatLastUpdated(date: Date) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hourCycle: "h23",
      timeZone: "Asia/Jakarta",
    })
      .formatToParts(date)
      .map((p) => [p.type, p.value]),
  );
  return `${parts.weekday}, ${parts.month} ${parts.day} ${parts.year}, ${Number(parts.hour)}:${parts.minute}`;
}
