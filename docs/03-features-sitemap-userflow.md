# Retensi AI Dashboard — Feature Map, Sitemap & User Flow

> Status: draft v0.4 · Melengkapi [02-planning.md](02-planning.md).
> Perubahan v0.4: role disederhanakan jadi 2 (**Admin** dan **Operator**).
> Kolom paket: ✅ = tersedia, kosong = gak tersedia (tampil locked) · Prioritas: **P0** = dibangun di fase visual, **P1** = menyusul setelah P0, **P2** = prioritas rendah, dikerjain setelah P1, **Later** = di luar scope sekarang.
> Perubahan v0.3: nambah modul **K. Product Lifecycle** (siklus hidup produk sebagai dasar rekomendasi campaign), tujuan campaign diperluas, field mapping diperluas sampai level SKU.
> Perubahan v0.2: Auth & profil naik ke P0, bahasa & tema turun ke P2. Segments + Customers + Campaigns digabung jadi **Customer Journey**. Customer gak punya data profil (cuma `customer_id` + nama yang di-masking).

---

## 1. Feature Map

### 1.1 Ringkasan modul

| # | Modul | Tujuan |
|---|---|---|
| A | Akun & Autentikasi | Login, registrasi, lupa password, profil user (P0). Preferensi bahasa/tema (P2). |
| B | Workspace & Akses | Kelola banyak bisnis, member, role, paket, dan pemakaian. |
| C | Integrations | Connect BSP WhatsApp dan POS/CRM/ERP (multi data source). |
| D | Overview | Ringkasan bisnis aktif: uang yang diselamatkan, uang yang terancam, aksi berikutnya. |
| **E–H** | **Customer Journey** | Satu modul dengan empat tab: **E Segments** (9 cluster RFM), **F Customers** (list & detail customer ber-`customer_id`), **G Campaigns** (bikin, jalanin, pantau; AI di Pro+), **H Autonomous Journey** (alur otonom, baru entry point). |
| I | Reports | Performa campaign dan ROI. |
| J | Lintas-modul | Locked/upgrade, notifikasi, bantuan, empty/error state. |
| K | Product Lifecycle | Katalog siklus hidup produk (estimasi siklus, toleransi churn, tindakan default) buat memperkirakan kapan customer butuh beli lagi dan apa yang pas ditawarin. |

### 1.2 Daftar fitur detail

**Cara baca kolom paket:** ✅ = fitur tersedia di paket itu · **kosong** = gak tersedia (di UI tampil locked: preview blur + badge paket + CTA upgrade).

#### A. Akun & Autentikasi
| ID | Fitur | Deskripsi | Starter | Pro | Enterprise | Prioritas |
|---|---|---|:-:|:-:|:-:|:-:|
| A1 | Login / logout | Email + password. UI-only dulu. | ✅ | ✅ | ✅ | P0 |
| A2 | Registrasi & lupa password | Bikin akun (nama, email, password; bisa juga daftar lewat link undangan) dan reset password. UI-only dulu. | ✅ | ✅ | ✅ | P0 |
| A3 | Profil user | Nama, email, avatar, ganti password. Halaman `/settings/profile`. | ✅ | ✅ | ✅ | P0 |
| A4 | Preferensi bahasa | Toggle ID ↔ EN (istilah metrik tetap Inggris), disimpan per user. UI default tetap Bahasa Indonesia. Fondasi i18n sudah terpasang, yang ditunda cuma UI settings-nya. | ✅ | ✅ | ✅ | P2 |
| A5 | Preferensi tema | Light / dark / system. Fondasi `next-themes` sudah terpasang, yang ditunda cuma UI settings-nya. | ✅ | ✅ | ✅ | P2 |

#### B. Workspace & Akses
| ID | Fitur | Deskripsi | Starter | Pro | Enterprise | Prioritas |
|---|---|---|:-:|:-:|:-:|:-:|
| B1 | Workspace switcher | Pilih bisnis aktif di topbar. Nampilin nama, paket, dan role user di bisnis itu. | ✅ | ✅ | ✅ | P0 |
| B2 | Buat / tambah bisnis | Tambah akun bisnis baru ke user yang sama (dengan pilihan paket). | ✅ | ✅ | ✅ | P1 |
| B3 | Profil bisnis | Nama, industri, logo, timezone, mata uang. | ✅ | ✅ | ✅ | P1 |
| B4 | Manajemen member | List member, invite lewat email, ubah role, cabut akses. | ✅ | ✅ | ✅ | P0 |
| B5 | Role & izin | Dua role: Admin dan Operator (matriks di bagian 3). | ✅ | ✅ | ✅ | P0 |
| B6 | Plan & usage | Paket aktif, pemakaian kontak CDP dan pesan AI vs batas, tombol upgrade. | ✅ | ✅ | ✅ | P0 |
| B7 | Plan gating | `LockedSection` + helper `can(role, plan, feature)`. Ada switcher paket/role untuk demo. | ✅ | ✅ | ✅ | P0 |

#### C. Integrations
| ID | Fitur | Deskripsi | Starter | Pro | Enterprise | Prioritas |
|---|---|---|:-:|:-:|:-:|:-:|
| C1 | Katalog integrasi | Dua tab: **BSP WhatsApp** (Qiscus, Mekari Qontak, Halo AI, Barantum, Pancake, Cekat.AI, mimin, ivosights, dst.) dan **POS/CRM/ERP** (Dynamics CRM, Salesforce, ESB, Moka, HubSpot, Oracle Cloud CX, Odoo, Majoo, SAP CX, Zoho CRM, Pipedrive, dst.). | ✅ | ✅ | ✅ | P0 |
| C2 | Koneksi self-serve | Form kredensial/API per vendor, plus test connection. | ✅ | ✅ | ✅ | P0 |
| C3 | Wizard Integration Setup | Request pemasangan oleh tim Retensi: pilih sistem → info teknis/PIC → jadwal → kirim. Status jadi "Menunggu tim Retensi". | ✅ | ✅ | ✅ | P0 |
| C4 | Multi koneksi | Boleh lebih dari satu data source **dan** lebih dari satu BSP per bisnis. | ✅ | ✅ | ✅ | P0 |
| C5 | Status & kesehatan koneksi | Belum terhubung / Menghubungkan / Terhubung / Sinkron berjalan / Error. Plus terakhir sinkron dan jumlah record. | ✅ | ✅ | ✅ | P0 |
| C6 | Field mapping | Petakan kolom transaksi/customer ke Recency, Frequency, Monetary, plus **level item** (SKU, kategori, qty, tanggal) yang dibutuhin Product Lifecycle (K). | ✅ | ✅ | ✅ | P1 |
| C7 | Sinkron manual & log | Tombol sync ulang, riwayat sinkron, detail error. | ✅ | ✅ | ✅ | P1 |
| C8 | Bantuan integrasi | Tombol bantuan per kartu (hubungi tim / dokumentasi). | ✅ | ✅ | ✅ | P0 |
| C9 | Putus / ganti koneksi | Disconnect, ganti kredensial. Cuma Admin. | ✅ | ✅ | ✅ | P1 |

#### D. Overview
| ID | Fitur | Deskripsi | Starter | Pro | Enterprise | Prioritas |
|---|---|---|:-:|:-:|:-:|:-:|
| D1 | KPI row | Retention Sales, CLV, Repeat Order Rate, Retention Rate, Churn Rate, Winback Rate + tren vs periode lalu. | ✅ | ✅ | ✅ | P0 |
| D2 | Uang di risiko | Potensi Churn, Churn Sales, Potensi Sales (nominal Rupiah). | ✅ | ✅ | ✅ | P0 |
| D3 | Distribusi segmen | Visual 9 cluster: jumlah customer + nilai Rupiah. | ✅ | ✅ | ✅ | P0 |
| D4 | Tren Retention Sales | Chart waktu: repeat order vs cross-sell vs winback. | ✅ | ✅ | ✅ | P0 |
| D5 | Rekomendasi aksi (Next best action) | Saran berbasis AI, mis. "128 customer At Risk → jalanin winback". | | ✅ | ✅ | P0 |
| D6 | Campaign aktif | Ringkasan campaign yang lagi jalan + performa singkat. | ✅ | ✅ | ✅ | P0 |
| D7 | Kuota | Pemakaian kontak CDP & pesan AI. | ✅ | ✅ | ✅ | P0 |
| D8 | ROI ringkas | Investasi vs Retention Sales. | | ✅ | ✅ | P0 |
| D9 | Filter periode & perbandingan | 7/30/90 hari, custom, bandingin dengan periode sebelumnya. | ✅ | ✅ | ✅ | P0 |
| D10 | Onboarding checklist / empty state | Connect data source → connect BSP → sinkron pertama. | ✅ | ✅ | ✅ | P0 |
| D11 | Badge kesegaran data | "Data diperbarui X menit lalu", plus warning kalau sinkron error. | ✅ | ✅ | ✅ | P0 |

#### Customer Journey (E–H)

Satu modul di sidebar dengan empat tab: **Segments · Customers · Campaigns · Autonomous Journey (🔒)**. Alurnya satu rangkaian: lihat segmen → lihat customer di dalamnya → bikin campaign → pantau hasil. Jadi pindah antar tab gak bikin konteks hilang (mis. segmen yang dipilih kebawa ke list customer dan wizard campaign). ID fitur E–H tetap dipakai supaya referensi lama gak rusak.

**Prinsip data customer (berlaku untuk E–H dan Reports):**
- Retensi **gak ngumpulin data profil customer** (nama asli, telepon, email, alamat, dsb.). Yang disimpan cuma identitas teknis dan data perilaku (transaksi, pesan, skor RFM).
- Tiap customer punya **`customer_id`** sebagai identitas utama di seluruh UI: tabel, detail, search, export, dan laporan.
- **Nama customer ditampilin di-masking** (contoh: `Amel Sari` → `A*** S***`). Fungsinya cuma pembeda visual, bukan identitas. Nama asli gak pernah ditampilin atau di-export.
- Search dan filter customer pakai `customer_id` (bukan nama).

#### E. Customer Journey › Segments
| ID | Fitur | Deskripsi | Starter | Pro | Enterprise | Prioritas |
|---|---|---|:-:|:-:|:-:|:-:|
| E1 | Peta 9 cluster | Grid/matriks: Champions, Loyal Customers, Potential Loyalist, Recent Customers, Promising, Needs Attention, About to Sleep, At Risk, Hibernating/Lost. Tiap kartu: jumlah, nilai Rupiah, tren. | ✅ | ✅ | ✅ | P0 |
| E2 | Detail cluster | Definisi, strategi yang disarankan, list customer (`customer_id` + nama di-masking), tren keluar-masuk cluster. | ✅ | ✅ | ✅ | P0 |
| E3 | Pergerakan antar segmen | Diagram alur perpindahan (mis. Recent → Needs Attention → At Risk). | ✅ | ✅ | ✅ | P1 |
| E4 | CTA "Buat campaign untuk segmen ini" | Buka wizard campaign dengan segmen sudah terisi. | ✅ | ✅ | ✅ | P0 |
| E5 | Export segmen | CSV list customer dalam segmen. | ✅ | ✅ | ✅ | P1 |
| E6 | Aturan segmentasi (read-only) | Nampilin cara skor RFM dan threshold segmen. | ✅ | ✅ | ✅ | P1 |

#### F. Customer Journey › Customers
| ID | Fitur | Deskripsi | Starter | Pro | Enterprise | Prioritas |
|---|---|---|:-:|:-:|:-:|:-:|
| F1 | List customer | Tabel: `customer_id`, nama di-masking, segmen, skor RFM, data source. Search pakai `customer_id`, filter (segmen, data source, periode, **status siklus produk**), sort, pagination. | ✅ | ✅ | ✅ | P0 |
| F2 | Detail customer | Header: `customer_id` + nama di-masking. Isi: skor R/F/M, segmen saat ini, riwayat transaksi, CLV, riwayat pesan, data source asal, **panel Siklus Produk (K3)**. **Tanpa data profil** (telepon, email, alamat). | ✅ | ✅ | ✅ | P0 |
| F3 | Riwayat perpindahan segmen | Timeline segmen customer. | ✅ | ✅ | ✅ | P1 |
| F4 | Persona customer (manual) | Atur persona gaya bahasa secara manual (mis. Professional / Young Early Jobber). Karena gak ada profil, persona ditentuin dari perilaku/gaya komunikasi, bukan data demografis. | ✅ | ✅ | ✅ | P1 |
| F5 | Persona: **Optimize with AI** | Tombol buat nentuin/nyempurnain persona otomatis dari **data perilaku** (transaksi & respons pesan) pakai AI. Hasilnya tetap bisa diedit manual. | | ✅ | ✅ | P1 |
| F6 | Export list customer | CSV berisi `customer_id` dan data perilaku, tanpa nama asli. | ✅ | ✅ | ✅ | P1 |

#### G. Customer Journey › Campaigns
| ID | Fitur | Deskripsi | Starter | Pro | Enterprise | Prioritas |
|---|---|---|:-:|:-:|:-:|:-:|
| G1 | List campaign | Status: Draft, Terjadwal, Berjalan, Selesai, Dijeda. Ada filter dan search. | ✅ | ✅ | ✅ | P0 |
| G2 | Wizard bikin campaign | Tujuan → segmen & audiens (atau **customer yang mau due untuk produk tertentu**, K4) → BSP & channel → pesan → trigger/jadwal → review & estimasi biaya. Bisa dibuka dengan tujuan & audiens sudah terisi dari rekomendasi lifecycle (K5). | ✅ | ✅ | ✅ | P0 |
| G3 | Tujuan campaign | Repeat Order, Cross-sell, Winback, CSAT/Survei, plus **Upselling, Replacement, Advisory, Service Appointment, Delightful Experience** (lihat K5). Tujuan non-penjualan (Service Appointment, Delightful) diukur lewat konfirmasi/kunjungan, bukan Retention Sales. | ✅ | ✅ | ✅ | P0 |
| G4 | Pilih BSP pengirim | Dari BSP yang sudah connect. Kalau belum ada → CTA ke Integrations. | ✅ | ✅ | ✅ | P0 |
| G5 | **AI generate pesan** | Generate pesan pakai AI berdasarkan persona, tujuan, dan segmen. Ada beberapa variasi. | | ✅ | ✅ | P0 |
| G6 | Editor pesan manual + preview chat | Tulis manual pakai variabel (mis. produk, tanggal. Variabel nama lihat Pertanyaan Terbuka). Preview tampilan WhatsApp pakai nama di-masking/contoh. | ✅ | ✅ | ✅ | P0 |
| G7 | Pakai persona di pesan AI | Pilih persona/nada (formal, kasual, dst.) sebagai input generate AI. | | ✅ | ✅ | P0 |
| G8 | Trigger & jadwal | Berdasarkan tanggal (gajian, ulang tahun), H+N transaksi, siklus produk habis, atau kirim sekarang. | ✅ | ✅ | ✅ | P0 |
| G9 | Template WhatsApp | Pilih template dan lihat status approval (Approved / Pending / Rejected). | ✅ | ✅ | ✅ | P1 |
| G10 | **Estimasi biaya** | Jumlah pesan × tarif BSP terpilih + potensi hasil. | ✅ | ✅ | ✅ | P0 |
| G11 | Detail campaign | Funnel pesan (sent → delivered → read → replied → order), hasil Rupiah, audiens. | ✅ | ✅ | ✅ | P0 |
| G12 | Aksi campaign | Pause, resume, duplikat, arsipkan. | ✅ | ✅ | ✅ | P1 |
| G13 | A/B test pesan | Bandingin dua variasi. | | ✅ | ✅ | Later |

#### H. Customer Journey › Autonomous Journey
| ID | Fitur | Deskripsi | Starter | Pro | Enterprise | Prioritas |
|---|---|---|:-:|:-:|:-:|:-:|
| H1 | Entry point Autonomous Journey | Tab keempat di Customer Journey + halaman placeholder "Segera hadir". Di Starter tampil locked. (Sebelumnya item sidebar sendiri.) | | ✅ | ✅ | P0 |
| H2 | Journey builder & monitor | Alur otonom antar-fase pelanggan. | | ✅ | ✅ | Later |

#### I. Reports
| ID | Fitur | Deskripsi | Starter | Pro | Enterprise | Prioritas |
|---|---|---|:-:|:-:|:-:|:-:|
| I1 | Campaign performance | Perbandingan campaign: delivery, read, reply, order, revenue. | ✅ | ✅ | ✅ | P0 |
| I2 | Laporan retensi | CLV, ROR, RR, Churn, Winback dari waktu ke waktu. | ✅ | ✅ | ✅ | P0 |
| I3 | ROI dashboard | Investasi platform + biaya campaign vs Retention Sales. | | ✅ | ✅ | P0 |
| I4 | Dual-layer report | Ringkasan eksekutif + detail operasional. | | ✅ | ✅ | P1 |
| I5 | Export & jadwal laporan | PDF/CSV, dikirim berkala via email. | ✅ | ✅ | ✅ | P1 |
| I6 | Custom BI | Integrasi BI custom. | | | ✅ | Later |

#### J. Lintas-modul
| ID | Fitur | Deskripsi | Starter | Pro | Enterprise | Prioritas |
|---|---|---|:-:|:-:|:-:|:-:|
| J1 | Locked / upgrade prompt | Preview blur + badge paket + CTA upgrade. Muncul cuma kalau ada fitur yang locked. | ✅ | ✅ | | P0 |
| J2 | Notifikasi | Sinkron gagal, kuota hampir habis, template ditolak, campaign selesai. | ✅ | ✅ | ✅ | P1 |
| J3 | Bantuan & dukungan | Help center, hubungi tim Retensi, tombol bantuan kontekstual. | ✅ | ✅ | ✅ | P0 |
| J4 | Ajukan sesi konsultasi strategi | Tombol "Ajukan sesi" (tanpa scheduling di dalam aplikasi). Starter: add-on berbayar. Pro: 1x/bulan. Enterprise: dedicated advisor. | ✅ | ✅ | ✅ | P1 |
| J5 | Empty / loading / error state | Untuk semua halaman. | ✅ | ✅ | ✅ | P0 |
| J6 | Global search / command palette | Cari customer, campaign, halaman. | ✅ | ✅ | ✅ | Later |

#### K. Product Lifecycle

**Konsep.** Tiap kategori produk punya *estimasi siklus hidup* (berapa hari sampai customer biasanya butuh lagi) dan *batas toleransi churn* (berapa hari pasif setelah siklus habis sebelum customer dianggap lepas). Dihitung dari tanggal pembelian terakhir per produk:

- `due date` = tanggal beli + siklus
- `batas churn` = due date + toleransi (contoh OP-01: 30 + 5 = hari ke-35)
- **Status siklus** per customer-produk: *Belum jatuh tempo* → *Jendela jatuh tempo* (menjelang dan sesudah due date) → *Lewat toleransi* (berisiko churn → winback/replacement).

Jadi customer yang baru beli satu produk **gak ditawarin produk yang sama** (mis. baru beli kacamata ya gak ditawarin kacamata lagi). Dia baru jadi target waktu mendekati due date, atau ditawarin produk pelengkap/upgrade.

Contoh katalog (template industri **Optik**). **Ini cuma contoh, bukan data fix.** Angka dan tindakannya bebas disesuaikan untuk dummy data, dan tiap bisnis punya katalog sendiri:

| ID | Kategori | Siklus | Toleransi | Tindakan default |
|---|---|---|---|---|
| OP-01 | Softlens Harian (isi 30) | 30 hari | H+5 | Repurchase |
| OP-02 | Softlens Bulanan | 90 hari | H+7 | Repurchase |
| OP-03 | Cairan Pembersih Softlens 350ml | 60 hari | H+10 | Cross-selling |
| OP-04 | Lensa Anti-Radiasi Standar (Single Vision) | 365 hari | H+30 | Upselling (ke Blue-Ray/Photocromic) |
| OP-05 | Lensa Premium Blue-Ray / Photocromic | 540 hari | H+30 | Replacement (kalibrasi ulang & ganti lensa) |
| OP-06 | Lensa Progresif (40+ / Multifokal) | 730 hari | H+60 | Advisory & Replacement |
| OP-07 | Frame Fashion D2C | 180 hari | H+14 | Cross-selling (koleksi baru) |
| SV-01 | Layanan: Pemeriksaan Rutin Minus Mata | 365 hari | H+14 | Service Appointment |
| SV-02 | Layanan: Fitting, Penyetelan & Deep Cleaning Frame | 120 hari | H+7 | Delightful Experience (0% jualan) |

| ID | Fitur | Deskripsi | Starter | Pro | Enterprise | Prioritas |
|---|---|---|:-:|:-:|:-:|:-:|
| K1 | Katalog siklus produk | Settings › Product Lifecycle: tabel kategori (ID, nama, siklus, toleransi, tindakan default), bisa tambah/ubah, plus **template per industri** (Optik sebagai contoh). Admin yang bisa ubah, Operator cuma lihat. | ✅ | ✅ | ✅ | P0 |
| K2 | Mapping SKU → kategori | Banyak SKU dari POS dipetakan ke satu kategori lifecycle (katalog bisa campur level SKU & kategori). Butuh data item dari C6. | ✅ | ✅ | ✅ | P1 |
| K3 | Status siklus per customer | Panel di detail customer: produk yang dibeli, tanggal beli, due date, batas churn, status. Customer dengan >1 produk punya beberapa baris. | ✅ | ✅ | ✅ | P0 |
| K4 | List "Akan jatuh tempo" | Filter di tab Customers + audiens wizard: customer yang due dalam N hari untuk kategori tertentu. Widget ringkas di Overview menyusul. | ✅ | ✅ | ✅ | P0 (filter) · P1 (widget Overview) |
| K5 | Rekomendasi campaign dari lifecycle | Ubah status siklus + tindakan default jadi saran campaign (tujuan, audiens, waktu kirim) yang buka wizard dalam kondisi terisi. Berbasis rule, tanpa AI. | ✅ | ✅ | ✅ | P0 |
| K6 | Suppression tawaran duplikat | Wizard ngecualiin customer yang produknya masih dalam siklus dari tawaran repeat/replacement produk yang sama. | ✅ | ✅ | ✅ | P0 |
| K7 | Narasi rekomendasi & siklus belajar dari data | Penjelasan AI di Next best action (D5) dan penyesuaian siklus otomatis dari pola beli asli. | | ✅ | ✅ | Later |

Catatan:
- Pesan lifecycle sifatnya **generik** dan gak nyebut data kesehatan/resep (mis. "waktunya kontrol dan cek lensa", bukan angka minus).
- Layanan (SV-*) masuk katalog sebagai kategori. Transaksinya harus tercatat di POS supaya siklusnya bisa dihitung.

---

## 2. Sitemap

```
/[locale]                         (id | en)
│
├─ /login, /register, /forgot-password         (publik)
│
└─ (aplikasi, setelah login → pilih bisnis aktif)
   │
   ├─ /overview                                  D
   │
   ├─ /customer-journey                          (redirect ke tab Segments)
   │   ├─ /customer-journey/segments             E  tab Segments
   │   │   └─ /customer-journey/segments/[segmentId]        detail cluster
   │   ├─ /customer-journey/customers            F  tab Customers
   │   │   └─ /customer-journey/customers/[customerId]      detail customer (customer_id)
   │   ├─ /customer-journey/campaigns            G  tab Campaigns
   │   │   ├─ /customer-journey/campaigns/new               wizard
   │   │   └─ /customer-journey/campaigns/[campaignId]      detail & performa
   │   └─ /customer-journey/autonomous           H  tab Autonomous Journey (placeholder, 🔒 S)
   │
   ├─ /reports                                   I
   │   ├─ /reports/campaigns
   │   ├─ /reports/retention
   │   └─ /reports/roi                           🔒 S
   │
   ├─ /help                                      J3, J4
   │
   └─ /settings
       ├─ /settings/business                     B3
       ├─ /settings/integrations                 C
       │   ├─ /settings/integrations/setup       wizard Integration Setup (dibantu tim)
       │   └─ /settings/integrations/[connectionId]   detail, mapping, log
       ├─ /settings/product-lifecycle            K1 (katalog siklus produk)
       ├─ /settings/members                      B4, B5
       ├─ /settings/plan                         B6
       ├─ /settings/profile                      A3 (P0)
       └─ /settings/preferences                  A4, A5 (P2)
```

**Navigasi global**
- **Sidebar:** Overview · Customer Journey · Reports · Help · Settings. Ikon Tabler: outline default, filled kalau aktif. Sub-bagian Customer Journey (Segments · Customers · Campaigns · Autonomous Journey 🔒) tampil sebagai **tab** di dalam halaman, bukan item sidebar.
- **Topbar:** workspace switcher (bisnis + paket + role), search (Later), notifikasi, menu user (profil, logout. Toggle bahasa cepat menyusul di P2).

---

## 3. Akses per Role

Aturan akhir = **role × paket**. ✅ = boleh, 👁 = cuma lihat, ⛔ = gak boleh.

| Area | Admin | Operator |
|---|---|---|
| Overview, Customer Journey › Segments & Customers | ✅ | ✅ |
| Customer Journey › Campaigns: bikin / ubah / jalanin | ✅ | ✅ |
| Customer Journey › Campaigns: lihat; Reports | ✅ | ✅ |
| Export data / laporan | ✅ | ✅ |
| Integrations (lihat status) | ✅ | 👁 |
| Integrations (koneksi, kredensial, wizard setup) | ✅ | ⛔ |
| Katalog Product Lifecycle (K1): ubah | ✅ | 👁 |
| Members & roles | ✅ | ⛔ |
| Plan & billing / upgrade | ✅ | ⛔ |
| Profil bisnis, hapus bisnis | ✅ | ⛔ |
| Profil pribadi (A3) | ✅ | ✅ |
| Preferensi pribadi (bahasa, tema; P2) | ✅ | ✅ |

Catatan: bisnis harus selalu punya minimal 1 Admin. Admin terakhir gak bisa di-demote atau dicabut. Hapus bisnis minta konfirmasi (ketik nama bisnis).

---

## 4. User Flow

### 4.1 Masuk & memilih bisnis

```mermaid
flowchart TD
    A[Buka aplikasi] --> B{Sudah login?}
    B -- Belum --> C[Login<br/>belum punya akun → lihat 4.11]
    C --> D{Kredensial valid?}
    D -- Tidak --> C
    D -- Ya --> E
    B -- Sudah --> E{Punya berapa bisnis?}
    E -- 0 --> F[Buat bisnis pertama]
    F --> H
    E -- 1 --> H[Masuk ke bisnis tsb]
    E -- ">1" --> G{Ada bisnis terakhir dipakai?}
    G -- Ya --> H
    G -- Tidak --> I[Pilih bisnis]
    I --> H
    H --> J{Sudah ada koneksi data & BSP?}
    J -- Belum --> K[Overview: empty state onboarding]
    J -- Sudah --> L[Overview: data lengkap]
```

### 4.2 Ganti bisnis (workspace switcher)

```mermaid
flowchart LR
    A[Klik workspace switcher] --> B[List bisnis + paket + role]
    B --> C[Pilih bisnis lain]
    C --> D[Reload konteks: paket, role, data]
    D --> E[Tetap di halaman yang sama<br/>kalau diizinkan, kalau nggak ke Overview]
```

### 4.3 Onboarding: connect data & BSP

```mermaid
flowchart TD
    A[Overview: checklist onboarding] --> B[Klik Connect data source]
    B --> C[Settings > Integrations]
    C --> D[Pilih kategori: POS/CRM/ERP atau BSP WhatsApp]
    D --> E[Pilih vendor dari katalog]
    E --> F{Cara pemasangan?}
    F -- Sendiri --> G[Isi kredensial/API key]
    G --> H[Test connection]
    H --> I{Berhasil?}
    I -- Tidak --> J[Tampilkan error + tombol Bantuan]
    J --> G
    J --> M
    I -- Ya --> K[Field mapping R/F/M]
    K --> L[Sinkron pertama jalan]
    F -- Dibantu tim Retensi --> M[Wizard Integration Setup]
    M --> N[Pilih sistem → isi info teknis & PIC → pilih jadwal]
    N --> O[Kirim request]
    O --> P[Status: Menunggu tim Retensi]
    P --> Q[Tim selesaikan pemasangan]
    Q --> L
    L --> R[Status Terhubung + Data diperbarui]
    R --> S{Masih ada item checklist?}
    S -- Ya --> D
    S -- Tidak --> T[Overview terisi data]
```

Catatan: user boleh nambah **beberapa** data source dan **beberapa** BSP, tinggal ulangi alur ini. Cuma Admin yang bisa mulai. Operator cuma lihat status dan ada tombol "Minta akses ke Admin".

### 4.4 Pemakaian harian: dari Overview ke aksi

```mermaid
flowchart TD
    A[Overview] --> B[Lihat KPI & Uang di risiko]
    B --> C{Ada rekomendasi aksi?}
    C -- Ya --> D[Klik rekomendasi<br/>mis. 128 customer At Risk]
    D --> E[Customer Journey › Segments<br/>detail cluster At Risk]
    E --> F[Buat campaign untuk segmen ini]
    F --> G[Wizard campaign<br/>segmen terisi otomatis]
    C -- Tidak --> H[Jelajahi distribusi segmen]
    H --> E
    B --> I[Lihat tren / bandingin periode]
    I --> J[Reports]
```

### 4.5 Menjelajah segmen & customer (Customer Journey)

```mermaid
flowchart TD
    A[Customer Journey › Segments] --> B[Peta 9 cluster]
    B --> C[Pilih cluster]
    C --> D[Detail: definisi, strategi, tren, customer]
    D --> E{Aksi?}
    E -- Lihat customer --> F[Klik baris customer<br/>customer_id + nama di-masking]
    F --> G[Detail: R/F/M, CLV, riwayat transaksi & pesan<br/>tanpa data profil]
    G --> H[Riwayat perpindahan segmen]
    E -- Buat campaign --> I[Wizard campaign]
    E -- Export --> J[Download CSV]
```

### 4.6 Bikin campaign (wizard)

```mermaid
flowchart TD
    A0[Rekomendasi lifecycle K5<br/>tujuan & audiens terisi] -.-> A
    A[Customer Journey › Campaigns > Buat campaign] --> B{Ada BSP terhubung?}
    B -- Tidak --> C[Ajakan connect BSP → Integrations]
    C --> A
    B -- Ya --> D[1. Tujuan: Repeat Order / Cross-sell / Upselling / Replacement /<br/>Winback / Service Appointment / Delightful / CSAT]
    D --> E[2. Segmen atau customer jatuh tempo produk<br/>customer dalam siklus dikecualikan K6<br/>perkiraan jumlah customer]
    E --> F[3. Pilih BSP pengirim & channel]
    F --> G{Paket punya AI Engine?}
    G -- "Pro / Enterprise" --> H[4a. Pilih persona → Generate pesan AI<br/>→ pilih variasi / edit]
    G -- Starter --> I[4b. Tulis pesan manual<br/>tombol AI locked → prompt upgrade]
    H --> J[Preview chat]
    I --> J
    J --> K[5. Trigger & jadwal<br/>+ pilih template WhatsApp]
    K --> L{Template disetujui?}
    L -- Pending/Ditolak --> M[Warning + ganti template]
    M --> K
    L -- Ya --> N[6. Review: audiens, pesan, jadwal,<br/>estimasi biaya & potensi hasil]
    N --> O{Aksi}
    O -- Simpan draft --> P[Campaigns: Draft]
    O -- Jalanin/Jadwalkan --> Q[Konfirmasi]
    Q --> R[Campaigns: Berjalan/Terjadwal]
```

### 4.7 Pantau campaign & laporan

```mermaid
flowchart TD
    A[Customer Journey › Campaigns] --> B[Pilih campaign]
    B --> C[Detail: funnel sent→delivered→read→replied→order]
    C --> D[Hasil Rupiah & audiens]
    C --> E{Aksi}
    E --> F[Pause / Resume]
    E --> G[Duplikat]
    E --> H[Arsipkan]
    A --> I[Reports]
    I --> J[Campaign performance]
    I --> K[Laporan retensi]
    I --> L{Paket Pro+?}
    L -- Ya --> M[ROI dashboard]
    L -- Tidak --> N[Locked → prompt upgrade]
```

### 4.8 Fitur locked → upgrade

```mermaid
flowchart TD
    A[User buka fitur locked<br/>mis. AI generate / ROI / Autonomous Journey] --> B[Preview blur + badge paket]
    B --> C[CTA: Lihat paket / Upgrade]
    C --> D{Role Admin?}
    D -- Ya --> E[Settings > Plan: bandingin paket]
    E --> F[Ajukan upgrade / hubungi tim]
    D -- Tidak --> G[Pesan: hubungi Admin bisnis<br/>+ tombol Minta upgrade ke Admin]
```

### 4.9 Kelola member & role

```mermaid
flowchart TD
    A[Settings > Members] --> B{Role Admin?}
    B -- Tidak --> C[Akses ditolak / read-only]
    B -- Ya --> D{Aksi}
    D -- Invite --> E[Isi email + pilih role]
    E --> F[Undangan terkirim: status Pending]
    F --> G[Penerima terima → jadi Member]
    D -- Ubah role --> H[Pilih role baru → simpan]
    D -- Cabut akses --> I[Konfirmasi → member dihapus dari bisnis]
```

Catatan: satu user bisa punya **role yang beda** di tiap bisnis. Admin terakhir di bisnis gak bisa di-demote atau dicabut.

### 4.10 Ganti bahasa & tema (P2)

Prioritas P2, dikerjain setelah P0/P1. Sampai saat itu UI pakai Bahasa Indonesia dan tema default.

```mermaid
flowchart LR
    A[Menu user atau Settings > Preferences] --> B[Pilih Bahasa: Indonesia / English]
    B --> C[UI ganti bahasa,<br/>istilah metrik tetap Inggris]
    C --> D[Tersimpan di profil user<br/>berlaku di semua bisnis]
```

### 4.11 User baru: belum punya akun

Fitur terkait: A1–A3 (login, registrasi, lupa password, profil: **P0**), B2 (buat bisnis, P1), B4 (invite member, P0). Alur ini masuk fase visual (P0), UI-only pakai dummy data.

```mermaid
flowchart TD
    A[Buka aplikasi] --> B{Cara masuk?}
    B -- Langsung --> C[Halaman Login]
    B -- Klik link undangan email --> D[Halaman Registrasi<br/>email terisi dari undangan]
    C --> E{Punya akun?}
    E -- Ya --> F[Login → lihat 4.1]
    E -- Belum --> G[Klik Daftar]
    G --> H[Halaman Registrasi]
    H --> I[Isi nama, email, password]
    I --> J{Data valid?<br/>email belum terpakai}
    J -- Tidak --> K[Tampilkan error di field terkait]
    K --> I
    J -- Ya --> L[Akun dibuat & otomatis login]
    D --> I
    L --> M{Datang dari undangan?}
    M -- Ya --> N[Otomatis join ke bisnis pengundang<br/>dengan role dari undangan]
    N --> O[Overview bisnis tsb → lihat 4.1]
    M -- Tidak --> P[Buat bisnis pertama<br/>nama, industri, pilih paket]
    P --> Q[Overview: empty state onboarding<br/>→ lihat 4.3]
```

**Lupa password** (dari halaman Login):

```mermaid
flowchart LR
    A[Login → Lupa password] --> B[Isi email]
    B --> C[Link reset dikirim<br/>pesannya sama walau email gak terdaftar]
    C --> D[Buka link → isi password baru]
    D --> E{Link masih berlaku?}
    E -- Ya --> F[Password diganti → Login]
    E -- Tidak --> G[Pesan kedaluwarsa → minta link baru]
    G --> B
```

Catatan: undangan (4.9) ke email yang **belum punya akun** diarahkan ke registrasi dulu, baru otomatis join. Kalau email sudah punya akun, penerima tinggal login lalu terima undangan.

---

## 5. Ketergantungan Antar Fitur

| Fitur | Bergantung pada |
|---|---|
| Overview terisi (D1–D4) | Data source terhubung + sinkron pertama (C) |
| Segmen & skor RFM (E) | Data source + field mapping (C6) |
| Wizard campaign (G2) | Minimal 1 BSP terhubung (C), segmen tersedia (E) |
| Status siklus (K3), jatuh tempo (K4), rekomendasi (K5) | Katalog siklus (K1) + data transaksi level item/SKU (C6, K2) |
| List customer (F1), detail customer (F2) | Data source ngirim `customer_id` + transaksi (C), nama di-masking |
| Registrasi (A2) | Pembuatan bisnis pertama (B2) supaya user punya tujuan setelah daftar |
| Estimasi biaya (G10) | BSP terpilih (tarif) + jumlah audiens |
| Status pesan & perpindahan segmen otomatis | Data status pesan dari BSP (delivered/read/replied) |
| AI generate (G5), persona (G7) | Paket Pro/Enterprise + kuota pesan AI |
| Semua akses | Bisnis aktif (B1) + role × paket (B5, B7) |

## 6. Cakupan Fase Visual (P0)

Yang dibangun sebagai UI pakai dummy data: **A1–A3** · B1, B4–B7 · C1–C5, C8 · D1–D11 · **Customer Journey:** E1, E2, E4 · F1, F2 · G1–G8, G10, G11 · H1 · I1–I3 · J1, J3, J5 · **K1, K3, K4 (filter), K5, K6**.

Ditunda (P1): mapping SKU (K2), widget jatuh tempo di Overview (K4), tambah bisnis, field mapping, log sinkron, export, persona customer (manual & Optimize with AI), template WhatsApp, notifikasi, ajukan sesi konsultasi.

Ditunda (P2): **preferensi bahasa & tema (A4, A5)**. Fondasi i18n/tema sudah terpasang.

Ditunda (Later): narasi AI & siklus belajar dari data (K7), journey builder, A/B test, custom BI, global search.

## 7. Keputusan yang Sudah Ditetapkan

- **Konsultasi strategi (J4):** cukup tombol "Ajukan sesi", tanpa scheduling di dalam aplikasi.
- **Rekomendasi aksi (D5):** locked di Starter (berbasis AI).
- **Persona customer:** bisa diisi manual (semua paket) atau lewat tombol **Optimize with AI** (Pro & Enterprise). Hasil AI tetap bisa diedit manual.
- **Export data:** tersedia di semua paket.
- **Prioritas akun (v0.2):** login, registrasi & lupa password, profil user = P0. Preferensi bahasa & tema = P2.
- **Customer Journey (v0.2):** Segments, Customers, dan Campaigns digabung jadi satu modul bertab. Autonomous Journey ikut jadi tab locked (Pro+).
- **Data customer (v0.2):** gak ada data profil. Identitas = `customer_id`, nama ditampilin di-masking, nama asli gak pernah tampil/di-export.
- **Product Lifecycle (v0.3):** katalog siklus per bisnis (bukan hardcode). Template Optik cuma contoh, bukan data fix. Status siklus itu dimensi terpisah dari 9 segmen RFM. Customer yang masih dalam siklus gak ditawarin produk yang sama. Rekomendasi lifecycle berbasis rule jalan di semua paket, narasi AI (D5/K7) Pro+.

## 8. Pertanyaan Terbuka

Gak ada yang blocking untuk dokumen, tapi perlu dicek sebelum fase terkait:

1. **Sumber nama di-masking & `customer_id`:** masking-nya dilakuin di source (POS/CRM kirim nama yang sudah di-masking) atau oleh Retensi saat ingest? `customer_id` punya sistem source atau dibuat Retensi? (Kalau ada >1 data source, perlu aturan supaya ID gak bentrok.)
2. **Variabel nama di pesan (G6):** tanpa nama asli, personalisasi "Halo Kak {nama}" diselesaiin di mana? Usulan: variabel diisi BSP waktu kirim (BSP yang pegang kontak), Retensi cuma kirim `customer_id`. Untuk fase visual, preview pakai nama contoh.
3. **Registrasi tanpa bisnis (A2 P0 vs B2 P1):** abis daftar, user perlu "Buat bisnis pertama". Usulan: bagian minimal B2 (nama, industri, paket) ikut P0.
4. **Autonomous Journey sebagai tab:** diasumsikan ikut digabung ke Customer Journey. Kalau mau tetap jadi item sidebar sendiri, tinggal ubah di sitemap.
5. **Rute lama:** kode Fase 1–2 mungkin masih pakai `/segments`, `/customers`, `/campaigns`, `/journeys`. Perlu redirect/migrasi waktu development.
6. **Churn per produk vs per customer:** customer yang punya banyak produk dianggap churn kapan? (semua produk lewat toleransi / produk bernilai tertinggi / yang paling awal). Ini nentuin kartu Churn di Overview.
7. **Tujuan campaign baru:** Service Appointment & Delightful butuh cara ukur (booking/kunjungan offline). Datanya dari mana (POS, reply BSP, sistem booking)? Untuk fase visual diasumsikan dummy.
8. **Template industri:** katalog cuma Optik atau perlu template lain (mis. skincare, F&B)? Ini nentuin seberapa generik K1.
9. **Rekomendasi lifecycle di Starter:** diasumsikan berbasis rule (semua paket), cuma narasi AI yang Pro+. Perlu dicek.
10. **Pembelian bundel** (frame + lensa dalam satu transaksi): dipecah per item di POS atau satu baris?
11. **Nama role kedua:** sementara "Operator". Alternatif: Marketer, Specialist.
12. **Hapus bisnis & cabut Admin lain:** dengan cuma 2 role, semua Admin setara. Sekarang diasumsikan boleh dengan konfirmasi. Perlu "primary admin" (pembuat bisnis) yang lebih tinggi?
