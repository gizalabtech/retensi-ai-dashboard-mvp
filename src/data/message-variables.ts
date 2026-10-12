// Variabel customer yang bisa dipakai di pesan campaign WhatsApp. Diisi otomatis per customer saat
// dikirim (oleh BSP), jadi data asli tidak pernah tampil di dashboard. Hanya data transaksi dan nama
// panggilan; data profil (telepon, email, alamat) tidak tersedia sebagai variabel.

export type MessageVariableToken = "name" | "product" | "last_purchase_date" | "store";

export interface MessageVariable {
  /** Token di dalam kurung kurawal, mis. `name` → `{name}`. */
  token: MessageVariableToken;
  /** Contoh nilai untuk panduan (dummy). */
  example: string;
}

export const MESSAGE_VARIABLES: MessageVariable[] = [
  { token: "name", example: "Rina" },
  { token: "product", example: "Softlens Daily" },
  { token: "last_purchase_date", example: "12 Sep 2026" },
  { token: "store", example: "Optik Nusantara" },
];
