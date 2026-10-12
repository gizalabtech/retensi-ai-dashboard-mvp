# Retensi AI Dashboard — Planning

> Status: draft v0.10 · Tahap: visual-first (dummy data) · Referensi: [01-retensi-ai-overview.md](01-retensi-ai-overview.md)

---

## 1. Tujuan

Bikin dashboard **Core Platform Retensi.ai** yang bantu brand untuk:
1. **Naikin Customer Lifetime Value (CLV)**
2. **Segmentasi customer** (9 cluster RFM yang dinamis)
3. **Bikin AI campaign** (autonomous journey + Generative Persona)

Fokus sekarang: **UI dulu** pakai dummy data. Integrasi data asli belakangan, tapi arsitekturnya kita siapin dari awal biar gampang disambung.

## 2. Keputusan yang Sudah Diambil

| Topik | Keputusan |
|---|---|
| User | Owner/marketing lead brand D2C kecil–menengah (utama), solopreneur & enterprise (sekunder). |
| Multi-bisnis | **1 akun user bisa pegang >1 akun bisnis**, jadi butuh workspace switcher + role management. |
| Tampilan antar paket | Sama semua. Fitur yang belum kebuka di paket bawahnya **dikunci** (locked). |
| Data | Dummy dulu, lewat data layer bertipe yang nanti tinggal diganti ke API asli. |
| Integrasi | Semua paket (termasuk Starter) bisa connect ke **BSP WhatsApp** dan **POS/CRM/ERP**. Satu bisnis bisa punya **lebih dari satu data source**. |
| Pemasangan integrasi | Self-serve (API) **atau** dibantu tim Retensi lewat **wizard Integration Setup**. Ada tombol bantuan. |
| Biaya campaign | **Gak ada konsep campaign spending cost.** Estimasi biaya kirim gak ditampilin karena gak bisa diprediksi pasti, dan gak ada saldo/kuota BSP. Success metrics campaign dihitung dari **Retention Sales yang berasal dari campaign**. |
| Logo vendor | Monogram/teks dulu. Ganti logo resmi kalau sudah ada aset berizin. |
| UI framework | **shadcn/ui**, tema **neutral**. HeroUI sempat dievaluasi tapi **gak dipakai** (sidebar, stepper, dan chart-nya berbayar/Pro). |
| Tipografi | **Base font 16px** (default shadcn 14px) karena user non-teknis dan teks Bahasa Indonesia cenderung panjang. Lihat 3.1. |
| Ikon | **Tabler Icons** (`@tabler/icons-react`), varian outline & filled. |
| Bahasa | UI **Bahasa Indonesia** (istilah metrik tetap Inggris: CLV, RFM, Churn Rate, dst.) + opsi ganti ke English. UI settings-nya **P2**, tapi fondasi i18n tetap terpasang. |
| Akun & Auth | **Login, registrasi, lupa password, dan profil user = P0** (UI-only). Preferensi bahasa & tema = **P2**. |
| Struktur menu | **Segments, Customers, Campaigns digabung jadi satu modul "Customer Journey"** (tab di dalam halaman). Autonomous Journey ikut jadi tab yang locked di Pro+. |
| Product Lifecycle | Tiap kategori produk punya **siklus hidup**, **toleransi churn**, dan tindakan default. Jadi dasar rekomendasi campaign dan mencegah kita nawarin produk yang masih dalam siklus. Katalog **per bisnis** (template awal: Optik). Lihat 5.5. |
| Data customer | **Gak ngumpulin data profil customer.** Customer dikenali lewat **`customer_id`**, nama ditampilkan **di-masking**. Lihat 4.4. |
| Brand guideline | Netral dulu. Warna/logo menyusul lewat design token. |
| Tech stack | Diserahin ke saya (lihat bagian 3). |

## 3. Tech Stack

| Layer | Pilihan | Catatan |
|---|---|---|
| Framework | Next.js (App Router) + TypeScript | Basis paling mateng untuk shadcn/ui. |
| Styling | Tailwind CSS + design tokens (CSS variables) | Token bikin ganti brand nanti jadi gampang. |
| Komponen | shadcn/ui (tema neutral) | Init dengan `iconLibrary: tabler`. |
| Ikon | Tabler Icons | Outline = state biasa, filled = state aktif/terpilih (mis. item sidebar yang aktif). |
| Chart | shadcn Charts (Recharts) | |
| i18n | `next-intl`, locale `id` (default) & `en` | Translation key per fitur. Istilah metrik gak diterjemahin. |
| State | Zustand (workspace aktif, paket, locale) + URL state untuk filter | Ringan, cukup untuk fase visual. |
| Data | Fixtures TypeScript di `src/data/` + repository interface + adapter `DataSourceAdapter` (POS/CRM/ERP) & `BspAdapter` (WhatsApp) | Implementasi mock bisa diganti ke API asli tanpa nyentuh komponen. |
| Tabel | TanStack Table (via shadcn Data Table) | Untuk list customer/campaign. |
| Tema | `next-themes` (light/dark) | Sudah terpasang. UI settings tema = P2. |

> Ini usulan, masih bisa direvisi.

### Catatan Fase 0 (sudah terpasang)

Next.js 16.3 (Turbopack) · React 19 · Tailwind 4 · shadcn `radix-nova` (neutral, ikon Tabler) · next-intl 4 · next-themes · Zustand · Recharts. Di Next 16, `middleware.ts` namanya jadi **`src/proxy.ts`**. Plugin `createNextIntlPlugin` gak dipakai (dia load `@swc/core` yang gagal divalidasi di mesin dev ini), diganti alias `next-intl/config` manual di `next.config.ts`.

### 3.1 Skala Tipografi (override default shadcn)

Default shadcn pakai `text-sm` (14px) hampir di semua komponen. Kita naikin lewat satu override di `@theme` pada `globals.css` (Tailwind v4), jadi semua komponen shadcn ikut berubah tanpa edit `components/ui` dan gak ketimpa waktu `shadcn add`.

| Token | Default | Kita | Dipakai untuk |
|---|---|---|---|
| `--text-sm` | 14px | **16px (1rem)** | Isi: body, input, select, button, item menu, sel tabel, item sidebar. |
| `--text-xs` | 12px | **14px (0.875rem)** | Sekunder: header tabel, label field, label kartu KPI, badge. Teks chart minimal 13px. |
| `--text-2xs` (baru) | – | **12px (0.75rem)** | Ukuran terkecil, khusus caption dan label pendek (mis. "100.000 dari 100.000", "Hampir penuh", tombol kecil, caption kuota sidebar). |
| Judul halaman | – | ~28–30px | Tetap lebih gede dari body. |
| Angka KPI | – | 24px (judul seksi 20px) | Mengikuti desain Figma. |

- Tinggi kontrol dan padding dinaikin dikit (mis. `h-9` → `h-10`) di Button, Input, Select supaya gak sesak dan lebih enak di-tap di tablet.
- Root `html` tetap 16px, skala `rem` gak diubah.

## 4. Model Akses: Workspace, Role, dan Paket

### 4.1 Konsep
- **User** punya banyak **Membership**.
- **Membership** = (user, business workspace, role).
- **Business workspace** = satu akun bisnis, dengan **paket sendiri** (Starter/Pro/Enterprise), kuota, dan datanya sendiri.
- Paket nempel di **bisnis**, bukan di user. Jadi satu user bisa punya satu bisnis Starter dan satu bisnis Pro.

```
User ──< Membership >── Business (plan, quota, data)
              └─ role
```

### 4.2 Role (usulan, disederhanakan jadi 2)
| Role | Kemampuan |
|---|---|
| **Admin** | Semua akses: billing/paket, hapus bisnis, kelola member & role, **integrasi & kredensial**, pengaturan bisnis (termasuk katalog Product Lifecycle), plus semua yang bisa dilakuin Operator. |
| **Operator** | Kerjaan harian: lihat Overview/segmen/customer/laporan, bikin/edit/jalanin campaign, export data. Gak bisa ubah integrasi, member, paket, dan pengaturan bisnis (cuma lihat). |

Aturan tambahan:
- Bisnis harus punya **minimal 1 Admin**. Admin terakhir gak bisa di-demote atau dicabut.
- Integrasi (connect/disconnect/edit kredensial) hanya untuk **Admin**. Operator cuma bisa lihat status.
- Role **Viewer** (read-only) dan pemisahan Analyst gak dipakai dulu. Bisa ditambah lagi nanti kalau ada kebutuhan (lihat 12).

Aturan akses = **role × paket**. Contoh: Operator di bisnis Starter tetap gak bisa lihat ROI dashboard karena paketnya belum buka fitur itu.

### 4.3 Plan gating (asumsi dari deck, perlu dicek lagi)
| Fitur | Starter | Pro | Enterprise |
|---|---|---|---|
| Overview & KPI dasar | ✅ | ✅ | ✅ |
| Segmentasi 9 cluster | ✅ | ✅ | ✅ |
| Integrasi BSP WhatsApp & POS/CRM/ERP (multi data source) | ✅ | ✅ | ✅ |
| Campaign performance report | ✅ | ✅ | ✅ |
| **AI Engine** (generate konten campaign pakai AI, persona) | 🔒 | ✅ | ✅ |
| Autonomous journey | 🔒 | ✅ | ✅ |
| ROI dashboard & dual-layer report | 🔒 | ✅ | ✅ |
| Strategic consulting session | add-on | 1x/bulan | dedicated |
| Custom BI / dedicated API | 🔒 | 🔒 | ✅ |
| Batas kontak CDP | 10.000 | 100.000 | custom |
| Kuota pesan AI | 10.000/bln | 100.000/bln | uncapped |

Catatan: di Starter, "Non-Integration" di deck kita artikan **gak ada integrasi ke AI Engine**, bukan gak ada integrasi data/BSP. Campaign di Starter tetap bisa dibuat, cuma pesannya ditulis manual (tombol "Generate dengan AI" locked).

Implementasi: satu komponen `<LockedSection requires="pro">` yang nampilin preview blur + CTA upgrade, plus satu helper `can(role, plan, feature)`.

### 4.4 Data Customer: tanpa profil, pakai `customer_id`, nama di-masking

- Retensi **gak ngumpulin atau nyimpen data profil customer** (nama asli, telepon, email, alamat). Yang diterima/disimpan: `customer_id`, transaksi, status pesan, dan skor RFM turunannya.
- **`customer_id`** jadi identitas utama di semua tampilan (tabel, detail, search, export, laporan).
- **Nama customer di-masking** (contoh `Amel Sari` → `A*** S***`). Fungsinya cuma pembeda visual. Nama asli gak pernah ditampilin atau di-export.
- Dampaknya: search pakai `customer_id`, export tanpa nama asli, persona dihitung dari perilaku (bukan demografi), dan variabel nama di pesan campaign perlu diputuskan (lihat 12).
- Di data layer: tipe `Customer` cuma berisi `customerId`, `maskedName`, skor, segmen, dan data source. Gak ada field profil.

## 5. Sitemap & Halaman

```
/[locale]
├─ overview                 ← fokus fase 1
├─ customer-journey         (satu modul, empat tab)
│   ├─ segments             (list 9 cluster + detail per cluster)
│   │   └─ [segmentId]
│   ├─ customers            (list + detail customer ber-customer_id, RFM score; tanpa profil)
│   │   └─ [customerId]
│   ├─ campaigns
│   │   ├─ (list)
│   │   ├─ new              (AI campaign creation)
│   │   └─ [campaignId]
│   └─ autonomous           (Autonomous Journey; 🔒 Pro+). Cuma placeholder "Segera hadir", builder belum dibuat
├─ reports                  (campaign performance; ROI 🔒 Pro+)
└─ settings
    ├─ business             (profil bisnis)
    ├─ integrations         (katalog BSP & POS/CRM/ERP, status, wizard setup, bantuan)
    ├─ members & roles
    ├─ plan & usage         (kuota CDP & pesan AI)
    ├─ product-lifecycle    (katalog siklus produk)
    ├─ profile              (profil user; P0)
    └─ preferences          (bahasa ID/EN, tema; P2)

/login · /register · /forgot-password   (publik; P0)
```

Shell global: **sidebar** (Overview · Customer Journey · Reports · Help · Settings), **topbar** dengan **workspace switcher**, indikator paket, dan menu user. Detail lengkap ada di [03-features-sitemap-userflow.md](03-features-sitemap-userflow.md).

Semua halaman selalu nampilin data **satu bisnis aktif** yang dipilih di workspace switcher. Gak ada tampilan gabungan lintas bisnis.

### 5.1 Halaman Overview (prioritas pertama)
Menjawab tiga pertanyaan owner bisnis: *berapa uang yang berhasil diselamatkan, berapa yang terancam hilang, dan apa yang harus dikerjain sekarang.* Isinya sengaja **minimal**: angka ringkas dan 9 segmen. Analisis dan detail ada di Reports dan Customer Journey.

Layout ini sudah menjadi halaman utama di `/overview` (menggantikan Overview lama; rute `/overview-v2` dihapus) dan mengikuti desain Figma (frame "Overview"). Tanpa judul halaman yang terlihat dan tanpa filter rentang waktu: angka selalu **30 hari terakhir** dibanding 30 hari sebelumnya (filter rentang pindah ke Reports). Dari atas ke bawah:

1. **Customers & Retention** (judul kiri, "Last updated on Tue, Oct 6 2026, 9:12" di kanan): 8 kartu dalam grid 4×2. Baris 1 database customer: Total Contacts (= Total Database), Active Customer, Churn Customer, Customer Lifetime Value. Baris 2 uang & retensi: Potential Retention Sales, Retention Sales, Churn Risk (nominal Rupiah lengkap), Retention Rate. Tiap kartu: ikon, label, angka, perubahan. Penjelasan metrik lewat ikon bantuan (?) dengan tooltip.
2. **Customer Segmentation** (kiri) dan **Campaigns & Orders** (kolom kanan 300px) berdampingan. Segmentasi: grid 3×3, latar tipis sesuai kelompok warna, jumlah customer + badge persen dari database, perubahan, Average trx, Sales contribution. Campaigns & Orders: Campaign Sent, Campaign Success Rate ("48 dari 104 campaign"), Repeat Order Rate, Avg Repeat Order Period ("24 days").
3. **Tiga kartu bento di bagian bawah:** kiri, kartu tinggi **Rekomendasi aksi (Next best action)** berisi tiga rekomendasi teratas dengan tombol "Buat campaign" (🔒 Pro+); kanan atas **Retention Sales dari campaign** + porsinya dari total (semua paket); kanan bawah **Active campaign**: jumlah campaign yang sedang berjalan + tiga teratas (nama, tujuan, progres terkirim, hasil sementara) dan link "Lihat semua" ke Campaigns (semua paket). Kedua sisi sama tinggi. Di area sempit ketiganya menumpuk satu kolom (Retention Sales dari campaign, Rekomendasi aksi, Active campaign).

**Kuota paket** (kontak CDP & pesan AI vs batas paket) tidak lagi di Overview; tampil di **kartu paket sidebar** (nama paket, bar kuota, peringatan "Almost full" bila ≥90%, tombol Upgrade). Saat sidebar diciutkan, kuota tampil sebagai dua cincin progres dengan tooltip.

Dipindah dari Overview lama: Tren Retention Sales dan ROI ke Reports. Daftar campaign lengkap tetap di Customer Journey › Campaigns; Overview hanya ringkasan campaign yang sedang berjalan. Definisi: Active Customer = 6 segmen RFM atas, Churn Customer = 3 segmen bawah (About to Sleep, At Risk, Hibernating), Retention Rate = Active ÷ Total Database. Perubahan metrik churn diberi warna terbalik (naik = merah).

### 5.2 Customer Journey › Segments & Customers
- Grid/matriks 9 cluster dengan definisi, strategi, ukuran, dan nilai Rupiah.
- Detail cluster: list customer (`customer_id` + nama di-masking), tren perpindahan segmen, saran strategi. Tombol "Create campaign" ada **per strategi** (status belum jalan / Running / Completed + "Run again"), bukan satu tombol per segmen (v0.10, lihat PRD 8.5.1).
- Tab Customers: tabel + detail customer (RFM, CLV, riwayat transaksi & pesan). Tanpa data profil.

### 5.3 Customer Journey › AI Campaign Creation
Alur wizard:
1. Pilih tujuan (Repeat Order / Cross-sell / Upselling / Replacement / Winback / Service Appointment / Delightful / CSAT) dan **segmen target** atau **customer yang sudah mau due untuk produk tertentu** (5.5). Bisa terisi otomatis dari rekomendasi lifecycle.
2. Pilih/atur **persona** (gaya bahasa, mis. formal-Professional vs kasual-Young) dan channel (WhatsApp/Email).
3. **Generate pesan AI** + preview tampilan chat, dengan variasi per persona. (Starter: 🔒 AI locked, pesan ditulis manual dengan preview chat yang sama.)
4. Atur trigger & jadwal (mis. tanggal gajian, H+14, siklus produk habis). Cek **template WhatsApp** (status approval) di BSP yang dipilih.
5. **Ringkasan sebelum jalan:** jumlah audiens dan jumlah pesan (tanpa estimasi biaya), lalu review dan jalanin.

Prasyarat: minimal satu BSP sudah connect. Kalau belum, wizard nampilin CTA ke Settings → Integrations.

### 5.4 Integrations

**Katalog** (dua kategori, dari materi "Integration and Tools Compatibility". Logo pakai monogram dulu):
- **BSP WhatsApp:** Qiscus, Mekari Qontak, Halo AI, Barantum, Pancake, Cekat.AI, mimin, ivosights, dst.
- **POS/CRM/ERP:** Microsoft Dynamics CRM, Salesforce, ESB, Moka, HubSpot, Oracle Cloud CX, Odoo, Majoo, SAP CX, Zoho CRM, Pipedrive, dst.

**Kemampuan:**
- Satu bisnis bisa connect ke **beberapa data source** (mis. POS toko + CRM + e-commerce) dan beberapa BSP (sudah dikonfirmasi: satu bisnis boleh punya lebih dari satu BSP).
- Status per koneksi: `Belum terhubung` · `Menghubungkan` · `Terhubung` · `Sinkron berjalan` · `Error`, plus *terakhir sinkron* dan ringkasan (jumlah record).
- **Field mapping** dasar: kolom transaksi/customer → Recency, Frequency, Monetary. Untuk Product Lifecycle, mapping juga harus sampai level item (lihat 5.5).
- **Dua jalur pemasangan:**
  1. **Self-serve:** form koneksi (API key/credential) per vendor.
  2. **Dibantu tim Retensi:** tombol *Integration Setup* buka **wizard** (pilih sistem → info teknis/PIC → jadwal → kirim request), lalu statusnya jadi "Menunggu tim Retensi".
- Tombol **Bantuan** di tiap kartu/halaman integrasi (hubungi tim / dokumentasi).
- Cuma Admin yang bisa ubah. Operator read-only.

**Dampak ke halaman lain:**
- **Overview:** selama belum terhubung dan tersinkron, tampil layout **First Time User** (For you di atas dengan kartu setup: connect data source → connect BSP; Customers & Retention kosong; satu kartu empty state menggantikan Segmentation dan Campaigns and Sales). Checklist terpisah sudah dihapus. Badge *"Data diperbarui X menit lalu"* dan warning sinkron error mengikuti PRD (D11 dihapus dari Overview di v1.6; status sinkron ada di Integrations).
- **Campaign:** pilih BSP pengirim dan laporan pakai status pesan dari BSP (sent → delivered → read → replied). Status "read tapi gak beli" jadi sinyal perpindahan segmen (contoh Kak Amel di deck).
- **Customer Journey (Customers/Segments):** nampilin asal data source tiap customer. `customer_id` dari source dipakai sebagai identitas.

### 5.5 Product Lifecycle

**Masalah yang dijawab:** customer yang baru beli satu produk gak boleh langsung ditawarin produk yang sama. Yang tepat adalah memperkirakan **kapan dia bakal butuh lagi** dan **apa yang pas ditawarin saat itu**. Contoh: orang yang baru beli frame kacamata gak mungkin ditawarin frame lagi, tapi kita bisa estimasi kapan dia perlu ganti frame.

**Model per kategori produk:**
- *Siklus hidup* (hari) → `due date = tanggal beli + siklus`.
- *Toleransi churn* (hari pasif setelah due date) → `batas churn = due date + toleransi` (contoh softlens harian: 30 + 5 = hari ke-35).
- *Tindakan default:* Repurchase, Cross-selling, Upselling, Replacement, Advisory, Service Appointment, Delightful Experience.
- *Status siklus* per customer-produk: Belum jatuh tempo → Waktunya beli lagi (mulai 7 hari sebelum due date sampai batas churn) → Lewat toleransi.

**Contoh template Optik** (cuma ilustrasi, angka dan tindakannya **bukan data fix**): softlens harian 30 hari (H+5), softlens bulanan 90 (H+7), cairan pembersih 60 (H+10), lensa standar 365 (H+30), lensa premium Blue-Ray/Photocromic 540 (H+30), lensa progresif 730 (H+60), frame fashion 180 (H+14), pemeriksaan mata 365 (H+14), fitting/cleaning frame 120 (H+7). Tabel lengkapnya ada di 03 bagian K. Untuk dummy data, angkanya bebas kita sesuaikan.

**Hubungannya dengan fitur lain:**
- **Bukan pengganti segmentasi RFM.** Status siklus itu dimensi terpisah dari 9 cluster, jadi bisa dipakai bareng (mis. At Risk + Lewat toleransi untuk produk tertentu).
- **Campaign:** daftar tujuan diperluas (Upselling, Replacement, Advisory, Service Appointment, Delightful Experience). Wizard bisa dibuka dari rekomendasi lifecycle dengan tujuan & audiens sudah terisi. Customer yang masih dalam siklus dikecualikan.
- **Customers:** ada panel "Siklus Produk" di detail customer dan filter "akan jatuh tempo".
- **Settings:** halaman `/settings/product-lifecycle` (katalog + template industri). Admin yang bisa ubah.
- **Integrations:** field mapping harus sampai level item (SKU, kategori, qty, tanggal), bukan cuma R/F/M. SKU dipetakan ke kategori lifecycle.
- **Privasi:** pesan lifecycle sifatnya generik, gak nyebut data kesehatan/resep.
- **Paket:** rekomendasi berbasis rule jalan di semua paket (asumsi). Narasi AI dan penyesuaian siklus otomatis = Pro+ (Later).

## 6. Design & UX Prinsip

- **Bahasa sederhana** untuk user non-teknis. Angka selalu dikaitkan ke Rupiah dan tindakan.
- **Neutral theme**, semua warna lewat token, siap di-rebrand.
- **Ikon Tabler:** outline default, filled untuk state aktif/penekanan. Konsisten di sidebar, tab, dan status.
- **Locked state** jelas tapi gak mengganggu: preview blur, badge paket, CTA upgrade.
- **Responsif** desktop-first, tetap enak dipakai di tablet. Mobile menyusul.
- **Aksesibilitas:** kontras WCAG AA, navigasi keyboard (bawaan shadcn/Radix), status jangan cuma dibedain lewat warna.
- **Empty/loading/error state** dirancang dari awal.

## 7. i18n

- Locale: `id` (default), `en`. Settings-nya di **Settings → Preferences** (plus toggle cepat di menu user). **UI settings = P2**, fondasi i18n sudah terpasang.
- Istilah metrik **gak diterjemahin** di kedua bahasa: CLV, RFM, Churn Rate, Retention Rate, Winback Rate, Repeat Order Rate, AOV, CSAT.
- Nama 9 segmen tetap Inggris (Champion, At Risk, dst.). Deskripsi/strategi yang diterjemahin.
- Format angka & mata uang ngikut locale (`Rp 1.500.000` vs `IDR 1,500,000`). Default mata uang IDR.
- Preferensi bahasa disimpan per **user** (bukan per bisnis).

## 8. Struktur Proyek (usulan)

```
src/
├─ app/[locale]/(dashboard)/...   halaman & layout
├─ components/
│   ├─ ui/                        shadcn
│   ├─ layout/                    sidebar, topbar, workspace switcher
│   ├─ charts/
│   └─ features/{overview,segments,campaigns,...}
├─ data/                          fixtures + repository interface
├─ lib/                           access control (can), formatters, utils
├─ messages/{id,en}.json          translation
└─ store/                         workspace, plan, locale
```

## 9. Tahapan Build

| Fase | Isi | Hasil |
|---|---|---|
| **0. Fondasi** | Scaffold Next.js, shadcn (neutral, Tabler), i18n, tema, struktur folder | Proyek jalan, halaman kosong ber-shell. |
| **1. Shell & Access** | Sidebar, topbar, workspace switcher, dummy multi-bisnis, role & plan switcher (demo), `LockedSection` | Navigasi lengkap + gating bisa didemoin. |
| **1.5 Integrations** | Katalog, kartu status, form koneksi (mock), wizard Integration Setup, tombol bantuan | Alur "connect data" bisa didemoin dari kartu For you dan kartu empty state di Overview First Time User. |
| **2. Overview** ✅ | Semua widget di 5.1 dengan dummy data, layout mengikuti desain Figma; shell (sidebar, topbar, panel kanan) ikut disesuaikan | Halaman utama selesai. Sisa: **Overview First Time User** (D10; desain Figma sudah disetujui, tinggal dibangun di frontend) dan warning sinkron gagal, menunggu Integrations. |
| **2.5 Auth & Profil** | Halaman login, registrasi, lupa password (publik), profil user (`/settings/profile`). UI-only | Alur masuk bisa didemoin. |
| **3. Customer Journey: Segments & Customers** | Modul `customer-journey` bertab, peta 9 cluster + detail, list & detail customer (`customer_id`, nama di-masking). Rute lama `/segments`, `/customers` dipindah/redirect | |
| **3.5 Product Lifecycle** | Katalog siklus (`/settings/product-lifecycle`), panel siklus di detail customer, filter jatuh tempo, rekomendasi lifecycle | Dummy data sampai level SKU. |
| **4. Customer Journey: Campaigns** | Wizard (tujuan diperluas, suppression), preview chat, list & detail campaign, tab Autonomous Journey (placeholder locked) | |
| **5. Reports & Settings** | Campaign performance, ROI (locked), members & roles, plan & usage | |
| **6. Polish** | Responsif, a11y, empty/error state, dark mode | Siap review visual. |
| **7. Preferensi (P2)** | UI settings bahasa ID/EN dan tema, toggle cepat di menu user | |
| **Later** | Sambung data asli (API/BSP), auth beneran (backend), **Autonomous Journey builder** (fase visual cuma placeholder) | Di luar scope sekarang. |

## 10. Risiko & Asumsi

- **Pembagian fitur per paket** di 4.3 cuma tebakan dari tabel harga, perlu dicek lagi.
- **Role & izin** di 4.2 itu usulan, belum ada di deck.
- Angka dummy harus realistis dan konsisten (mis. ngikut contoh kalkulator di deck: 10.000 kontak, AOV Rp500.000) supaya demonya meyakinkan.
- Rumus CLV, RFM scoring, dan batas perpindahan segmen gak dijelasin detail di deck. Untuk dummy kita tentuin sendiri, untuk data asli perlu spesifikasi dari tim Retensi.
- Katalog Product Lifecycle di dokumen ini cuma contoh. Angka siklus & toleransi asli ditentuin per bisnis.

## 11. Keputusan Terbaru

- Pembagian fitur per paket (4.3) dan role yang beda per bisnis: **disetujui sebagai asumsi kerja**, bisa direvisi kalau ada spesifikasi resmi.
- **Role disederhanakan (v0.4):** cuma 2 role, **Admin** (gabungan Owner + Admin) dan **Operator** (gabungan Marketer + Analyst). Viewer dihapus. Nama "Operator" masih sementara.
- **Autonomous Journey:** belum dibangun, cuma tab placeholder di Customer Journey (locked Pro+). Sebelumnya item sidebar sendiri.
- **Prioritas akun (v0.2):** login, registrasi, lupa password, profil user = P0. Preferensi bahasa & tema = P2.
- **Customer Journey (v0.2):** Segments, Customers, Campaigns digabung jadi satu modul bertab.
- **Data customer (v0.2):** tanpa profil, pakai `customer_id` + nama di-masking (4.4).
- **Product Lifecycle (v0.3):** katalog siklus per bisnis jadi dasar rekomendasi campaign, dimensinya terpisah dari RFM (5.5). Tabel Optik cuma contoh.
- **Tanpa campaign spending cost (v0.5):** gak ada estimasi/pencatatan biaya kirim per campaign. Success metrics campaign dihitung dari Retention Sales yang berasal dari campaign. ROI (Pro+) dibandingkan ke biaya platform (harga paket) saja.
- **ROI & non-sales goals (v0.6):** Overview cuma angka penjualan; ROI pindah ke Reports (Pro+). Success metrics non-sales goals (CSAT, Service Appointment, Delightful) dipisah dari sales goals. Rincian di 03 bagian I.
- **Overview mengikuti desain Figma (v0.9):** filter rentang waktu pindah ke Reports (Overview tetap 30 hari terakhir). Penanda "Zona risiko" di segmen churn dihapus. Kartu Plan quota diganti **Active campaign**; kuota paket pindah ke kartu paket sidebar (data per bisnis + peringatan "Almost full"). Label mengikuti desain: Total Contacts, Campaign Sent, "N days", "Last updated on …" (Inggris).
- **Overview First Time User (v0.10):** layout khusus untuk bisnis yang belum menghubungkan data source dan BSP (desain Figma "Overview – First Time User", PRD 8.4.2). For you naik ke paling atas dan tetap tampil; checklist terpisah dihapus (langkah setup jadi kartu For you); Customer Segmentation dan Campaigns and Sales diganti satu kartu empty state dengan tombol "Connect your Service Provider". Filter rentang disembunyikan dan nilai KPI tampil "—". Copy sementara Inggris.
- **Ukuran teks minimum (v0.9):** 12px (`text-2xs`) khusus caption dan label pendek; isi tetap 16px, sekunder 14px.
- **Shell (v0.9):** sidebar & topbar mengikuti desain Figma. Panel kanan berbingkai membulat dengan jarak 4px; yang di-scroll hanya isi panel. Sidebar bisa diciutkan ke mode ikon 72px. Tombol ganti bahasa dan badge paket di topbar dihapus (paket tampil di kartu sidebar).
- **Overview V2 jadi halaman utama (v0.8):** layout baru menggantikan Overview lama di `/overview`, `/overview-v2` dihapus. Komponen Overview lama yang sudah tidak dipakai menunggu dibersihkan (yang masih dipakai V2: `Delta`, `QuotaCard`).
- **Sinkronisasi dokumen (v0.8):** batas status "Waktunya beli lagi" = 7 hari sebelum due date (ikut PRD). Daftar pertanyaan terbuka disamakan dengan 03. Autonomous Journey (H1) tetap tab placeholder P0 di 03, tapi belum tercantum di PRD (perlu ditambahkan di PRD).
- **Overview (v0.7):** Active/Churn Customer ikut segmen RFM, Retention Rate = Active ÷ Total Database, warna perubahan metrik churn dibalik, dan Next best action tampil lagi di Overview (Pro+).
- **Success metrics campaign (v0.6):** Campaign Success Rate = % campaign selesai yang mencapai target Retention Sales-nya sendiri. Tracking period 7 hari sejak pesan sampai (*delivered*), campaign terakhir dapat kredit, pembelian pertama gak dihitung. Booking dari balasan WhatsApp, kedatangan dari transaksi Rp0 di POS.
- **Multi-bisnis:** yang tampil cuma ringkasan bisnis aktif. Gak ada tampilan gabungan lintas bisnis.
- **Integrasi:** semua paket bisa connect ke BSP dan POS/CRM/ERP. Yang locked di Starter cuma AI Engine (generate konten AI) dan autonomous journey. Multi data source didukung. Pemasangan self-serve atau lewat wizard tim Retensi, plus tombol bantuan. Logo pakai monogram dulu.

## 12. Pertanyaan Terbuka

Gak ada yang blocking untuk dokumen. Hal-hal ini perlu dicek sebelum fase terkait (daftar lengkap dan detailnya ada di 03 bagian 8; nomor di sini ringkasan, bukan penomoran yang sama):
1. Siapa yang masking nama, dan siapa yang pegang `customer_id` (data source atau Retensi)?
2. Variabel nama di pesan campaign kalau gak ada nama asli (usulan: diisi BSP saat kirim).
3. Pembuatan bisnis pertama setelah registrasi (B2) ikut P0 atau nggak.
4. Autonomous Journey jadi tab, bukan item sidebar. Setuju?
5. Migrasi rute lama Fase 1–2 ke `/customer-journey/*`.
6. Template industri selain Optik, transaksi bundel, dan rekomendasi lifecycle di Starter.
7. Nama role kedua (sementara "Operator").
8. Dengan cuma 2 role, siapa yang boleh hapus bisnis dan cabut Admin lain (sekarang: semua Admin, dengan konfirmasi). Perlu "primary admin"?
9. Pembelian bundel (frame + lensa satu transaksi): dipecah per item di POS atau satu baris?
10. Apakah "potensi hasil" di wizard tetap dihapus (sekarang dihapus dari ringkasan, bareng estimasi biaya)?
11. **Rumus Potential Retention Sales dan Churn Risk:** masih placeholder. Angka sheet (5,5 M) bukan Retention Sales (2,355 M) + Churn Risk (2,954 M) = 5,309 M. Perlu rumus resmi dari tim Retensi.
12. **Data historis segmen:** Retention Rate dan perubahan metrik snapshot butuh snapshot segmen per tanggal. Dari mana sumbernya (dummy dan API asli)?
13. **Campaign Success Rate:** target campaign opsional, jadi angkanya cuma mewakili campaign yang punya target. Cukup, atau target dibuat wajib?
14. **Atribusi last-touch 7 hari** bisa menggelembungkan angka (pembelian organik ikut terhitung). Perlu catatan di UI atau cara lain?
15. **ID bentrok antar data source:** aturan pemetaan ke format `CUST-000123` kalau ada lebih dari satu data source.
16. **Urutan fase:** Integrations (1.5) dan Auth (2.5) sebaiknya sebelum Customer Journey, atau Overview First Time User (D10) diberi dummy dulu?
17. **Kapan Overview First Time User berakhir:** sampai data source **dan** BSP terhubung dan tersinkron (sekarang di PRD), atau cukup setelah sinkron data source pertama (bagian campaign lalu pakai empty state D12)?
18. **Operator di Overview First Time User:** asumsi saat ini tombol dan kartu setup yang butuh Admin diganti "Minta akses ke Admin". Perlu desain khusus?
