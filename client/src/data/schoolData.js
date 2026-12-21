// =========================================================
// 1. IDENTITAS STATIS SEKOLAH (Maps & Alamat)
// =========================================================
export const SCHOOL_INFO = {
  name: "MTs. ASSYA'DIYAH",
  tagline: "Membentuk Generasi Qur'ani, Cerdas & Berprestasi",
  address:
    "Jl. Raya Sidogiri, Sungi Kulon (area Gembyang), Kec. Pohjentrek, Kab. Pasuruan, Jawa Timur 67171",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=MTs+ASSYA'DIYAH+SUNGIKULON,+Gembyang,+Sungi+Kulon,+Kec.+Pohjentrek,+Pasuruan&t=&z=16&ie=UTF8&iwloc=&output=embed",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=MTs+ASSYA%27DIYAH+SUNGIKULON+Gembyang+Sungi+Kulon+Pohjentrek+Pasuruan+67171",
};

// =========================================================
// 2. NAVBAR
// =========================================================
export const NAVBAR_CONFIG = {
  logoPath: "/logo.png",
  toggleMenuAriaLabel: "Toggle Menu",
  scrollOffset: -72,
  scrollDuration: 1.0,
  links: [
    { label: "Profil", href: "#profil" },
    { label: "Kegiatan", href: "#program" },
    { label: "Prestasi", href: "#prestasi" },
    { label: "SPMB", href: "#spmb" },
    { label: "Kontak", href: "#kontak" },
  ],
};

// =========================================================
// 3. HERO
// =========================================================
export const HERO_CONFIG = {
  titlePrefix: "Cetak Generasi",
  titleHighlight: "Cerdas & Berakhlak",
  titleSuffix: "",
  subtitle:
    "Mari tumbuh bersama di lingkungan yang aktif, menyenangkan, dan Islami. Siapkan masa depan terbaik putra-putri Anda di MTs. Assya'diyah.",
  primaryCta: {
    label: "Info & Brosur SPMB",
    href: "#spmb",
  },
  secondaryCta: {
    label: "Konsultasi Admin",
    waMessageTemplate:
      "Assalamu'alaikum Admin SPMB {schoolName}, saya ingin bertanya informasi pendaftaran TA 2027/2028.",
  },
};

// =========================================================
// 4. PROFIL (Label Statis)
// =========================================================
export const PROFILE_CONFIG = {
  title: "Profil & Kredibilitas Madrasah",
  subtitle:
    "Komitmen kami dalam menghadirkan pendidikan Islam yang amanah, modern, dan berakhlak mulia.",
  visionMissionTitle: "Visi & Misi Madrasah",
  identityTitle: "Identitas & Legalitas Resmi",
  labels: {
    schoolName: "Nama Satuan Pendidikan",
    npsn: "NPSN",
    status: "Status Madrasah",
    foundation: "Yayasan Penyelenggara",
    copy: "Salin",
    copied: "Tersalin",
    copyTitle: "Salin NPSN",
  },
};

// =========================================================
// 5. KEGIATAN SEKOLAH (Config UI)
// =========================================================
export const ACTIVITIES_CONFIG = {
  title: "Dokumentasi Kegiatan Madrasah",
  subtitle:
    "Geser atau klik kartu di samping untuk melihat keseharian belajar aktif, pembiasaan ibadah, dan acara unggulan siswa.",
  autoplayMs: 3500,
  ariaLabels: {
    prev: "Kegiatan Sebelumnya",
    next: "Kegiatan Berikutnya",
    slidePrefix: "Kegiatan",
  },
};

// =========================================================
// 6. PRESTASI (Config UI)
// =========================================================
export const ACHIEVEMENTS_CONFIG = {
  title: "Siswa & Madrasah Berprestasi",
  subtitle:
    "Apresiasi pencapaian terbaik putra-putri kami. Klik kartu di tengah untuk melihat detail kejuaraan.",
  autoplayMs: 3500,
  modalLabels: {
    winner: "Peraih",
    year: "Tahun Capaian",
    closeButton: "Tutup Detail",
  },
};

// =========================================================
// 7. SPMB (Label Statis)
// =========================================================
export const SPMB_CONFIG = {
  title: "Sistem Penerimaan Murid Baru (SPMB)",
  subtitle:
    "Pendaftaran MTs. Assya'diyah Sungi Kulon dilakukan secara online terpusat melalui website resmi Yayasan Banu Thoyyib / Pondok Pesantren Kramat.",
  registrationLabel: "Daftar Online Sekarang",
  brochureTitle: "Brosur SPMB MTs. Assya'diyah",
  downloadLabel: "Unduh Brosur",
  previewHint: "Ketuk brosur untuk memperbesar",
};

// =========================================================
// 8. FAQ (Config UI)
// =========================================================
export const FAQ_CONFIG = {
  title: "Pertanyaan yang Sering Diajukan",
  subtitle:
    "Temukan jawaban cepat seputar pendaftaran, jam belajar, dan ketentuan administrasi madrasah.",
  helpCard: {
    title: "Masih ada pertanyaan lain seputar pendaftaran?",
    subtitle:
      "Tim panitia SPMB kami siap membantu menjelaskan secara langsung.",
    buttonLabel: "Tanya Admin Sekarang",
    waMessage:
      "Assalamu'alaikum Admin SPMB, saya memiliki pertanyaan terkait pendaftaran siswa baru.",
  },
};

// =========================================================
// 9. KONTAK, LOKASI & MEDIA SOSIAL (Label Statis)
// =========================================================
export const CONTACT_CONFIG = {
  eyebrow: "KUNJUNGI & IKUTI KAMI",
  title: "Kontak, Lokasi & Media Sosial",
  subtitle:
    "Silakan berkunjung langsung untuk survei lingkungan madrasah atau hubungi kami melalui kanal resmi.",
  secretariatTitle: "Sekretariat & Layanan Informasi",
  socialTitle: "Kanal Media Sosial",
  mapsNote:
    "Berlokasi di Jl. Raya Sidogiri, Sungi Kulon (area Gembyang), Kec. Pohjentrek, Pasuruan.",
  labels: {
    address: "Alamat Lengkap",
    hours: "Jam Operasional",
    phoneEmail: "Telepon & Email Resmi",
    waAdmin: "WA Admin",
    chatWa: "Chat WA",
    copyNumber: "Salin Nomor",
    copied: "Tersalin!",
    openMaps: "Buka di Google Maps",
  },
};

export const SOCIAL_CHANNELS = [
  {
    key: "instagram",
    name: "Instagram",
    handle: "@mts_assyadiyah_sungi_kulon",
    iconName: "instagram",
  },
  {
    key: "facebook",
    name: "Facebook",
    handle: "assyadiyah.sungi",
    iconName: "facebook",
  },
  {
    key: "tiktok",
    name: "TikTok",
    handle: "@mtsassyadiyah3",
    iconName: "tiktok",
  },
];

// =========================================================
// 10. FOOTER
// =========================================================
export const FOOTER_CONFIG = {
  logoPath: "/logo.png",
  descriptionSuffix:
    "Lingkungan belajar yang aktif, menyenangkan, dan Islami untuk mencetak generasi cerdas dan berakhlak.",
  secretariatTitle: "Sekretariat Madrasah",
  waSuffix: "(Admin SPMB)",
  copyrightYear: "2026",
  copyrightSuffix: "Hak Cipta Dilindungi Undang-Undang.",
  backToTopLabel: "Kembali ke Atas",
};

// =========================================================
// 11. FLOATING WHATSAPP
// =========================================================
export const FLOATING_WA_CONFIG = {
  label: "Chat Admin SPMB",
  ariaLabel: "Chat WhatsApp Admin SPMB",
  message:
    "Assalamu'alaikum Admin SPMB MTs. Assya'diyah, saya ingin bertanya seputar pendaftaran siswa baru.",
};
