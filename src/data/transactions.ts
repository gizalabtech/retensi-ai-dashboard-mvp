import { RFM_SEGMENTS, type RfmSegmentId } from "@/lib/rfm-segments";

export interface Transaction {
  /** Kunci unik baris. */
  id: string;
  trxId: string;
  customer: string;
  phone: string;
  date: string;
  amount: number;
  /** Diisi BE. Baris kotor belum punya segmen. */
  segment: RfmSegmentId | null;
}

const NAMES = [
  "Aria Pramudita", "Dika Ramadhan", "Sari Wulandari", "Rizky Aditya", "Nina Sari", "Fajar Setiawan",
  "Lina Anggraini", "Tari Melati", "Bima Kurniawan", "Citra Dewi", "Budi Santoso", "Siti Rahmawati",
];

/** Data contoh deterministik; nomor telepon fiktif. */
const clean: Transaction[] = Array.from({ length: 24 }, (_, i) => ({
  id: `t${i + 1}`,
  trxId: `ORD-${String(i + 1).padStart(3, "0")}`,
  customer: NAMES[i % NAMES.length],
  phone: `+62 812-0000-${String(1000 + i)}`,
  date: `2026-10-${String(28 - i).padStart(2, "0")}`,
  amount: 150_000 + (i % 6) * 50_000,
  segment: RFM_SEGMENTS[i % RFM_SEGMENTS.length].id,
}));

const dirty: Transaction[] = [
  { id: "d1", trxId: "ORD-025", customer: "Budi Santoso", phone: "", date: "2026-10-15", amount: 250_000, segment: null },
  { id: "d2", trxId: "ORD-026", customer: "Siti Rahmawati", phone: "81200000000", date: "2026-10-16", amount: 300_000, segment: null },
];

export const SAMPLE_TRANSACTIONS: Transaction[] = [...clean, ...dirty];

/** Validasi di FE untuk umpan balik cepat; BE tetap memvalidasi ulang. */
export const isValidPhone = (phone: string) => /^\+62[\s-]?8[\d\s-]{7,14}$/.test(phone.trim());
