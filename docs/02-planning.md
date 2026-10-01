# Retensi AI Dashboard — Planning

> Status: draft v0.1 · Tahap: visual-first (data dummy) · Referensi: [01-retensi-ai-overview.md](01-retensi-ai-overview.md)

---

## 1. Tujuan

Membangun dashboard **Core Platform Retensi.ai** yang membantu brand:
1. **Meningkatkan Customer Lifetime Value (CLV)**
2. **Segmentasi customer** (9 cluster RFM dinamis)
3. **Membuat AI campaign** (journey otonom + Generative Persona)

Fokus saat ini: **visual/UI dulu** dengan data dummy. Integrasi data nyata ditunda, tapi arsitekturnya disiapkan agar mudah disambung.

## 2. Keputusan yang Sudah Diambil

| Topik | Keputusan |
|---|---|
| Pengguna | Pemilik/marketing lead brand D2C kecil–menengah (utama), solopreneur & enterprise (sekunder). |
| Multi-bisnis | **1 akun user dapat mengelola >1 akun bisnis** → butuh workspace switcher + role management. |
| Tampilan antar paket | Sama; beberapa section **terkunci** untuk paket di bawahnya. |
| Data | Dummy dulu, lewat lapisan data bertipe yang bisa diganti ke API nyata. |
| Integrasi | Semua paket (termasuk Starter) bisa terhubung ke **BSP WhatsApp** dan **POS/CRM/ERP**. Satu bisnis bisa punya **lebih dari satu sumber data**. |
| Pemasangan integrasi | Self-serve (API) **atau** dibantu tim Retensi lewat **wizard Integration Setup**; ada tombol bantuan. |
| Biaya kirim | Cukup **estimasi biaya per campaign** (tanpa saldo/kuota BSP). |
| Logo vendor | Monogram/teks dulu; ganti logo resmi bila ada aset berizin. |
| UI framework | **shadcn/ui**, tema **neutral**. HeroUI sempat dievaluasi dan **tidak dipakai** (sidebar, stepper, dan chart-nya berbayar/Pro). |
| Tipografi | **Base font 16px** (lebih besar dari default shadcn 14px) karena pengguna non-teknis dan teks Bahasa Indonesia panjang. Lihat 3.1. |
| Ikon | **Tabler Icons** (`@tabler/icons-react`), memakai varian outline & filled. |
| Bahasa | UI **Bahasa Indonesia** (istilah metrik tetap Inggris: CLV, RFM, Churn Rate, dst.) + **pengaturan ganti ke English**. |
| Brand guideline | Netral dulu; warna/logo bisa menyusul lewat design token. |
| Tech stack | Diserahkan ke saya (lihat bagian 3). |

## 3. Tech Stack

| Layer | Pilihan | Catatan |
|---|---|---|
| Framework | Next.js (App Router) + TypeScript | Basis paling matang untuk shadcn/ui. |
| Styling | Tailwind CSS + design tokens (CSS variables) | Token memudahkan ganti brand nanti. |
| Komponen | shadcn/ui (tema neutral) | Init dengan `iconLibrary: tabler`. |
| Ikon | Tabler Icons | Outline = state biasa, filled = state aktif/terpilih (mis. item sidebar aktif). |
| Chart | shadcn Charts (Recharts) | |
| i18n | `next-intl`, locale `id` (default) & `en` | Kunci terjemahan per fitur; istilah metrik tidak diterjemahkan. |
| State | Zustand (workspace aktif, paket, locale) + URL state untuk filter | Ringan; cukup untuk fase visual. |
| Data | Fixtures TypeScript di `src/data/` + interface repository + adapter `DataSourceAdapter` (POS/CRM/ERP) & `BspAdapter` (WhatsApp) | Ganti implementasi mock ke API nyata tanpa menyentuh komponen. |
| Tabel | TanStack Table (via shadcn Data Table) | Untuk daftar customer/campaign. |
| Tema | `next-themes` (light/dark) | |

> Ini usulan; bisa direvisi sebelum scaffold.

### Catatan Fase 0 (terpasang)

Next.js 16.3 (Turbopack) · React 19 · Tailwind 4 · shadcn `radix-nova` (neutral, ikon Tabler) · next-intl 4 · next-themes · Zustand · Recharts. Di Next 16 `middleware.ts` bernama **`src/proxy.ts`**. Plugin `createNextIntlPlugin` tidak dipakai (memuat `@swc/core`, yang gagal divalidasi di mesin dev ini); diganti alias `next-intl/config` manual di `next.config.ts`.

### 3.1 Skala Tipografi (override default shadcn)

Default shadcn memakai `text-sm` (14px) di hampir semua komponen. Kita naikkan lewat satu override di `@theme` pada `globals.css` (Tailwind v4), sehingga semua komponen shadcn ikut berubah tanpa mengedit `components/ui` dan tidak tertimpa saat `shadcn add`.

| Token | Default | Kita | Dipakai untuk |
|---|---|---|---|
| `--text-sm` | 14px | **16px (1rem)** | Isi: body, input, select, button, item menu, sel tabel, item sidebar. |
| `--text-xs` | 12px | **14px (0.875rem)** | Sekunder: header tabel, label field, caption, badge, deskripsi KPI. Teks chart minimal 13px. |
| Judul halaman | – | ~28–30px | Tetap lebih besar dari body. |
| Angka KPI | – | ~32px | |

- Tinggi kontrol dan padding dinaikkan sedikit (mis. `h-9` → `h-10`) di komponen dasar Button, Input, Select agar tidak sesak dan target sentuh tablet lebih besar.
- Root `html` tetap 16px; skala `rem` tidak diubah.

## 4. Model Akses: Workspace, Role, dan Paket

### 4.1 Konsep
- **User** → punya banyak **Membership**.
- **Membership** = (user, business workspace, role).
- **Business workspace** = satu akun bisnis, dengan **paket sendiri** (Starter/Pro/Enterprise), kuota, dan datanya sendiri.
- Paket melekat pada **bisnis**, bukan pada user. Jadi satu user bisa punya satu bisnis Starter dan satu bisnis Pro.

```
User ──< Membership >── Business (plan, quota, data)
              └─ role
```

### 4.2 Role (usulan)
| Role | Kemampuan |
|---|---|
| **Owner** | Semua akses + billing/paket + hapus bisnis + kelola member. |
| **Admin** | Kelola member (kecuali Owner), **integrasi & kredensial**, pengaturan bisnis. |
| **Marketer** | Buat/edit/jalankan campaign & journey; lihat segmen dan laporan. |
| **Analyst** | Lihat dashboard, segmen, laporan, dan export. Tidak bisa menjalankan campaign. |
| **Viewer** | Baca saja. |

Integrasi (koneksi/putus/edit kredensial) hanya untuk **Owner & Admin**; role lain hanya melihat status.

Aturan akses = **role × paket**. Contoh: Marketer di bisnis Starter tetap tidak melihat ROI dashboard karena paketnya belum membuka fitur itu.

### 4.3 Plan gating (asumsi dari deck — perlu dikonfirmasi)
| Fitur | Starter | Pro | Enterprise |
|---|---|---|---|
| Overview & KPI dasar | ✅ | ✅ | ✅ |
| Segmentasi 9 cluster | ✅ | ✅ | ✅ |
| Integrasi BSP WhatsApp & POS/CRM/ERP (multi sumber data) | ✅ | ✅ | ✅ |
| Campaign performance report | ✅ | ✅ | ✅ |
| **AI Engine** (generate konten campaign dengan AI, persona) | 🔒 | ✅ | ✅ |
| Journey otonom | 🔒 | ✅ | ✅ |
| ROI dashboard & dual-layer report | 🔒 | ✅ | ✅ |
| Strategic consulting session | add-on | 1x/bulan | dedicated |
| Custom BI / dedicated API | 🔒 | 🔒 | ✅ |
| Batas kontak CDP | 10.000 | 100.000 | custom |
| Kuota pesan AI | 10.000/bln | 100.000/bln | uncapped |

Catatan: di Starter, "Non-Integration" pada deck diartikan **tidak ada integrasi ke AI Engine**, bukan tanpa integrasi data/BSP. Campaign di Starter tetap bisa dibuat, tetapi pesan ditulis manual (tombol "Generate dengan AI" terkunci).

Implementasi: satu komponen `<LockedSection requires="pro">` yang menampilkan konten blur/preview + CTA upgrade, dan satu helper `can(role, plan, feature)`.

## 5. Sitemap & Halaman

```
/[locale]
├─ overview                 ← fokus fase 1
├─ segments                 (daftar 9 cluster + detail per cluster)
│   └─ [segmentId]
├─ campaigns
│   ├─ (list)
│   ├─ new                  (AI campaign creation)
│   └─ [campaignId]
├─ journeys                 (Autonomous Journey; 🔒 Pro+) — hanya entry point/placeholder "Segera hadir"; builder belum dibuat
├─ customers                (daftar + profil customer, RFM score)
├─ reports                  (campaign performance; ROI 🔒 Pro+)
└─ settings
    ├─ business             (profil bisnis)
    ├─ integrations         (katalog BSP & POS/CRM/ERP, status, wizard setup, bantuan)
    ├─ members & roles
    ├─ plan & usage         (kuota CDP & pesan AI)
    └─ preferences          (bahasa ID/EN, tema)
```

Shell global: **sidebar** (navigasi), **topbar** dengan **workspace switcher** (pilih bisnis), indikator paket, dan menu user.

Semua halaman selalu menampilkan data **satu bisnis aktif** yang dipilih di workspace switcher. Tidak ada tampilan gabungan lintas bisnis.

### 5.1 Halaman Overview (prioritas pertama)
Menjawab tiga pertanyaan pemilik bisnis: *berapa uang yang diselamatkan, berapa yang terancam hilang, apa yang harus dilakukan sekarang.*

1. **KPI row:** Retention Sales, CLV, Repeat Order Rate, Retention Rate, Churn Rate, Winback Rate (dengan tren vs periode lalu).
2. **Uang di risiko:** Potensi Churn, Churn Sales, Potensi Sales (kartu nominal Rupiah).
3. **Distribusi segmen:** visual 9 cluster (jumlah customer + nilai Rupiah per cluster).
4. **Tren Retention Sales:** chart waktu (repeat order vs cross-sell vs winback).
5. **Rekomendasi AI / Next best action:** mis. "128 customer At Risk — jalankan campaign winback".
6. **Campaign aktif & performa singkat.**
7. **Kuota:** pemakaian kontak CDP & pesan AI terhadap batas paket.
8. **ROI ringkas** (🔒 Pro+).

### 5.2 Segmentasi
- Grid/matriks 9 cluster dengan definisi, strategi, ukuran, dan nilai Rupiah.
- Detail cluster: daftar customer, tren perpindahan segmen, saran strategi, tombol "Buat campaign untuk segmen ini".

### 5.3 AI Campaign Creation
Alur wizard:
1. Pilih tujuan (Repeat Order / Cross-sell / Winback / CSAT) dan **segmen target**.
2. Pilih/atur **persona** (gaya bahasa, mis. formal-Professional vs kasual-Young) dan channel (WhatsApp/Email).
3. **Generate pesan AI** + pratinjau tampilan chat, dengan variasi per persona. (Starter: 🔒 AI terkunci, pesan ditulis manual dengan pratinjau chat yang sama.)
4. Atur trigger & jadwal (mis. tanggal gajian, H+14, siklus produk habis). Cek **template WhatsApp** (status approval) pada BSP terpilih.
5. **Estimasi biaya per campaign** (jumlah pesan × tarif BSP terpilih) dan potensi hasil, lalu review dan jalankan.

Prasyarat: minimal satu BSP terhubung. Jika belum, wizard menampilkan CTA ke Settings → Integrations.

### 5.4 Integrations

**Katalog** (dua kategori, dari materi "Integration and Tools Compatibility"; logo memakai monogram dulu):
- **BSP WhatsApp:** Qiscus, Mekari Qontak, Halo AI, Barantum, Pancake, Cekat.AI, mimin, ivosights, dst.
- **POS/CRM/ERP:** Microsoft Dynamics CRM, Salesforce, ESB, Moka, HubSpot, Oracle Cloud CX, Odoo, Majoo, SAP CX, Zoho CRM, Pipedrive, dst.

**Kemampuan:**
- Satu bisnis dapat menghubungkan **beberapa sumber data** (mis. POS toko + CRM + e-commerce) dan beberapa BSP (dikonfirmasi: satu bisnis boleh punya lebih dari satu BSP).
- Status per koneksi: `Belum terhubung` · `Menghubungkan` · `Terhubung` · `Sinkron berjalan` · `Error`; plus *terakhir sinkron* dan ringkasan (jumlah record).
- **Field mapping** dasar: kolom transaksi/customer → Recency, Frequency, Monetary.
- **Dua jalur pemasangan:**
  1. **Self-serve:** form koneksi (API key/credential) per vendor.
  2. **Dibantu tim Retensi:** tombol *Integration Setup* membuka **wizard** (pilih sistem → informasi teknis/PIC → jadwal → kirim permintaan), lalu status "Menunggu tim Retensi".
- Tombol **Bantuan** di setiap kartu/halaman integrasi (hubungi tim / dokumentasi).
- Hanya Owner & Admin yang dapat mengubah; role lain read-only.

**Dampak ke halaman lain:**
- **Overview:** empty state onboarding berisi checklist (hubungkan sumber data → hubungkan BSP → sinkron pertama); badge *"Data diperbarui X menit lalu"*; peringatan bila sinkron error.
- **Campaign:** memilih BSP pengirim, estimasi biaya mengikuti BSP, dan laporan memakai status pesan dari BSP (sent → delivered → read → replied). Status "read tanpa pembelian" adalah sinyal perpindahan segmen (contoh Kak Amel di deck).
- **Customers/Segments:** menampilkan asal sumber data per customer.

## 6. Design & UX Prinsip

- **Bahasa sederhana** untuk non-teknis; angka selalu dikaitkan dengan Rupiah dan tindakan.
- **Neutral theme** + semua warna lewat token; siap di-rebrand.
- **Ikon Tabler:** outline sebagai default, filled untuk state aktif/penekanan. Konsisten di sidebar, tab, dan status.
- **Locked state** jelas namun tidak mengganggu: preview blur, badge paket, CTA upgrade.
- **Responsif** desktop-first, tetap usable di tablet; mobile menyusul.
- **Aksesibilitas:** kontras WCAG AA, navigasi keyboard (bawaan shadcn/Radix), jangan hanya mengandalkan warna untuk status.
- **Empty/loading/error states** dirancang sejak awal.

## 7. i18n

- Locale: `id` (default), `en`. Pengaturan ada di **Settings → Preferences** (dan toggle cepat di menu user).
- Istilah metrik **tidak diterjemahkan** di kedua bahasa: CLV, RFM, Churn Rate, Retention Rate, Winback Rate, Repeat Order Rate, AOV, CSAT.
- Nama 9 segmen tetap Inggris (Champions, At Risk, dst.); deskripsi/strategi diterjemahkan.
- Format angka & mata uang mengikuti locale (`Rp 1.500.000` vs `IDR 1,500,000`); default mata uang IDR.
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
├─ messages/{id,en}.json          terjemahan
└─ store/                         workspace, plan, locale
```

## 9. Tahapan Build

| Fase | Isi | Hasil |
|---|---|---|
| **0. Fondasi** | Scaffold Next.js, shadcn (neutral, Tabler), i18n, tema, struktur folder | Proyek jalan, halaman kosong ber-shell. |
| **1. Shell & Access** | Sidebar, topbar, workspace switcher, dummy multi-bisnis, role & plan switcher (demo), `LockedSection` | Navigasi lengkap + gating bisa didemokan. |
| **1.5 Integrations** | Katalog, kartu status, form koneksi (mock), wizard Integration Setup, tombol bantuan, empty state onboarding | Alur "hubungkan data" bisa didemokan. |
| **2. Overview** | Semua widget pada 5.1 dengan data dummy | Halaman utama selesai. |
| **3. Segmentasi** | Daftar 9 cluster + detail + customer table | |
| **4. AI Campaign** | Wizard pembuatan, pratinjau chat, daftar campaign | |
| **5. Reports & Settings** | Campaign performance, ROI (locked), members & roles, plan & usage, preferences | |
| **6. Polish** | Responsif, a11y, empty/error states, dark mode | Siap review visual. |
| **Later** | Sambung data nyata (API/BSP), auth sungguhan, **Journeys builder** (fase visual hanya menyiapkan entry point di sidebar + halaman placeholder) | Di luar scope sekarang. |

## 10. Risiko & Asumsi

- **Pembagian fitur per paket** di 4.3 hanyalah tebakan dari tabel harga; perlu konfirmasi.
- **Role & izin** di 4.2 adalah usulan; belum ada di deck.
- Angka dummy harus realistis dan konsisten (mis. mengikuti contoh kalkulator deck: 10.000 kontak, AOV Rp500.000) agar demo meyakinkan.
- Definisi rumus CLV, RFM scoring, dan batas perpindahan segmen tidak dirinci di deck; untuk dummy kita tentukan sendiri, untuk data nyata perlu spesifikasi dari tim Retensi.

## 11. Keputusan Terbaru

- Daftar role (Owner/Admin/Marketer/Analyst/Viewer), pembagian fitur per paket (4.3), dan role berbeda per bisnis: **disetujui sebagai asumsi kerja**; bisa direvisi kalau ada spesifikasi resmi.
- **Journeys:** belum dibangun; hanya entry point (item sidebar + halaman placeholder, terkunci Pro+).
- **Multi-bisnis:** hanya ringkasan bisnis aktif yang dipilih; tidak ada tampilan gabungan lintas bisnis.

- **Integrasi:** semua paket bisa terhubung ke BSP dan POS/CRM/ERP; yang terkunci di Starter hanya AI Engine (generate konten AI) dan journey otonom. Multi sumber data didukung. Pemasangan self-serve atau via wizard tim Retensi, dengan tombol bantuan. Biaya cukup estimasi per campaign. Logo memakai monogram dulu.

## 12. Pertanyaan Terbuka

Tidak ada yang blocking untuk memulai Fase 0.
