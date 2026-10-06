// Util rentang waktu untuk dashboard. Semua tanggal berupa string ISO "YYYY-MM-DD"
// dan dihitung di UTC supaya hasilnya stabil antar server/client.

export type RangePreset = "today" | "7d" | "30d" | "custom";
export const RANGE_PRESETS: RangePreset[] = ["today", "7d", "30d", "custom"];

export interface DateRange {
  from: string;
  to: string;
}

export interface ResolvedRange {
  preset: RangePreset;
  range: DateRange;
  /** Rentang sebelumnya dengan panjang sama, tepat sebelum `range`. */
  previous: DateRange;
  /** Jumlah hari dalam `range` (inklusif). */
  days: number;
}

/**
 * "Hari ini" untuk data dummy. Dibuat tetap (bukan `new Date()`) supaya fixture
 * deterministik dan tidak beda antara server dan client. Ganti saat data asli tersambung.
 */
export const DUMMY_TODAY = "2026-10-01";
/** Batas paling awal yang boleh dipilih di custom range. */
export const MIN_DATE = "2025-01-01";

const DAY_MS = 86_400_000;

const parse = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
};
const format = (ms: number) => new Date(ms).toISOString().slice(0, 10);

export function addDays(iso: string, days: number) {
  return format(parse(iso) + days * DAY_MS);
}

/** Jumlah hari inklusif dari `from` sampai `to`. */
export function daysBetween(from: string, to: string) {
  return Math.round((parse(to) - parse(from)) / DAY_MS) + 1;
}

export function isISODate(value: string | null | undefined): value is string {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const ms = parse(value);
  return !Number.isNaN(ms) && format(ms) === value;
}

function clamp(iso: string, min: string, max: string) {
  return iso < min ? min : iso > max ? max : iso;
}

export function presetRange(preset: Exclude<RangePreset, "custom">): DateRange {
  const length = preset === "today" ? 1 : preset === "7d" ? 7 : 30;
  return { from: addDays(DUMMY_TODAY, -(length - 1)), to: DUMMY_TODAY };
}

/** Terjemahkan parameter URL jadi rentang valid; nilai ngawur jatuh ke 30 hari terakhir. */
export function resolveRange(
  preset: RangePreset,
  from?: string | null,
  to?: string | null,
): ResolvedRange {
  let range: DateRange;
  if (preset === "custom" && isISODate(from) && isISODate(to)) {
    const end = clamp(to, MIN_DATE, DUMMY_TODAY);
    const start = clamp(from, MIN_DATE, end);
    range = { from: start, to: end };
  } else {
    range = presetRange(preset === "custom" ? "30d" : preset);
  }

  const days = daysBetween(range.from, range.to);
  const prevTo = addDays(range.from, -1);
  return {
    preset,
    range,
    previous: { from: addDays(prevTo, -(days - 1)), to: prevTo },
    days,
  };
}

const INTL_LOCALE = { id: "id-ID", en: "en-US" } as const;

/**
 * "2 Sep – 1 Okt 2026" (id) / "Sep 2 – Oct 1, 2026" (en); beda tahun: tahun ditulis di kedua
 * ujung; satu hari: "1 Okt 2026".
 *
 * Sengaja tidak memakai `Intl.DateTimeFormat#formatRange`: pemisah rentangnya (thin space/en dash)
 * berbeda antara ICU Node dan browser, sehingga memicu hydration mismatch.
 */
export function formatRange(range: DateRange, locale: keyof typeof INTL_LOCALE) {
  const make = (withYear: boolean) =>
    new Intl.DateTimeFormat(INTL_LOCALE[locale], {
      day: "numeric",
      month: "short",
      ...(withYear ? { year: "numeric" as const } : {}),
      timeZone: "UTC",
    });
  const a = parse(range.from);
  const b = parse(range.to);
  if (a === b) return make(true).format(a);
  const sameYear = range.from.slice(0, 4) === range.to.slice(0, 4);
  return `${make(!sameYear).format(a)} – ${make(true).format(b)}`;
}
