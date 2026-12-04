/**
 * Akaal goes to Jakarta Coffee Week 2026 — campaign page copy + promo config.
 * Change numbers and dates here only; components read from this file.
 * PROMO_DEADLINE must match the timestamp inside supabase/jacoweek.sql.
 */

export const JW_PROMO = {
  baseDiscount: 20,
  bonusDiscount: 10,
  bonusSlots: 10,
  /** Promo form window closes at this instant (20 Des 2026 23:59 WIB). */
  deadline: "2026-12-21T00:00:00+07:00",
  deadlineLabel: "20 Desember 2026",
  /** Down payment must land by this date for the discount to apply. */
  paymentDeadlineLabel: "31 Desember 2026",
  /** Event day Akaal is on the floor (WIB date). */
  eventDay: "2026-12-04",
  brandCheckDays: 3,
} as const;

export const JW_WHATSAPP = {
  number: "6285178278435",
  display: "0851-7827-8435",
} as const;

/** Jakarta Coffee Week logo (black artwork on transparent). */
export const JW_EVENT_LOGO: string | null = "/images/jacoweek/logo-jakarta-coffee-week.webp";

export const JW_HERO = {
  label: "[ Jakarta Coffee Week 2026 · ICE BSD · 4–6 Des ]",
  titleLine1: [
    { text: "Dari" },
    { text: "Jakarta", emphasize: true },
    { text: "Coffee", emphasize: true },
    { text: "Week", emphasize: true },
  ],
  titleLine2: [
    { text: "ke" },
    { text: "Brand" },
    { text: "yang" },
    { text: "Diingat.", emphasize: true },
  ],
  subtitle:
    "Tim Akaal hadir di Jakarta Coffee Week 2026 untuk bertemu roastery, kafe, dan brand F&B. Klaim Brand Check gratis, plus harga khusus event dengan diskon hingga 30%.",
  primaryCta: "Klaim Brand Check Gratis",
  secondaryCta: "Lihat Benefit",
  statusEventDay:
    "Tim Akaal ada di hall hari ini sampai acara selesai.",
  statusAfter: `Terima kasih sudah mampir ke Jakarta Coffee Week. Promo berlaku sampai ${JW_PROMO.deadlineLabel}.`,
  statusClosed:
    "Promo Jakarta Coffee Week sudah berakhir. Brand Check gratis tetap bisa diklaim.",
} as const;

export const JW_WHY = {
  label: "[ siapa akaal ]",
  statementLead:
    "Akaal adalah agensi kreatif-digital dari Jakarta. Kami membantu brand tampil konsisten, dari logo dan kemasan sampai konten dan website,",
  statementEmphasis: "dengan satu tim yang sama.",
  body:
    "Nama Akaal berasal dari kata akal. Setiap proyek kami mulai dari pertanyaan bisnis, bukan dari selera desain. Tim kami berkarya di industri kreatif sejak 2016, dan sekarang bekerja dalam tiga divisi: Creative, Studio, dan Labs.",
  reasons: [
    {
      title: "Satu tim, tiga keahlian",
      body: "Branding, foto-video, dan website dikerjakan satu tim. Anda tidak perlu mengoper brief ke tiga vendor.",
    },
    {
      title: "Mulai dari masalah bisnis",
      body: "Kami cari dulu apa yang membuat pembeli ragu, lalu desain mengikuti jawabannya.",
    },
    {
      title: "Terbukti di B2B dan event",
      body: "Dipercaya brand industri, agribisnis, dan penyelenggara event berskala nasional.",
    },
    {
      title: "Komitmen yang terukur",
      body: "Tiap layanan punya angka delivery yang kami pegang. Yang kami janjikan adalah kualitas dan ketepatan waktu, bukan angka penjualan.",
    },
  ],
  clientsLabel: "Dipercaya oleh",
  clients: [
    { name: "Royal Agro Indonesia", logo: "/images/jacoweek/clients/royal-agro.webp", width: 173 },
    { name: "Federal Oil", logo: "/images/jacoweek/clients/federal-oil.webp", width: 112, large: true },
    { name: "Unifiber", logo: "/images/jacoweek/clients/unifiber.webp", width: 195 },
    { name: "D-8 Halal Expo Indonesia", logo: "/images/jacoweek/clients/d8-halal-expo.webp", width: 338 },
    { name: "Pemprov DKI Jakarta", logo: "/images/jacoweek/clients/pemprov-dki.webp", width: 309 },
  ],
} as const;

export const JW_BENEFITS = {
  label: "[ benefit jakarta coffee week ]",
  headline: `Harga Jakarta Coffee Week, hanya sampai ${JW_PROMO.deadlineLabel}.`,
  intro:
    "Semua pendaftar mendapat Brand Check gratis dan diskon Jakarta Coffee Week. Sepuluh pendaftar pertama mendapat potongan tambahan.",
  items: [
    {
      tag: "Semua pendaftar",
      title: "Brand Check gratis",
      body: `Audit satu halaman atas identitas visual, Instagram, foto produk, website, dan booth Anda. Isinya 3 perbaikan cepat dan 1 rekomendasi besar, dikirim lewat WhatsApp maksimal ${JW_PROMO.brandCheckDays} hari kerja.`,
    },
    {
      tag: "Semua pendaftar",
      title: `Diskon Jakarta Coffee Week ${JW_PROMO.baseDiscount}%`,
      body: "Berlaku untuk semua layanan Creative, Studio, dan Labs, termasuk paket konten Akaal 30 Hari.",
    },
    {
      tag: `${JW_PROMO.bonusSlots} pendaftar pertama`,
      title: `Bonus ${JW_PROMO.bonusDiscount}% lagi`,
      body: `Ditambahkan ke diskon ${JW_PROMO.baseDiscount}%, jadi total ${JW_PROMO.baseDiscount + JW_PROMO.bonusDiscount}%. Nomor slot Anda muncul di layar setelah form terkirim.`,
    },
    {
      tag: "Yang deal sebelum batas promo",
      title: "Prioritas jadwal Januari",
      body: "Proyek Anda masuk antrean produksi pertama di Januari 2027.",
    },
  ],
  calc: [
    { value: `${JW_PROMO.baseDiscount}%`, label: "Harga Jakarta Coffee Week" },
    { value: `${JW_PROMO.bonusDiscount}%`, label: `Bonus ${JW_PROMO.bonusSlots} slot pertama` },
    { value: `${JW_PROMO.baseDiscount + JW_PROMO.bonusDiscount}%`, label: "Total diskon" },
  ],
  termsTitle: "Syarat dan ketentuan",
  terms: [
    `Diskon berlaku untuk pendaftar sampai ${JW_PROMO.deadlineLabel}, untuk proyek dengan uang muka dibayar paling lambat ${JW_PROMO.paymentDeadlineLabel}.`,
    "Satu brand dan satu nomor WhatsApp hanya bisa memakai satu slot.",
    "Diskon tidak bisa digabung dengan promo lain.",
    "Diskon dihitung dari harga di proposal resmi Akaal.",
    "Brand Check gratis dan tidak mewajibkan pembelian.",
  ],
} as const;

export const JW_SERVICES = {
  label: "[ layanan ]",
  headline: "Satu tim untuk brand, konten, dan web Anda.",
  items: [
    {
      id: "creative",
      name: "Akaal Creative",
      logo: "/images/logo-creative.svg",
      href: "/services/creative",
      body: "Identitas visual, kemasan, menu board, social media management, dan copywriting.",
      metrics: [
        { value: "12", label: "konten per bulan di paket Akaal 30 Hari" },
        { value: "100%", label: "konten disetujui Anda sebelum tayang" },
        { value: "1×", label: "laporan reach dan engagement tiap bulan" },
      ],
    },
    {
      id: "studio",
      name: "Akaal Studio",
      logo: "/images/logo-lens.svg",
      href: "/services/studio",
      body: "Foto produk, video Reels, video resep, serta dokumentasi event dan booth.",
      metrics: [
        { value: "3 hari", label: "kerja, foto hasil edit dikirim setelah sesi" },
        { value: "3 rasio", label: "tiap video: 9:16, 4:5, dan 1:1" },
        { value: "24 jam", label: "foto booth saat event sampai ke Anda" },
      ],
    },
    {
      id: "labs",
      name: "Akaal Labs",
      logo: "/images/logo-labs.svg",
      href: "/services/akaalabs",
      body: "Landing page, website katalog, toko online sederhana, dan form lead ke WhatsApp.",
      metrics: [
        { value: "14 hari", label: "kerja sampai landing page live" },
        { value: "90+", label: "skor performa Lighthouse di mobile" },
        { value: "100%", label: "lead dari form tercatat ke WhatsApp dan spreadsheet" },
      ],
    },
  ],
  linkLabel: "Lihat layanan",
} as const;

export const JW_FORM = {
  label: "[ brand check ]",
  headline: "Brand Anda kami cek.",
  headlineEmphasis: "Gratis.",
  subtitle: `Isi form satu menit. Dalam ${JW_PROMO.brandCheckDays} hari kerja, Anda menerima Brand Check lewat WhatsApp: 3 perbaikan cepat dan 1 rekomendasi besar untuk brand Anda.`,
  checklist: [
    "Identitas visual dan konsistensinya",
    "Instagram: konten, frekuensi, interaksi",
    "Foto produk dan kesiapan jualnya",
    "Website atau katalog",
    "Booth Jakarta Coffee Week Anda (untuk exhibitor)",
  ],
  submit: "Klaim Brand Check Saya",
  submitting: "Mengirim…",
  consent:
    "Saya setuju dihubungi tim Akaal lewat WhatsApp terkait Brand Check dan promo ini.",
  jobRoles: [
    { value: "owner", label: "Owner / Founder" },
    { value: "marketing", label: "Marketing" },
    { value: "other", label: "Lainnya" },
  ],
  categories: [
    "Roastery / Kafe",
    "Distributor mesin & alat",
    "Supplier HoReCa",
    "Green coffee / eksportir",
    "Matcha / teh / cokelat",
    "F&B lainnya",
  ],
  services: [
    { value: "creative", label: "Creative" },
    { value: "studio", label: "Studio" },
    { value: "labs", label: "Labs" },
    { value: "unsure", label: "Belum tahu" },
  ],
} as const;

export const JW_CLOSING = {
  headline: "Lebih suka ngobrol langsung?",
  body: "Tanya apa saja soal Brand Check, harga Jakarta Coffee Week, atau proyek Anda.",
} as const;

export function waLink(text: string) {
  return `https://wa.me/${JW_WHATSAPP.number}?text=${encodeURIComponent(text)}`;
}

export type PromoPhase = "event-day" | "after" | "closed";

export function getPromoPhase(now: Date = new Date()): PromoPhase {
  if (now.getTime() >= Date.parse(JW_PROMO.deadline)) return "closed";
  const wibDate = new Date(now.getTime() + 7 * 3600_000).toISOString().slice(0, 10);
  if (wibDate <= JW_PROMO.eventDay) return "event-day";
  return "after";
}
