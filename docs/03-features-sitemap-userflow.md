# Retensi AI Dashboard — Feature Map, Sitemap & User Flow

> Status: draft v0.1 · Melengkapi [02-planning.md](02-planning.md) · Belum ada development.
> Kolom paket: ✅ = tersedia, kosong = tidak tersedia (tampil terkunci) · Prioritas: **P0** = dibangun di fase visual, **P1** = menyusul, **Later** = di luar scope sekarang.

---

## 1. Feature Map

### 1.1 Ringkasan modul

| # | Modul | Tujuan |
|---|---|---|
| A | Akun & Autentikasi | Masuk, profil, preferensi (bahasa/tema). |
| B | Workspace & Akses | Kelola banyak bisnis, member, role, paket, dan pemakaian. |
| C | Integrations | Hubungkan BSP WhatsApp dan POS/CRM/ERP (multi sumber data). |
| D | Overview | Ringkasan bisnis aktif: uang diselamatkan, uang terancam, aksi berikutnya. |
| E | Segments | 9 cluster RFM dinamis dan strateginya. |
| F | Customers | Daftar dan profil customer. |
| G | Campaigns | Buat, jalankan, dan pantau campaign (dengan AI di Pro+). |
| H | Journeys | Alur otonom antar-fase (entry point saja). |
| I | Reports | Performa campaign dan ROI. |
| J | Lintas-modul | Locked/upgrade, notifikasi, bantuan, empty/error state. |

### 1.2 Daftar fitur detail

**Cara membaca kolom paket:** ✅ = fitur tersedia di paket itu · **kosong** = tidak tersedia (di UI tampil terkunci: preview blur + badge paket + CTA upgrade).

#### A. Akun & Autentikasi
| ID | Fitur | Deskripsi | Starter | Pro | Enterprise | Prioritas |
|---|---|---|:-:|:-:|:-:|:-:|
| A1 | Login / logout | Email + password; UI-only dulu. | ✅ | ✅ | ✅ | P0 |
| A2 | Registrasi & lupa password | Buat akun, reset password. | ✅ | ✅ | ✅ | P1 |
| A3 | Profil user | Nama, email, avatar, ganti password. | ✅ | ✅ | ✅ | P1 |
| A4 | Preferensi bahasa | Toggle ID ↔ EN (istilah metrik tetap Inggris); tersimpan per user. | ✅ | ✅ | ✅ | P0 |
| A5 | Preferensi tema | Light / dark / sistem. | ✅ | ✅ | ✅ | P0 |

#### B. Workspace & Akses
| ID | Fitur | Deskripsi | Starter | Pro | Enterprise | Prioritas |
|---|---|---|:-:|:-:|:-:|:-:|
| B1 | Workspace switcher | Pilih bisnis aktif di topbar; menampilkan nama, paket, dan role user di bisnis itu. | ✅ | ✅ | ✅ | P0 |
| B2 | Buat / tambah bisnis | Tambah akun bisnis baru ke user yang sama (dengan pilihan paket). | ✅ | ✅ | ✅ | P1 |
| B3 | Profil bisnis | Nama, industri, logo, zona waktu, mata uang. | ✅ | ✅ | ✅ | P1 |
| B4 | Manajemen member | Daftar member, undang lewat email, ubah role, cabut akses. | ✅ | ✅ | ✅ | P0 |
| B5 | Role & izin | Owner, Admin, Marketer, Analyst, Viewer (matriks di bagian 3). | ✅ | ✅ | ✅ | P0 |
| B6 | Plan & usage | Paket aktif, pemakaian kontak CDP dan pesan AI vs batas, tombol upgrade. | ✅ | ✅ | ✅ | P0 |
| B7 | Plan gating | `LockedSection` + helper `can(role, plan, feature)`; switcher paket/role untuk demo. | ✅ | ✅ | ✅ | P0 |

#### C. Integrations
| ID | Fitur | Deskripsi | Starter | Pro | Enterprise | Prioritas |
|---|---|---|:-:|:-:|:-:|:-:|
| C1 | Katalog integrasi | Dua tab: **BSP WhatsApp** (Qiscus, Mekari Qontak, Halo AI, Barantum, Pancake, Cekat.AI, mimin, ivosights, dst.) dan **POS/CRM/ERP** (Dynamics CRM, Salesforce, ESB, Moka, HubSpot, Oracle Cloud CX, Odoo, Majoo, SAP CX, Zoho CRM, Pipedrive, dst.). | ✅ | ✅ | ✅ | P0 |
| C2 | Koneksi self-serve | Form kredensial/API per vendor, tes koneksi. | ✅ | ✅ | ✅ | P0 |
| C3 | Wizard Integration Setup | Permintaan pemasangan oleh tim Retensi: pilih sistem → info teknis/PIC → jadwal → kirim; status "Menunggu tim Retensi". | ✅ | ✅ | ✅ | P0 |
| C4 | Multi koneksi | Lebih dari satu sumber data **dan** lebih dari satu BSP per bisnis. | ✅ | ✅ | ✅ | P0 |
| C5 | Status & kesehatan koneksi | Belum terhubung / Menghubungkan / Terhubung / Sinkron berjalan / Error; terakhir sinkron; jumlah record. | ✅ | ✅ | ✅ | P0 |
| C6 | Field mapping | Petakan kolom transaksi/customer ke Recency, Frequency, Monetary. | ✅ | ✅ | ✅ | P1 |
| C7 | Sinkron manual & log | Tombol sinkron ulang, riwayat sinkron, detail error. | ✅ | ✅ | ✅ | P1 |
| C8 | Bantuan integrasi | Tombol bantuan per kartu (hubungi tim / dokumentasi). | ✅ | ✅ | ✅ | P0 |
| C9 | Putus / ganti koneksi | Putuskan, ganti kredensial. Hanya Owner & Admin. | ✅ | ✅ | ✅ | P1 |

#### D. Overview
| ID | Fitur | Deskripsi | Starter | Pro | Enterprise | Prioritas |
|---|---|---|:-:|:-:|:-:|:-:|
| D1 | KPI row | Retention Sales, CLV, Repeat Order Rate, Retention Rate, Churn Rate, Winback Rate + tren vs periode lalu. | ✅ | ✅ | ✅ | P0 |
| D2 | Uang di risiko | Potensi Churn, Churn Sales, Potensi Sales (nominal Rupiah). | ✅ | ✅ | ✅ | P0 |
| D3 | Distribusi segmen | Visual 9 cluster: jumlah customer + nilai Rupiah. | ✅ | ✅ | ✅ | P0 |
| D4 | Tren Retention Sales | Chart waktu: repeat order vs cross-sell vs winback. | ✅ | ✅ | ✅ | P0 |
| D5 | Rekomendasi aksi (Next best action) | Saran berbasis AI, mis. "128 customer At Risk → jalankan winback". | | ✅ | ✅ | P0 |
| D6 | Campaign aktif | Ringkasan campaign berjalan dan performa singkat. | ✅ | ✅ | ✅ | P0 |
| D7 | Kuota | Pemakaian kontak CDP & pesan AI. | ✅ | ✅ | ✅ | P0 |
| D8 | ROI ringkas | Investasi vs Retention Sales. | | ✅ | ✅ | P0 |
| D9 | Filter periode & perbandingan | 7/30/90 hari, custom, bandingkan periode sebelumnya. | ✅ | ✅ | ✅ | P0 |
| D10 | Onboarding checklist / empty state | Hubungkan sumber data → hubungkan BSP → sinkron pertama. | ✅ | ✅ | ✅ | P0 |
| D11 | Badge kesegaran data | "Data diperbarui X menit lalu"; peringatan jika sinkron error. | ✅ | ✅ | ✅ | P0 |

#### E. Segments
| ID | Fitur | Deskripsi | Starter | Pro | Enterprise | Prioritas |
|---|---|---|:-:|:-:|:-:|:-:|
| E1 | Peta 9 cluster | Grid/matriks: Champions, Loyal Customers, Potential Loyalist, Recent Customers, Promising, Needs Attention, About to Sleep, At Risk, Hibernating/Lost. Tiap kartu: jumlah, nilai Rupiah, tren. | ✅ | ✅ | ✅ | P0 |
| E2 | Detail cluster | Definisi, strategi yang disarankan, daftar customer, tren keluar-masuk cluster. | ✅ | ✅ | ✅ | P0 |
| E3 | Pergerakan antar segmen | Diagram alur perpindahan (mis. Recent → Needs Attention → At Risk). | ✅ | ✅ | ✅ | P1 |
| E4 | CTA "Buat campaign untuk segmen ini" | Membuka wizard campaign dengan segmen terisi. | ✅ | ✅ | ✅ | P0 |
| E5 | Ekspor segmen | CSV daftar customer dalam segmen. | ✅ | ✅ | ✅ | P1 |
| E6 | Aturan segmentasi (baca saja) | Menampilkan cara skor RFM dan ambang segmen. | ✅ | ✅ | ✅ | P1 |

#### F. Customers
| ID | Fitur | Deskripsi | Starter | Pro | Enterprise | Prioritas |
|---|---|---|:-:|:-:|:-:|:-:|
| F1 | Daftar customer | Tabel dengan cari, filter (segmen, sumber data, periode), sort, paginasi. | ✅ | ✅ | ✅ | P0 |
| F2 | Profil customer | Skor R/F/M, segmen saat ini, riwayat transaksi, CLV, riwayat pesan, sumber data asal. | ✅ | ✅ | ✅ | P0 |
| F3 | Riwayat perpindahan segmen | Timeline segmen customer. | ✅ | ✅ | ✅ | P1 |
| F4 | Persona customer (manual) | Atur persona gaya bahasa secara manual (mis. Professional / Young Early Jobber). | ✅ | ✅ | ✅ | P1 |
| F5 | Persona: **Optimize with AI** | Tombol untuk menentukan/menyempurnakan persona otomatis dari data dengan AI; hasil tetap bisa diedit manual. | | ✅ | ✅ | P1 |
| F6 | Ekspor daftar customer | CSV. | ✅ | ✅ | ✅ | P1 |

#### G. Campaigns
| ID | Fitur | Deskripsi | Starter | Pro | Enterprise | Prioritas |
|---|---|---|:-:|:-:|:-:|:-:|
| G1 | Daftar campaign | Status: Draft, Terjadwal, Berjalan, Selesai, Dijeda; filter dan cari. | ✅ | ✅ | ✅ | P0 |
| G2 | Wizard buat campaign | Tujuan → segmen & audiens → BSP & channel → pesan → trigger/jadwal → review & estimasi biaya. | ✅ | ✅ | ✅ | P0 |
| G3 | Tujuan campaign | Repeat Order, Cross-sell, Winback, CSAT/Survei. | ✅ | ✅ | ✅ | P0 |
| G4 | Pilih BSP pengirim | Dari BSP yang terhubung; jika belum ada → CTA ke Integrations. | ✅ | ✅ | ✅ | P0 |
| G5 | **AI generate pesan** | Generate pesan dengan AI berdasar persona, tujuan, dan segmen; beberapa variasi. | | ✅ | ✅ | P0 |
| G6 | Editor pesan manual + pratinjau chat | Tulis manual dengan variabel (nama, produk); pratinjau tampilan WhatsApp. | ✅ | ✅ | ✅ | P0 |
| G7 | Pakai persona pada pesan AI | Pilih persona/nada (formal, kasual, dst.) sebagai input generate AI. | | ✅ | ✅ | P0 |
| G8 | Trigger & jadwal | Berdasarkan tanggal (gajian, ulang tahun), H+N transaksi, siklus produk habis, atau kirim sekarang. | ✅ | ✅ | ✅ | P0 |
| G9 | Template WhatsApp | Pilih template dan lihat status approval (Approved / Pending / Rejected). | ✅ | ✅ | ✅ | P1 |
| G10 | **Estimasi biaya** | Jumlah pesan × tarif BSP terpilih + potensi hasil. | ✅ | ✅ | ✅ | P0 |
| G11 | Detail campaign | Funnel pesan (sent → delivered → read → replied → order), hasil Rupiah, audiens. | ✅ | ✅ | ✅ | P0 |
| G12 | Aksi campaign | Jeda, lanjutkan, duplikat, arsipkan. | ✅ | ✅ | ✅ | P1 |
| G13 | A/B test pesan | Bandingkan dua variasi. | | ✅ | ✅ | Later |

#### H. Journeys
| ID | Fitur | Deskripsi | Starter | Pro | Enterprise | Prioritas |
|---|---|---|:-:|:-:|:-:|:-:|
| H1 | Entry point Journeys | Item sidebar + halaman placeholder "Segera hadir". Di Starter tampil terkunci. | | ✅ | ✅ | P0 |
| H2 | Journey builder & monitor | Alur otonom antar-fase pelanggan. | | ✅ | ✅ | Later |

#### I. Reports
| ID | Fitur | Deskripsi | Starter | Pro | Enterprise | Prioritas |
|---|---|---|:-:|:-:|:-:|:-:|
| I1 | Campaign performance | Perbandingan campaign: delivery, read, reply, order, revenue. | ✅ | ✅ | ✅ | P0 |
| I2 | Laporan retensi | CLV, ROR, RR, Churn, Winback dari waktu ke waktu. | ✅ | ✅ | ✅ | P0 |
| I3 | ROI dashboard | Investasi platform + biaya campaign vs Retention Sales. | | ✅ | ✅ | P0 |
| I4 | Dual-layer report | Ringkasan eksekutif + detail operasional. | | ✅ | ✅ | P1 |
| I5 | Ekspor & jadwal laporan | PDF/CSV, kirim berkala via email. | ✅ | ✅ | ✅ | P1 |
| I6 | Custom BI | Integrasi BI kustom. | | | ✅ | Later |

#### J. Lintas-modul
| ID | Fitur | Deskripsi | Starter | Pro | Enterprise | Prioritas |
|---|---|---|:-:|:-:|:-:|:-:|
| J1 | Locked / upgrade prompt | Preview blur + badge paket + CTA upgrade. Muncul hanya bila ada fitur yang terkunci. | ✅ | ✅ | | P0 |
| J2 | Notifikasi | Sinkron gagal, kuota hampir habis, template ditolak, campaign selesai. | ✅ | ✅ | ✅ | P1 |
| J3 | Bantuan & dukungan | Pusat bantuan, hubungi tim Retensi, tombol bantuan kontekstual. | ✅ | ✅ | ✅ | P0 |
| J4 | Ajukan sesi konsultasi strategi | Tombol "Ajukan sesi" (tanpa penjadwalan di dalam aplikasi). Starter: add-on berbayar; Pro: 1x/bulan; Enterprise: dedicated advisor. | ✅ | ✅ | ✅ | P1 |
| J5 | Empty / loading / error states | Untuk semua halaman. | ✅ | ✅ | ✅ | P0 |
| J6 | Pencarian global / command palette | Cari customer, campaign, halaman. | ✅ | ✅ | ✅ | Later |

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
   ├─ /segments                                  E
   │   └─ /segments/[segmentId]                  detail cluster
   │
   ├─ /customers                                 F
   │   └─ /customers/[customerId]                profil customer
   │
   ├─ /campaigns                                 G
   │   ├─ /campaigns/new                         wizard
   │   └─ /campaigns/[campaignId]                detail & performa
   │
   ├─ /journeys                                  H (placeholder, 🔒 S)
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
       ├─ /settings/members                      B4, B5
       ├─ /settings/plan                         B6
       └─ /settings/preferences                  A3, A4, A5
```

**Navigasi global**
- **Sidebar:** Overview · Segments · Customers · Campaigns · Journeys (🔒) · Reports · Help · Settings. Ikon Tabler: outline default, filled saat aktif.
- **Topbar:** workspace switcher (bisnis + paket + role), pencarian (Later), notifikasi, toggle bahasa cepat, menu user.

---

## 3. Akses per Role

Aturan akhir = **role × paket**. ✅ = boleh, 👁 = hanya lihat, ⛔ = tidak.

| Area | Owner | Admin | Marketer | Analyst | Viewer |
|---|---|---|---|---|---|
| Overview, Segments, Customers | ✅ | ✅ | ✅ | ✅ | 👁 |
| Buat / ubah / jalankan campaign | ✅ | ✅ | ✅ | ⛔ | ⛔ |
| Lihat campaign & laporan | ✅ | ✅ | ✅ | ✅ | 👁 |
| Ekspor data / laporan | ✅ | ✅ | ✅ | ✅ | ⛔ |
| Integrations (lihat status) | ✅ | ✅ | 👁 | 👁 | 👁 |
| Integrations (koneksi, kredensial, wizard setup) | ✅ | ✅ | ⛔ | ⛔ | ⛔ |
| Members & roles | ✅ | ✅ (kecuali Owner) | ⛔ | ⛔ | ⛔ |
| Plan & billing / upgrade | ✅ | 👁 | ⛔ | ⛔ | ⛔ |
| Profil bisnis, hapus bisnis | ✅ (hapus hanya Owner) | ✅ (tanpa hapus) | ⛔ | ⛔ | ⛔ |
| Preferensi pribadi (bahasa, tema) | ✅ | ✅ | ✅ | ✅ | ✅ |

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
    A[Klik workspace switcher] --> B[Daftar bisnis + paket + role]
    B --> C[Pilih bisnis lain]
    C --> D[Muat ulang konteks: paket, role, data]
    D --> E[Tetap di halaman yang sama<br/>jika diizinkan, jika tidak ke Overview]
```

### 4.3 Onboarding: hubungkan data & BSP

```mermaid
flowchart TD
    A[Overview: checklist onboarding] --> B[Klik Hubungkan sumber data]
    B --> C[Settings > Integrations]
    C --> D[Pilih kategori: POS/CRM/ERP atau BSP WhatsApp]
    D --> E[Pilih vendor dari katalog]
    E --> F{Cara pemasangan?}
    F -- Sendiri --> G[Isi kredensial/API key]
    G --> H[Tes koneksi]
    H --> I{Berhasil?}
    I -- Tidak --> J[Tampilkan error + tombol Bantuan]
    J --> G
    J --> M
    I -- Ya --> K[Pemetaan field R/F/M]
    K --> L[Sinkron pertama berjalan]
    F -- Dibantu tim Retensi --> M[Wizard Integration Setup]
    M --> N[Pilih sistem → isi info teknis & PIC → pilih jadwal]
    N --> O[Kirim permintaan]
    O --> P[Status: Menunggu tim Retensi]
    P --> Q[Tim menyelesaikan pemasangan]
    Q --> L
    L --> R[Status Terhubung + Data diperbarui]
    R --> S{Masih ada item checklist?}
    S -- Ya --> D
    S -- Tidak --> T[Overview terisi data]
```

Catatan: pengguna boleh menambah **beberapa** sumber data dan **beberapa** BSP; ulangi alur ini. Hanya Owner & Admin yang bisa memulai; role lain melihat status dan tombol "Minta akses ke Admin".

### 4.4 Pemakaian harian: dari Overview ke aksi

```mermaid
flowchart TD
    A[Overview] --> B[Lihat KPI & Uang di risiko]
    B --> C{Ada rekomendasi aksi?}
    C -- Ya --> D[Klik rekomendasi<br/>mis. 128 customer At Risk]
    D --> E[Segments/At Risk<br/>detail cluster]
    E --> F[Buat campaign untuk segmen ini]
    F --> G[Wizard campaign<br/>segmen terisi otomatis]
    C -- Tidak --> H[Jelajahi distribusi segmen]
    H --> E
    B --> I[Lihat tren / bandingkan periode]
    I --> J[Reports]
```

### 4.5 Menjelajah segmen & customer

```mermaid
flowchart TD
    A[Segments] --> B[Peta 9 cluster]
    B --> C[Pilih cluster]
    C --> D[Detail: definisi, strategi, tren, customer]
    D --> E{Aksi?}
    E -- Lihat customer --> F[Klik customer]
    F --> G[Profil: R/F/M, CLV, riwayat transaksi & pesan]
    G --> H[Riwayat perpindahan segmen]
    E -- Buat campaign --> I[Wizard campaign]
    E -- Ekspor --> J[Unduh CSV]
```

### 4.6 Membuat campaign (wizard)

```mermaid
flowchart TD
    A[Campaigns > Buat campaign] --> B{Ada BSP terhubung?}
    B -- Tidak --> C[Ajakan hubungkan BSP → Integrations]
    C --> A
    B -- Ya --> D[1. Tujuan: Repeat Order / Cross-sell / Winback / CSAT]
    D --> E[2. Segmen & audiens<br/>perkiraan jumlah customer]
    E --> F[3. Pilih BSP pengirim & channel]
    F --> G{Paket punya AI Engine?}
    G -- "Pro / Enterprise" --> H[4a. Pilih persona → Generate pesan AI<br/>→ pilih variasi / edit]
    G -- Starter --> I[4b. Tulis pesan manual<br/>tombol AI terkunci → prompt upgrade]
    H --> J[Pratinjau chat]
    I --> J
    J --> K[5. Trigger & jadwal<br/>+ pilih template WhatsApp]
    K --> L{Template disetujui?}
    L -- Pending/Ditolak --> M[Peringatan + ganti template]
    M --> K
    L -- Ya --> N[6. Review: audiens, pesan, jadwal,<br/>estimasi biaya & potensi hasil]
    N --> O{Aksi}
    O -- Simpan draft --> P[Campaigns: Draft]
    O -- Jalankan/Jadwalkan --> Q[Konfirmasi]
    Q --> R[Campaigns: Berjalan/Terjadwal]
```

### 4.7 Memantau campaign & laporan

```mermaid
flowchart TD
    A[Campaigns] --> B[Pilih campaign]
    B --> C[Detail: funnel sent→delivered→read→replied→order]
    C --> D[Hasil Rupiah & audiens]
    C --> E{Aksi}
    E --> F[Jeda / Lanjutkan]
    E --> G[Duplikat]
    E --> H[Arsipkan]
    A --> I[Reports]
    I --> J[Campaign performance]
    I --> K[Laporan retensi]
    I --> L{Paket Pro+?}
    L -- Ya --> M[ROI dashboard]
    L -- Tidak --> N[Locked → prompt upgrade]
```

### 4.8 Fitur terkunci → upgrade

```mermaid
flowchart TD
    A[User membuka fitur terkunci<br/>mis. AI generate / ROI / Journeys] --> B[Preview blur + badge paket]
    B --> C[CTA: Lihat paket / Upgrade]
    C --> D{Role Owner?}
    D -- Ya --> E[Settings > Plan: bandingkan paket]
    E --> F[Ajukan upgrade / hubungi tim]
    D -- Tidak --> G[Pesan: hubungi Owner bisnis<br/>+ tombol Minta upgrade ke Owner]
```

### 4.9 Kelola member & role

```mermaid
flowchart TD
    A[Settings > Members] --> B{Owner atau Admin?}
    B -- Tidak --> C[Akses ditolak / read-only]
    B -- Ya --> D{Aksi}
    D -- Undang --> E[Isi email + pilih role]
    E --> F[Undangan terkirim: status Pending]
    F --> G[Penerima menerima → jadi Member]
    D -- Ubah role --> H[Pilih role baru → simpan]
    D -- Cabut akses --> I[Konfirmasi → member dihapus dari bisnis]
```

Catatan: satu user bisa punya **role berbeda** di tiap bisnis. Hanya Owner yang dapat mengubah/mencabut Owner lain.

### 4.10 Ganti bahasa & tema

```mermaid
flowchart LR
    A[Menu user atau Settings > Preferences] --> B[Pilih Bahasa: Indonesia / English]
    B --> C[UI berganti bahasa,<br/>istilah metrik tetap Inggris]
    C --> D[Tersimpan di profil user<br/>berlaku di semua bisnis]
```

### 4.11 Pengguna baru: belum punya akun

Fitur terkait: A2 (registrasi & lupa password, P1), B2 (buat bisnis), B4 (undangan member). Untuk fase visual (P0) cukup Login (4.1); alur ini dibangun di fase P1.

```mermaid
flowchart TD
    A[Buka aplikasi] --> B{Cara masuk?}
    B -- Langsung --> C[Halaman Login]
    B -- Klik tautan undangan email --> D[Halaman Registrasi<br/>email terisi dari undangan]
    C --> E{Punya akun?}
    E -- Ya --> F[Login → lihat 4.1]
    E -- Belum --> G[Klik Daftar]
    G --> H[Halaman Registrasi]
    H --> I[Isi nama, email, password]
    I --> J{Data valid?<br/>email belum terpakai}
    J -- Tidak --> K[Tampilkan error di kolom terkait]
    K --> I
    J -- Ya --> L[Akun dibuat & otomatis login]
    D --> I
    L --> M{Datang dari undangan?}
    M -- Ya --> N[Otomatis bergabung ke bisnis pengundang<br/>dengan role dari undangan]
    N --> O[Overview bisnis tsb → lihat 4.1]
    M -- Tidak --> P[Buat bisnis pertama<br/>nama, industri, pilih paket]
    P --> Q[Overview: empty state onboarding<br/>→ lihat 4.3]
```

**Lupa password** (dari halaman Login):

```mermaid
flowchart LR
    A[Login → Lupa password] --> B[Isi email]
    B --> C[Tautan reset dikirim<br/>pesan sama walau email tidak terdaftar]
    C --> D[Buka tautan → isi password baru]
    D --> E{Tautan masih berlaku?}
    E -- Ya --> F[Password diganti → Login]
    E -- Tidak --> G[Pesan kedaluwarsa → minta tautan baru]
    G --> B
```

Catatan: undangan (4.9) ke email yang **belum punya akun** mengarah ke registrasi lebih dulu, lalu otomatis bergabung. Jika email sudah punya akun, penerima cukup login lalu menerima undangan.

---

## 5. Ketergantungan Antar Fitur

| Fitur | Bergantung pada |
|---|---|
| Overview terisi (D1–D4) | Sumber data terhubung + sinkron pertama (C) |
| Segmen & skor RFM (E) | Sumber data + field mapping (C6) |
| Wizard campaign (G2) | Minimal 1 BSP terhubung (C), segmen tersedia (E) |
| Estimasi biaya (G10) | BSP terpilih (tarif) + jumlah audiens |
| Status pesan & perpindahan segmen otomatis | Data status pesan dari BSP (delivered/read/replied) |
| AI generate (G5), persona (G7) | Paket Pro/Enterprise + kuota pesan AI |
| Semua akses | Bisnis aktif (B1) + role × paket (B5, B7) |

## 6. Cakupan Fase Visual (P0)

Yang dibangun sebagai UI dengan data dummy: A1, A4, A5 · B1, B4–B7 · C1–C5, C8 · D1–D11 · E1, E2, E4 · F1, F2 · G1–G8, G10, G11 · H1 · I1–I3 · J1, J3, J5.

Ditunda (P1/Later): registrasi & profil lengkap, tambah bisnis, field mapping, log sinkron, ekspor, persona customer (manual & Optimize with AI), template WhatsApp, notifikasi, ajukan sesi konsultasi, journey builder, A/B test, custom BI, pencarian global.

## 7. Keputusan yang Sudah Ditetapkan

- **Konsultasi strategi (J4):** cukup tombol "Ajukan sesi"; tanpa penjadwalan di dalam aplikasi.
- **Rekomendasi aksi (D5):** terkunci di Starter (berbasis AI).
- **Persona customer:** bisa diisi manual (semua paket) atau lewat tombol **Optimize with AI** (Pro & Enterprise); hasil AI tetap bisa diedit manual.
- **Ekspor data:** tersedia di semua paket.

## 8. Pertanyaan Terbuka

Tidak ada yang blocking.
