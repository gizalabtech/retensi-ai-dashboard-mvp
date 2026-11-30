/**
 * Nilai yang diawali = @ tab atau CR (serta - dan + yang bukan angka/telepon) diberi tanda petik
 * supaya tidak dijalankan sebagai formula saat file dibuka di spreadsheet.
 */
function cell(value: string) {
  const risky = /^[=@\t\r]/.test(value) || (/^[+-]/.test(value) && !/^[+-][\d\s-]*$/.test(value));
  const safe = risky ? `'${value}` : value;
  return /[",\n\r]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
}

export function downloadCsv(filename: string, rows: string[][]) {
  const blob = new Blob([rows.map((r) => r.map(cell).join(",")).join("\r\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
