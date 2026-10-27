// Konten halaman RFM Journey per segmen (dummy). Angka customer, Average trx, dan Sales
// contribution diambil dari `overview-v2.ts` supaya konsisten dengan Overview.

import type { SegmentIdV2 } from "@/data/overview-v2";

export type JourneyGoal = "upselling" | "crossSell" | "repeatOrder" | "csat" | "winback";

export interface JourneyTactic {
  title: string;
  detail: string;
}

/** Persona hasil AI: dihitung dari perilaku (bukan data profil), dengan pesan yang disesuaikan. */
export interface JourneyPersona {
  id: string;
  name: string;
  /** Porsi customer segmen ini yang masuk persona (%). Semua persona per segmen berjumlah 100. */
  share: number;
  tone: string;
  /** Pesan WhatsApp untuk persona ini. Variabel: {name}, {product}. */
  message: string;
}

export interface SegmentJourney {
  definition: string;
  goal: JourneyGoal;
  tactics: JourneyTactic[];
  personas: [JourneyPersona, JourneyPersona];
}

export const SEGMENT_JOURNEYS: Record<SegmentIdV2, SegmentJourney> = {
  champion: {
    definition:
      "Buys most often and spends the most. Keep them engaged with premium upgrades and recognition, never with discounts.",
    goal: "upselling",
    tactics: [
      { title: "Offer a premium upgrade", detail: "Suggest the next tier up from their last purchase (e.g. Blue-Ray to Photochromic lenses)." },
      { title: "Recognize, don't discount", detail: "VIP early access and a personal thank-you protect margin and loyalty." },
      { title: "Ask for referrals", detail: "Champions are the most likely to bring friends; invite them after a happy purchase." },
    ],
    personas: [
      {
        id: "connoisseur",
        name: "The Quality Connoisseur",
        share: 58,
        tone: "Refined tone · weekday evenings",
        message:
          "Halo Kak {name}, sebagai pelanggan terbaik kami, Kakak kami undang mencoba {product} lebih dulu. Kualitas lensanya satu tingkat di atas yang Kakak pakai sekarang. Balas pesan ini untuk jadwal fitting pribadi.",
      },
      {
        id: "advocate",
        name: "The Loyal Advocate",
        share: 42,
        tone: "Warm tone · weekend mornings",
        message:
          "Kak {name}, terima kasih sudah selalu memilih Optik Nusantara! Ada {product} terbaru yang menurut kami pas banget buat Kakak. Ajak teman juga ya, kami siapkan hadiah kecil untuk kalian berdua.",
      },
    ],
  },
  loyal: {
    definition:
      "Buys regularly and spends steadily. Keep them close with complementary products and early access, without heavy discounts.",
    goal: "crossSell",
    tactics: [
      { title: "Offer complementary products", detail: "Recommend items that pair with their last purchase (e.g. lens cleaner after softlens)." },
      { title: "Early access, not discounts", detail: "Give first access to new collections to protect margin." },
      { title: "Send on payday", detail: "Schedule around the 25th, when this segment converts best." },
    ],
    personas: [
      {
        id: "professional",
        name: "The Practical Professional",
        share: 62,
        tone: "Formal tone · weekday mornings",
        message:
          "Halo Kak {name}, terima kasih sudah jadi pelanggan setia Optik Nusantara. Lensa dari pembelian terakhir Kakak paling awet dirawat dengan {product}. Khusus pelanggan setia, Kakak bisa dapatkan lebih dulu sebelum stok umum dibuka minggu ini.",
      },
      {
        id: "trendSeeker",
        name: "The Trend Seeker",
        share: 38,
        tone: "Casual tone · evenings & weekends",
        message:
          "Kak {name}! Koleksi baru udah datang nih ✨ Biar kacamata Kakak makin kece, cobain {product} yang lagi hits. Pelanggan setia bisa lihat duluan sebelum dibuka buat umum minggu ini!",
      },
    ],
  },
  potentialLoyalist: {
    definition:
      "Recent buyers with good order value. Turn them into regulars by building the habit of a second and third purchase.",
    goal: "repeatOrder",
    tactics: [
      { title: "Invite to membership", detail: "Show the perks of joining the loyalty program right after the second purchase." },
      { title: "Remind before the product runs out", detail: "Time the reminder to the product cycle (e.g. 25 days after daily softlens)." },
      { title: "Keep the message short", detail: "One clear benefit and one call to action convert best for this segment." },
    ],
    personas: [
      {
        id: "planner",
        name: "The Careful Planner",
        share: 55,
        tone: "Informative tone · weekday afternoons",
        message:
          "Halo Kak {name}, stok {product} Kakak kemungkinan habis minggu depan. Pesan sekarang supaya tidak terputus, dan gabung member Optik Nusantara untuk poin di setiap pembelian.",
      },
      {
        id: "spontaneous",
        name: "The Spontaneous Buyer",
        share: 45,
        tone: "Friendly tone · evenings",
        message:
          "Kak {name}, {product} favorit Kakak lagi ready lengkap nih! Order sekarang sekalian daftar member gratis, poinnya bisa langsung dipakai di belanja berikutnya 😊",
      },
    ],
  },
  newCustomer: {
    definition:
      "Just made their first purchase. Make a good first impression and learn what they think with a short satisfaction survey.",
    goal: "csat",
    tactics: [
      { title: "Send a satisfaction survey", detail: "Ask one or two questions 7 days after the first purchase." },
      { title: "Share a care guide", detail: "Help them get the most from the product they just bought." },
      { title: "Don't sell yet", detail: "Hold product offers until they have used the first purchase." },
    ],
    personas: [
      {
        id: "curious",
        name: "The Curious Newcomer",
        share: 64,
        tone: "Welcoming tone · weekday evenings",
        message:
          "Halo Kak {name}, terima kasih sudah berbelanja di Optik Nusantara! Bagaimana pengalaman Kakak dengan {product}? Balas angka 1–5 ya, masukan Kakak sangat berarti untuk kami.",
      },
      {
        id: "pragmatic",
        name: "The Pragmatic First-timer",
        share: 36,
        tone: "Brief tone · weekday mornings",
        message:
          "Kak {name}, satu pertanyaan singkat: seberapa puas Kakak dengan {product} dari kami? Balas 1–5. Terima kasih!",
      },
    ],
  },
  promising: {
    definition:
      "New and promising but still passive. Nudge a second purchase with a minimum-spend voucher before they cool down.",
    goal: "repeatOrder",
    tactics: [
      { title: "Minimum-spend voucher", detail: "A voucher with a minimum spend lifts order value without giving margin away." },
      { title: "Create urgency", detail: "Give the voucher a 7-day expiry to prompt action." },
      { title: "Recommend a best-seller", detail: "Point them to a popular product to lower the decision effort." },
    ],
    personas: [
      {
        id: "dealHunter",
        name: "The Deal Hunter",
        share: 57,
        tone: "Upbeat tone · lunch hours",
        message:
          "Kak {name}, ada voucher khusus untuk Kakak: potongan untuk pembelian {product} minimal belanja tertentu, berlaku 7 hari. Jangan sampai kelewatan ya!",
      },
      {
        id: "browser",
        name: "The Casual Browser",
        share: 43,
        tone: "Relaxed tone · weekends",
        message:
          "Halo Kak {name}, {product} lagi jadi favorit pelanggan kami minggu ini. Ada voucher kecil buat Kakak juga, siapa tahu cocok 😊",
      },
    ],
  },
  needAttention: {
    definition:
      "High-value regulars who are coming less often. Find out why with a satisfaction survey before they slip away.",
    goal: "csat",
    tactics: [
      { title: "Ask what changed", detail: "A short survey shows whether it is service, price, or timing." },
      { title: "Follow up personally", detail: "Reply to low scores within a day with a fix or an apology." },
      { title: "Offer a service visit", detail: "A free fitting or cleaning brings them back into the store." },
    ],
    personas: [
      {
        id: "busy",
        name: "The Busy Regular",
        share: 60,
        tone: "Respectful tone · weekday evenings",
        message:
          "Halo Kak {name}, sudah lama tidak mampir ke Optik Nusantara. Boleh minta pendapat singkat tentang layanan kami? Balas 1–5, dan kami siapkan servis {product} gratis saat Kakak berkunjung.",
      },
      {
        id: "valueChecker",
        name: "The Value Checker",
        share: 40,
        tone: "Direct tone · weekday mornings",
        message:
          "Kak {name}, kami ingin memastikan {product} dari kami masih sesuai harapan. Satu pertanyaan saja: seberapa puas Kakak (1–5)?",
      },
    ],
  },
  aboutToSleep: {
    definition:
      "Losing interest and buying less. Reconnect emotionally before they go quiet, with a personal note rather than a hard sell.",
    goal: "winback",
    tactics: [
      { title: "Emotional reconnection", detail: "Remind them of their last good experience in a personal, warm message." },
      { title: "Small, relevant incentive", detail: "A modest perk tied to what they bought before." },
      { title: "Make it easy to reply", detail: "Ask a simple question so they can answer in one tap." },
    ],
    personas: [
      {
        id: "sentimental",
        name: "The Sentimental Customer",
        share: 53,
        tone: "Warm tone · weekend evenings",
        message:
          "Kak {name}, kami kangen nih! Semoga {product} yang dulu Kakak beli masih nyaman dipakai. Mampir yuk, ada hadiah kecil yang sudah kami siapkan khusus untuk Kakak.",
      },
      {
        id: "distracted",
        name: "The Distracted Buyer",
        share: 47,
        tone: "Light tone · lunch hours",
        message:
          "Halo Kak {name}, sudah waktunya cek {product} lagi nih. Balas 'YA' kalau mau kami ingatkan jadwal yang pas buat Kakak.",
      },
    ],
  },
  atRisk: {
    definition:
      "Former big spenders who have not bought in a long time. Win them back with an aggressive, time-limited offer.",
    goal: "winback",
    tactics: [
      { title: "Time-limited coupon", detail: "A strong discount that expires in 7 days creates urgency." },
      { title: "Lead with their favorite", detail: "Feature the category they used to buy most." },
      { title: "Two-step follow-up", detail: "Send a reminder 3 days later to those who read but did not buy." },
    ],
    personas: [
      {
        id: "lapsedVip",
        name: "The Lapsed VIP",
        share: 48,
        tone: "Personal tone · weekday evenings",
        message:
          "Kak {name}, sebagai pelanggan istimewa kami, ada kupon khusus untuk {product} yang berlaku sampai minggu depan saja. Kami tunggu kedatangannya ya.",
      },
      {
        id: "priceSensitive",
        name: "The Price-Sensitive Returner",
        share: 52,
        tone: "Clear tone · payday weekend",
        message:
          "Halo Kak {name}! Kupon diskon terbesar tahun ini untuk {product} berlaku 7 hari. Tunjukkan pesan ini di toko atau balas untuk pesan online.",
      },
    ],
  },
  hibernating: {
    definition:
      "Asleep for a long time with low recent value. Reactivate periodically at low cost, and stop after a few tries.",
    goal: "winback",
    tactics: [
      { title: "Periodic reactivation", detail: "One gentle message every few months is enough for this segment." },
      { title: "Lead with what's new", detail: "New collections give a reason to come back without discounting." },
      { title: "Respect opt-outs", detail: "Stop after three unanswered messages to protect your WhatsApp quality rating." },
    ],
    personas: [
      {
        id: "forgotten",
        name: "The Forgotten Customer",
        share: 66,
        tone: "Gentle tone · weekends",
        message:
          "Halo Kak {name}, sudah lama ya! Optik Nusantara punya banyak {product} baru sekarang. Kalau berkenan, mampir lihat-lihat kapan saja.",
      },
      {
        id: "oneTime",
        name: "The One-time Buyer",
        share: 34,
        tone: "Short tone · weekday evenings",
        message: "Kak {name}, ada {product} baru di Optik Nusantara. Balas 'INFO' untuk lihat koleksinya.",
      },
    ],
  },
};

/** Satu kalimat tentang cara persona merespons pesan (di bawah tab profil pada drawer). */
export const PERSONA_DESCRIPTION: Record<string, string> = {
  connoisseur: "Values quality and craftsmanship; responds to refined, expert recommendations.",
  advocate: "Loves the brand and shares it; responds to warm, appreciative messages.",
  professional: "Clear and insightful, focusing on practical product value rather than hard selling.",
  trendSeeker: "Follows trends and new arrivals; responds to casual, fresh, early-access messages.",
  planner: "Researches before buying; responds to informative, well-timed reminders.",
  spontaneous: "Buys on impulse; responds to friendly, timely nudges.",
  curious: "New and exploring; responds to welcoming, easy-to-follow messages.",
  pragmatic: "Wants it quick and simple; responds to brief, to-the-point messages.",
  dealHunter: "Looks for the best value; responds to upbeat offers with clear savings.",
  browser: "Browses without rushing; responds to relaxed, low-pressure suggestions.",
  busy: "Short on time but loyal; responds to respectful, easy-to-act messages.",
  valueChecker: "Weighs price against value; responds to direct, transparent messages.",
  sentimental: "Remembers good experiences; responds to warm, personal messages.",
  distracted: "Easily forgets to reorder; responds to light, friendly reminders.",
  lapsedVip: "Used to spend a lot; responds to personal messages that recognize their history.",
  priceSensitive: "Returns when the price feels right; responds to clear, honest offers.",
  forgotten: "Quiet for a long time; responds to gentle, no-pressure check-ins.",
  oneTime: "Bought once and left; responds to short messages with a clear reason to return.",
};

/** Kartu pratinjau link di atas pesan WhatsApp: gambar, judul, domain, dan tombol ajakan (CTA). */
export interface MessagePreview {
  /** Gambar header; null bila dihapus. */
  image: string | null;
  title: string;
  ctaLabel: string;
  ctaUrl: string;
}

const PREVIEW_IMAGE = "/journey/loyal-optik.jpg";

const PREVIEW_BY_GOAL: Record<JourneyGoal, MessagePreview> = {
  upselling: { image: PREVIEW_IMAGE, title: "Upgrade your lenses today", ctaLabel: "Lihat Lensa Premium", ctaUrl: "https://optiknusantara.co.id/lensa-premium" },
  crossSell: { image: PREVIEW_IMAGE, title: "20% off your next frame!", ctaLabel: "Dapatkan Frame Baru", ctaUrl: "https://optiknusantara.co.id/frame-baru" },
  repeatOrder: { image: PREVIEW_IMAGE, title: "Time to restock your lenses", ctaLabel: "Pesan Sekarang", ctaUrl: "https://optiknusantara.co.id/pesan-ulang" },
  csat: { image: PREVIEW_IMAGE, title: "How was your last purchase?", ctaLabel: "Isi Survei Singkat", ctaUrl: "https://optiknusantara.co.id/survei" },
  winback: { image: PREVIEW_IMAGE, title: "We miss you, Kak!", ctaLabel: "Klaim Penawaran", ctaUrl: "https://optiknusantara.co.id/kembali" },
};

export const getMessagePreview = (goal: JourneyGoal): MessagePreview => ({ ...PREVIEW_BY_GOAL[goal] });
