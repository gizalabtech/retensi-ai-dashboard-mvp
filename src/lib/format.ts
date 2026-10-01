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
