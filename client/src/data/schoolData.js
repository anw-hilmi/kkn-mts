// =========================================================
// 1. IDENTITAS UTAMA SEKOLAH
// =========================================================
export const SCHOOL_INFO = {
  name: "MTs. ASSYA'DIYAH",
  fullName: "MTs. Assya'diyah Sungi Kulon",
  tagline: "Membentuk Generasi Qur'ani, Cerdas & Berprestasi",
  accreditation: "Terakreditasi B",
  accreditationSk: "SK: ... • Nilai Akhir: ...", // Lengkapi sesuai SK asli
  npsn: "60727529",
  status: "Swasta",
  foundation: "Yayasan Banu Thoyyib",
  whatsapp: "6285790827510",
  whatsappDisplay: "0857-9082-7510",
  email: "mtsassyadiyah2009@gmail.com",
  address:
    "Jl. Raya Sidogiri, Sungi Kulon (area Gembyang), Kec. Pohjentrek, Kab. Pasuruan, Jawa Timur 67171",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=MTs+ASSYA'DIYAH+SUNGIKULON,+Gembyang,+Sungi+Kulon,+Kec.+Pohjentrek,+Pasuruan&t=&z=16&ie=UTF8&iwloc=&output=embed",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=MTs+ASSYA%27DIYAH+SUNGIKULON+Gembyang+Sungi+Kulon+Pohjentrek+Pasuruan+67171",
  history:
    "Isi sejarah lengkap berdirinya MTs. Assya'diyah Sungi Kulon di sini...",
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
    { label: "PPDB", href: "#ppdb" },
    { label: "Kontak", href: "#kontak" },
  ],
};

// =========================================================
// 3. HERO
// =========================================================
export const HERO_CONFIG = {
  titlePrefix: "Generasi",
  titleHighlight: "Berakhlak Qur'ani",
  titleSuffix: ", Cerdas & Siap Masa Depan",
  subtitle:
    "Pendidikan terpadu yang aman dan menyenangkan untuk mengoptimalkan akademik sekaligus karakter Islami putra-putri Anda.",
  primaryCta: {
    label: "Panduan & Biaya PPDB",
    href: "#ppdb",
  },
  secondaryCta: {
    label: "Konsultasi Admin",
    waMessageTemplate:
      "Assalamu'alaikum Admin PPDB {schoolName}, saya ingin mendapatkan informasi pendaftaran tahun ajaran 2027/2028.",
  },
};

// =========================================================
// 4. STATISTIK
// =========================================================
export const STATS_DATA = [
  { id: 1, value: 648, suffix: "", label: "Siswa Aktif", iconName: "students" },
  {
    id: 2,
    value: 52,
    suffix: "",
    label: "Guru",
    iconName: "teachers",
  },
  {
    id: 3,
    value: 24,
    suffix: "",
    label: "Rombongan Belajar",
    iconName: "classes",
  },
];

// =========================================================
// 5. PROFIL, SEJARAH, VISI-MISI & NILAI INTI (ADAB)
// =========================================================
export const PROFILE_CONFIG = {
  title: "Profil & Kredibilitas Madrasah",
  subtitle:
    "Komitmen kami dalam menghadirkan pendidikan Islam yang amanah, modern, dan berakhlak mulia.",
  history: {
    eyebrow: "TENTANG & SEJARAH",
    titlePrefix: "Sejarah",
    fallbackTemplate:
      "{fullName} berdiri di Sungi Kulon sebagai wujud komitmen masyarakat dan tokoh pendidikan Islam dalam menghadirkan lembaga pendidikan tingkat menengah pertama yang unggul dalam ilmu pengetahuan sekaligus kokoh dalam nilai-nilai keislaman dan adab.",
  },
  visionMissionTitle: "Visi, Misi & Nilai Inti (ADAB)",
  visionQuote:
    "Menjadi Lembaga Pendidikan Unggul dalam Membentuk Generasi Berakhlak Mulia, Cinta Al-Qur'an, Cerdas, dan Berwawasan Global.",
  identityTitle: "Identitas & Legalitas Resmi",
  accreditationBadge: "B",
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

export const SCHOOL_MISSIONS = [
  "Menanamkan akidah lurus, pembiasaan ibadah, dan adab Islami dalam keseharian.",
  "Menyelenggarakan pembelajaran aktif berbasis Kurikulum Merdeka dan literasi digital.",
  "Mengembangkan program tahfidz Al-Qur'an bersanad serta kemampuan komunikasi bilingual.",
];

export const ADAB_VALUES = [
  {
    letter: "A",
    title: "Amanah",
    desc: "Jujur & bertanggung jawab.",
  },
  {
    letter: "D",
    title: "Disiplin",
    desc: "Tertib waktu & ibadah.",
  },
  {
    letter: "A",
    title: "Aktif & Kreatif",
    desc: "Berani berpikir kritis.",
  },
  {
    letter: "B",
    title: "Berempati",
    desc: "Santun & peduli sesama.",
  },
];

// =========================================================
// 6. KEGIATAN SEKOLAH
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

export const ACTIVITIES_DATA = [
  {
    id: 1,
    badge: "KEGIATAN RUTIN",
    title: "Halaqah & Munaqosyah Tahfidz",
    desc: "Setoran hafalan harian bersanad dan uji publik capaian juz di hadapan orang tua.",
    image:
      "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    badge: "ACARA TAHUNAN",
    title: "Science Fair & Market Day",
    desc: "Pameran eksperimen sains terapan dan praktik kewirausahaan Islami sejak dini.",
    image:
      "https://images.unsplash.com/photo-1564981797816-1043664bf78d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    badge: "OUTDOOR LEARNING",
    title: "Outing Class & Tadabbur Alam",
    desc: "Kunjungan edukatif mengenal alam, profesi, serta melatih kemandirian dan kerja tim.",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    badge: "PENGEMBANGAN BAKAT",
    title: "Klub Robotik & Literasi Digital",
    desc: "Pelatihan logika pemrograman dasar dan perakitan sensor sederhana bagi siswa.",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&q=80",
  },
];

// =========================================================
// 7. PRESTASI
// =========================================================
export const ACHIEVEMENTS_CONFIG = {
  title: "Siswa & Madrasah Berprestasi",
  subtitle:
    "Apresiasi pencapaian terbaik putra-putri kami. Klik kartu di tengah untuk melihat detail kejuaraan.",
  autoplayMs: 3500,
  modalLabels: {
    winner: "Peraih",
    organizer: "Penyelenggara",
    year: "Tahun Capaian",
    closeButton: "Tutup Detail",
  },
};

export const ACHIEVEMENTS_DATA = [
  {
    id: 1,
    medal: "Juara 1 Provinsi",
    studentName: "Muhammad Rayyan Al-Fatih",
    studentClass: "Kelas 7 Al-Khawarizmi",
    category: "KOMPETISI AKADEMIK",
    title: "Olimpiade Sains Nasional (OSN) Bidang Matematika",
    organizer: "Dinas Pendidikan Provinsi",
    year: "Tahun 2025",
    image:
      "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    medal: "Juara 1 MHQ",
    studentName: "Aisyah Zahra Humaira",
    studentClass: "Kelas 8 Ibnu Sina",
    category: "TAHFIDZUL QUR'AN",
    title: "Musabaqah Hifdzil Qur'an (MHQ) Kategori 5 Juz",
    organizer: "Kementerian Agama Kab/Kota",
    year: "Tahun 2025",
    image:
      "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    medal: "Best Innovation",
    studentName: "Tim Robotik & Coding Assya'diyah",
    studentClass: "Perwakilan Kelas 7 & 8",
    category: "SAINS & TEKNOLOGI",
    title: "Kompetisi Robotik & Coding Pelajar Nusantara",
    organizer: "Tingkat Nasional",
    year: "Tahun 2025",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    medal: "Juara 2 Pidato",
    studentName: "Zaidan Habibi Ramadhan",
    studentClass: "Kelas 9 Al-Farabi",
    category: "BAHASA & SASTRA",
    title: "Festival Bahasa Arab & English Speech Contest",
    organizer: "Tingkat Karesidenan",
    year: "Tahun 2025",
    image:
      "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=800&q=80",
  },
];

// =========================================================
// 8. PPDB
// =========================================================
export const PPDB_CONFIG = {
  title: "Informasi Lengkap PPDB 2027/2028",
  subtitle:
    "Transparansi jadwal, alur pendaftaran, syarat berkas, hingga rincian investasi pendidikan putra-putri Anda.",
  wavesTitle: "Jadwal Gelombang Pendaftaran",
  requirementsTitle: "Persyaratan Dokumen Pendaftaran",
  cta: {
    registerLabel: "Daftar via WhatsApp",
    registerMessageTemplate:
      "Assalamu'alaikum Admin PPDB, saya ingin mendaftarkan putra/putri kami di {schoolName} TA 2027/2028.",
    brochureLabel: "Download Brosur",
    brochureMessageTemplate:
      "Assalamu'alaikum Admin PPDB, mohon dikirimkan file brosur dan rincian biaya PPDB {schoolName} TA 2027/2028.",
  },
};

export const PPDB_STEPS = [
  {
    step: "1",
    title: "Konsultasi & Ambil Panduan",
    desc: "Hubungi panitia PPDB via WhatsApp atau datang langsung ke sekretariat madrasah.",
  },
  {
    step: "2",
    title: "Penyerahan Berkas",
    desc: "Melengkapi formulir pendaftaran dan menyerahkan fotokopi dokumen persyaratan.",
  },
  {
    step: "3",
    title: "Observasi & Wawancara",
    desc: "Pemetaan kesiapan belajar calon siswa dan silaturahmi bersama orang tua.",
  },
  {
    step: "4",
    title: "Pengumuman & Daftar Ulang",
    desc: "Hasil diumumkan maksimal 3 hari kerja, dilanjutkan pengukuran seragam & daftar ulang.",
  },
];

export const PPDB_WAVES = [
  {
    name: "Gelombang 1 (Early Bird)",
    status: "Sedang Dibuka",
    isOpen: true,
    period: "1 Oktober – 31 Desember 2026 • Diskon Pangkal 30%",
    quota: "Sisa Kuota: 18 Kursi",
  },
  {
    name: "Gelombang 2 (Reguler)",
    status: "Segera Hadir",
    isOpen: false,
    period: "1 Januari – 31 Maret 2027 • Diskon Pangkal 15%",
    quota: "Segera Hadir",
  },
  {
    name: "Gelombang 3 (Khusus)",
    status: "Menyesuaikan",
    isOpen: false,
    period: "1 April – 30 Mei 2027 • Selama Kuota Masih Tersedia",
    quota: "Menyesuaikan Kuota",
  },
];

export const PPDB_REQUIREMENTS = [
  "Lulusan SD / MI sederajat",
  "Fotokopi Akta Kelahiran (2 lembar)",
  "Fotokopi Kartu Keluarga (2 lembar)",
  "Fotokopi KTP Orang Tua / Wali",
  "Pas foto berwarna 3×4 (4 lembar)",
  "Surat Keterangan Lulus SD/MI (jika ada)",
];

// =========================================================
// 9. FAQ
// =========================================================
export const FAQ_CONFIG = {
  title: "Pertanyaan yang Sering Diajukan",
  subtitle:
    "Temukan jawaban cepat seputar pendaftaran, jam belajar, dan ketentuan administrasi madrasah.",
  helpCard: {
    title: "Masih ada pertanyaan lain seputar pendaftaran?",
    subtitle:
      "Tim panitia PPDB kami siap membantu menjelaskan secara langsung.",
    buttonLabel: "Tanya Admin Sekarang",
    waMessage:
      "Assalamu'alaikum Admin PPDB, saya memiliki pertanyaan terkait pendaftaran siswa baru.",
  },
};

export const FAQ_DATA = [
  {
    question: "Bagaimana jam belajar siswa di madrasah setiap harinya?",
    answer:
      "Kegiatan belajar mengajar berlangsung Senin–Kamis & Sabtu pukul 07.00 – 12.00 WIB, serta Jumat pukul 07.00 – 10.30 WIB.",
  },
  {
    question: "Apakah biaya uang pangkal bisa diangsur?",
    answer:
      "Bisa. Orang tua dapat mengangsur biaya pengembangan pendidikan hingga 3 kali termin selama semester pertama berjalan tanpa biaya tambahan.",
  },
  {
    question: "Apakah menerima siswa pindahan dari sekolah lain?",
    answer:
      "Ya, kami menerima siswa pindahan untuk jenjang kelas 7 hingga kelas 9 selama kuota rombongan belajar masih tersedia dan melampirkan surat pindah serta rapor sekolah asal.",
  },
];

// =========================================================
// 10. KONTAK, LOKASI & MEDIA SOSIAL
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
  operatingHours: [
    "Senin – Kamis & Sabtu: 07.00 – 12.00 WIB",
    "Jumat: 07.00 – 10.30 WIB",
  ],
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
    name: "Instagram",
    handle: "@mts_assyadiyah_sungi_kulon",
    iconName: "instagram",
    href: "https://www.instagram.com/mts_assyadiyah_sungi_kulon",
  },
  {
    name: "Facebook",
    handle: "assyadiyah.sungi",
    iconName: "facebook",
    href: "https://www.facebook.com/assyadiyah.sungi",
  },
  {
    name: "TikTok",
    handle: "@mtsassyadiyah3",
    iconName: "tiktok",
    href: "https://www.tiktok.com/@mtsassyadiyah3",
  },
];

// =========================================================
// 11. FOOTER
// =========================================================
export const FOOTER_CONFIG = {
  logoPath: "/logo.png",
  descriptionSuffix:
    "Menghadirkan lingkungan belajar Islami yang ramah anak, adaptif terhadap teknologi, dan berorientasi pada pembentukan karakter adab.",
  secretariatTitle: "Sekretariat Madrasah",
  waSuffix: "(Admin PPDB)",
  copyrightYear: "2026",
  copyrightSuffix: "Hak Cipta Dilindungi Undang-Undang.",
  backToTopLabel: "Kembali ke Atas",
};

// =========================================================
// 12. FLOATING WHATSAPP
// =========================================================
export const FLOATING_WA_CONFIG = {
  label: "Chat Admin PPDB",
  ariaLabel: "Chat WhatsApp Admin PPDB",
  message:
    "Assalamu'alaikum Admin PPDB MTs. Assya'diyah, saya ingin bertanya seputar pendaftaran siswa baru.",
};
