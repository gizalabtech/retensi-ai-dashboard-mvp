/**
 * 9 segmen RFM sesuai desain MVP. Penentuan segmen tiap customer dihitung di BE;
 * FE hanya menampilkan hasilnya.
 */
export const RFM_SEGMENTS = [
  { id: "champions", code: "P1", name: "Champions", color: "#22c55e" },
  { id: "loyal", code: "P2", name: "Loyal Customers", color: "#16a34a" },
  { id: "potentialLoyalist", code: "P3", name: "Potential Loyalist", color: "#3b82f6" },
  { id: "newCustomers", code: "P4", name: "New Customers", color: "#2563eb" },
  { id: "promising", code: "P5", name: "Promising", color: "#eab308" },
  { id: "needsAttention", code: "P6", name: "Needs Attention", color: "#ca8a04" },
  { id: "aboutToSleep", code: "P7", name: "About to Sleep", color: "#f97316" },
  { id: "atRisk", code: "P8", name: "At Risk", color: "#ea580c" },
  { id: "hibernating", code: "P9", name: "Hibernating / Lost", color: "#ef4444" },
] as const;

export type RfmSegmentId = (typeof RFM_SEGMENTS)[number]["id"];

/** Segmen yang dihitung sebagai churn; sisanya customer aktif. */
export const CHURN_SEGMENTS: readonly RfmSegmentId[] = ["aboutToSleep", "atRisk", "hibernating"];
