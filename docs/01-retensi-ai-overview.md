# Retensi AI — Ringkasan dari Deck (v1.3)

> Sumber: `resources/[IND] Deck Retensi AI v1.3.pdf` (Sept 2026, www.retensi.id)
> Tujuan dokumen ini: memperkenalkan apa itu Retensi AI sebelum masuk ke planning dashboard.

---

## 1. Apa itu Retensi AI?

Platform **AI-driven customer retention** yang mengotomatisasi seluruh alur retensi pelanggan (repeat order, cross-sell, winback) lewat WhatsApp/Email, tanpa tim internal harus mengolah data secara manual.

- **Tagline:** *"It's Time to Boost Sales Through Repeat Order!"*
- **Janji produk:** *"Satu Dashboard, Satu Tombol Otonom. AI mengatur seluruh alur retensi 24/7."*
- **Pendekatan:** *Zero-infrastructural friction* — berupa *smart overlay* di atas ekosistem BSP (WhatsApp Business Solution Provider) yang sudah dipakai brand.

## 2. Masalah yang Diselesaikan

| Tantangan | Ringkasan |
|---|---|
| **Finansial** | ±80% budget marketing habis untuk iklan akuisisi (Meta/Google/TikTok), sementara konsumen hanya beli 1x lalu hilang ("keranjang belanja bocor"). |
| **Operasional** | Tim marketing kelelahan mengurus data manual; kampanye tidak sempat dievaluasi; risiko mass-blast membuat nomor WhatsApp brand diblokir. |
| **Utilisasi Data** | Ribuan kontak hanya jadi tumpukan list. 1.000 database pasif yang tidak disapa = potensi ratusan juta rupiah/bulan hilang. |
| **Prediksi Keuangan** | Fokus pada target penjualan baru, buta terhadap nominal Rupiah yang hilang akibat pelanggan tidak repeat order. |

## 3. Kenapa Retensi?

- Akuisisi **5–25x lebih mahal** daripada mempertahankan pelanggan lama.
- Pelanggan loyal membeli lebih banyak dan lebih sering.
- Operasional lebih efisien (pelanggan lama sudah paham produk).
- Word of mouth gratis.
- Peningkatan retensi 5% → profitabilitas naik **25–95%** (Bain & Company / Fred Reichheld & Earl Sasser, Harvard Business School).

**3 dampak bisnis:** (1) Meningkatkan Sales, (2) Meningkatkan Loyalitas, (3) Efisiensi Cost.

## 4. Solusi End-to-End (4 Pilar Layanan)

| Layanan | Tipe | Isi |
|---|---|---|
| **Retensi.ai Advisory Hub** | Strategy | Konsultasi strategis, audit awal, desain customer journey. |
| **Retensi.ai Co-Pilot Squad** | Team Program | Managed service — tim ahli bertindak sebagai divisi CRM outsourcing + laporan berkala. |
| **Retensi.ai Core Platform** | Tools | Software AI 24/7: memproses data transaksi, segmentasi, kampanye, dan analisa otonom. **← inilah yang akan jadi dashboard kita.** |
| **Retensi.ai Academy** | Training | Pelatihan framework, Customer Journey, CRM, Data Science, tata kelola metrik untuk tim internal. |

## 5. Arsitektur Sistem

```
[DATA INGESTION]                 [RETENSI.AI LAYER]              [ACTION / TRIGGER]
POS / ERP, Omnichannel,   -->    Core Platform (AI)     -->     API ke BSP → kirim WhatsApp/Email
Loyalty, E-commerce, dll         (overlay di atas BSP)           + close-loop ke chatbot
```

## 6. The Quad-Engine AI Framework

1. **Dynamic RFM Clustering** — segmentasi Recency, Frequency, Monetary secara real-time dan adaptif.
2. **Autonomous Journey Allocation** — menentukan perjalanan interaksi (edukasi, konfirmasi kepuasan/CSAT, promo) di tiap siklus pelanggan.
3. **Generative Persona Copywriter** — pesan massal jadi narasi personal via NLP/LLM sesuai profil psikografis.
4. **Predictive Churn Mitigation** — model klasifikasi untuk mendeteksi anomali siklus belanja individu dan memicu penyelamatan sebelum retensi putus.

## 7. Sembilan Segmen Pelanggan (Dynamic Clusters)

| # | Segmen | Strategi utama |
|---|---|---|
| 1 | **Champions** (Paling Setia) | Beli paling sering & terbesar; dikunci **tanpa diskon** untuk jaga margin. |
| 2 | **Loyal Customers** (Setia) | Belanja teratur; rekomendasi produk pendamping untuk naikkan **AOV**. |
| 3 | **Potential Loyalist** (Berpotensi Loyal) | Pembeli baru bervolume baik; didorong masuk **program keanggotaan**. |
| 4 | **Recent Customers** (Pelanggan Baru) | Baru transaksi pertama; dijaga lewat **survei kepuasan**. |
| 5 | **Promising** (Menjanjikan) | Baru & potensial tapi pasif; **voucher minimal belanja** untuk percepat pembelian ke-2. |
| 6 | **Needs Attention** (Butuh Perhatian) | Pelanggan lama bernilai tinggi yang mulai jarang datang; **survei kepuasan** segera. |
| 7 | **About to Sleep** (Mulai Menjauh) | Di bawah rata-rata, hampir hilang minat; **pendekatan emosional kustom**. |
| 8 | **At Risk** (Zona Bahaya) | Mantan pelanggan besar; **kupon agresif berbatas waktu**. |
| 9 | **Hibernating / Lost** (Hilang) | Tidur lama; **reaktivasi berkala** saat gajian/ulang tahun. |

## 8. Success Metrics (Kandidat KPI Dashboard)

**Metrik performa**

| Metrik | Definisi |
|---|---|
| **Customer Lifetime Value (CLV)** | Peningkatan total kontribusi belanja satu pelanggan dalam 1 tahun. |
| **Repeat Order Rate (ROR)** | % pelanggan lama yang bertransaksi lebih dari 1x. |
| **Retention Rate (RR)** | % pelanggan aktif yang berhasil dipertahankan. |
| **Churn Rate (CR)** | % pelanggan pasif yang hilang karena tidak aktif belanja (deteksi dini). |
| **Winback Rate** | Efektivitas reaktivasi pelanggan kritis agar kembali aktif. |

**Metrik nilai Rupiah**

| Metrik | Definisi |
|---|---|
| **Retention Sales** | Total uang tunai dari transaksi repeat order pelanggan. |
| **Potensi Sales** | Estimasi uang baru jika pelanggan pasif digerakkan lewat intervensi AI. |
| **Potensi Churn** | Nilai uang dari pelanggan di zona bahaya (About to Sleep & At Risk) yang hangus bila didiamkan. |
| **Churn Sales** | Nilai uang dari pelanggan yang benar-benar berhenti dan pindah ke kompetitor. |

## 9. Model Bisnis & Paket (Core Platform)

| | **Starter** | **Professional** | **Enterprise** |
|---|---|---|---|
| Target | Brand D2C berkembang | Brand omnichannel mapan | Korporat & ritel skala besar |
| Harga | Rp 5 jt/bln | Rp 10 jt/bln | Custom, mulai Rp 20 jt+ |
| Setup fee | Rp 5 jt | Rp 10 jt | Custom |
| Batas CDP | maks. 10.000 kontak | maks. 100.000 kontak | >100.000 (custom) |
| Kuota AI | 10.000 pesan persona/bln | 100.000 pesan persona/bln | Dedicated (uncapped) |
| Modul AI Engine | Non-integration | Full features | Custom AI training + dedicated API |
| Konsultasi strategi | Add-on | 1x review session/bulan | Dedicated strategic advisor |
| Reporting | Campaign performance | Dual-layer report + ROI dashboard | Custom BI dashboard integration |

- **Garansi 100%:** jika setelah 3 bulan penuh tidak ada kenaikan **Retention Sales**, dapat 3 bulan gratis tambahan.
- Harga di luar biaya kirim WhatsApp dari BSP.

## 10. Proyeksi Finansial di Deck

**Substitusi OpEx staf** (tanpa software butuh min. 3 orang): CRM Specialist Rp9,5 jt + Data Analyst Rp9 jt + CS/Admin Chat Rp5,73 jt = **Rp24,23 jt/bln**. Dengan Professional Plan (Rp10 jt) → **hemat Rp14,23 jt/bln (Rp170,76 jt/tahun)**.

**Business Metrics Calculator** (contoh: 10.000 kontak, AOV Rp500.000, WA Rp600/pesan)

| Input / Output | Nilai |
|---|---|
| Target Repeat Order (Pilar 1) | 10% → Rp500.000.000 |
| Target Cross-selling (Pilar 2) | 5% → Rp250.000.000 |
| Target Winback (Pilar 3) | 0% → Rp0 |
| **Total pendapatan yang diselamatkan AI** | **Rp750.000.000** |
| Biaya platform + jasa (setup + Professional 1 th) | Rp130.000.000 |
| Biaya campaign (WA dll) | Rp18.000.000 |
| **Total cost** | **Rp148.000.000** |
| **ROI** | **406,76%** |

> Catatan: hasil ekstraksi teks PDF untuk bagian kalkulator agak acak urutannya; angka di atas sudah dicocokkan ulang secara logika (750 jt − 148 jt) / 148 jt = 406,76%.

## 11. Use Case di Deck (Contoh Alur Journey)

**Optic Store** — persona *Pak Budi* (Professional, bahasa formal)
1. **Hari 1–14:** *Recent Customers* → pesan edukasi adaptasi lensa (0% jualan).
2. **Bulan ke-4:** turun ke *Needs Attention* → tawaran value (fitting & pembersihan lensa gratis).
3. **Bulan ke-12:** masuk *At Risk* → undangan cek mata tahunan gratis (reaktivasi).

**Beauty Clinic** — persona *Kak Amel* (Young/Early Jobber, bahasa kasual)
1. **Hari 3–28:** *Potential Loyalist* → edukasi & cross-selling (sunscreen, dll).
2. **Hari 28:** trigger **repurchase reminder** tepat tanggal gajian (krim 15gr habis).
3. **Hari 35:** chat diabaikan → turun ke *About to Sleep* → penawaran emosional (free ongkir + voucher 15%).

Pola yang terlihat: **segmen berpindah otomatis berdasarkan perilaku → AI mengganti strategi & gaya bahasa di tiap fase.**

## 12. Kontak

Yanuar Rezqi — yanu@retensi.id — +62 811 179 1817 — CTA: *"Start Your Free Audit & Trial Today!"*

---

## Kaitannya dengan Dashboard yang Akan Dibuat

Dari deck, Core Platform = "satu dashboard". Tiga tujuan yang kamu sebut memetakan ke deck seperti ini:

| Tujuan dashboard | Pijakan di deck |
|---|---|
| Meningkatkan **Customer Lifetime Value** | CLV, ROR, RR, Retention Sales, Potensi Sales |
| **Segmentasi customer** | 9 cluster RFM dinamis + Churn/Potensi Churn |
| **AI Campaign creation** | Autonomous Journey, Generative Persona Copywriter, kuota pesan AI, trigger via BSP |

## Pertanyaan Terbuka untuk Tahap Planning Berikutnya

1. Dashboard ini untuk **siapa**: end-user brand (CRM/marketing), atau juga internal tim Retensi (Co-Pilot Squad)?
2. Apakah ini **prototype/mock UI** dengan data dummy, atau terhubung ke backend/data nyata?
3. Scope halaman: overview saja, atau sekaligus halaman Segmentasi & Campaign?
4. Perlu **plan-awareness** (Starter vs Professional vs Enterprise; kuota CDP & pesan AI) di UI?
5. Ada preferensi tech stack, brand guideline (warna/logo), dan bahasa UI (ID/EN)?
