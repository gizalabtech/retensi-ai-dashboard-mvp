/**
 * ID untuk item sementara di UI. Tidak memakai `crypto.randomUUID` karena fungsi itu hanya
 * tersedia di HTTPS/localhost, sedangkan preview bisa dibuka lewat IP jaringan lokal.
 */
export const localId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
