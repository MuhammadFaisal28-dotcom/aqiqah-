/**
 * ============================================================================
 * KONFIGURASI TERPUSAT UNDANGAN DIGITAL TASYAKURAN AQIQAH
 * ============================================================================
 * Ubah informasi undangan cukup melalui file ini saja, tanpa perlu mengubah
 * kode di halaman atau komponen lain.
 */

export const invitationConfig = {
  // Judul utama undangan & nama acara
  title: "Tasyakuran Aqiqah",
  eventType: "Tasyakuran dan Aqiqah Putri",

  // Nama lengkap anak
  childName: "Asyifa Nur Qanita",

  // Identitas orang tua (isi kapan saja; jika masih kosong akan menampilkan label keluarga)
  parents: {
    fatherName: "Hermanto", // Contoh: "Bapak Muhammad Fauzan"
    motherName: "Jumriani", // Contoh: "Ibu Siti Rahmah"
    fallbackFamilyLabel: "Keluarga Besar Asyifa Nur Qanita",
    showParentsPlaceholderNote: false,
  },

  // Jadwal & zona waktu acara (WITA = UTC+08:00)
  event: {
    dayName: "Jumat",
    dateNumber: "25",
    monthYear: "Desember 2026",
    fullDateText: "Jumat, 25 Desember 2026",
    timeDisplay: "09.00 WITA",
    timezoneLabel: "WITA",
    timezoneOffset: "+08:00",
    // Format ISO-8601 lengkap dengan offset +08:00 agar akurat di semua perangkat
    startIso: "2026-12-25T09:00:00+08:00",
    endIso: "2026-12-25T17:00:00+08:00",
    calendarDurationHours: 4,
  },

  // Konfigurasi lokasi & Google Maps
  // PENTING: Jangan mengisi koordinat palsu. Isi link Google Maps atau koordinat asli di bawah ini.
  location: {
    sectionTitle: "Lokasi Acara",
    venueName: "", // Opsional, misalnya: "Kediaman Keluarga"
    address: "Dusun Lonrong, Desa Pattimpa",
    // Masukkan tautan Google Maps asli (contoh: "https://maps.app.goo.gl/...")
    googleMapsUrl: "https://maps.app.goo.gl/LnFR8mSyTyD5p3cD7?g_st=aw",
    // Opsional: masukkan URL src dari menu "Sematkan Peta" (Embed a map) Google Maps
    embedUrl: "",
    // Opsional: masukkan angka lintang & bujur asli (contoh: { lat: -4.123456, lng: 120.123456 })
    coordinates: {
      lat: -4.6566729,
      lng: 120.1832209,
    },
    unconfiguredMessage:
      "Lokasi peta sedang diperbarui. Tautan Google Maps dan titik koordinat resmi akan segera ditambahkan oleh pihak keluarga.",
  },

  // Aset visual (letakkan file baru di folder public/images/ jika ingin mengganti)
  media: {
    babyPhoto: "/images/bayi-asyifa.jpg",
    goldFrameOverlay: "/images/bingkai-emas.png",
    ogImage: "/images/og-cover.jpg",
  },

  // Musik latar (gunakan file audio yang dimiliki/berlisensi resmi)
  music: {
    title: "Alla Alayka Rahman",
    artist: "Maher Zain",
    src: "/audio/alla-alayka-rahman.mp3",
    loop: true,
    volume: 0.65,
  },

  // URL publik website setelah online (contoh: "https://aqiqah-asyifa.vercel.app").
  // Jika dibiarkan kosong, sistem otomatis mengambil URL halaman saat ini saat dibagikan.
  websiteUrl: "",

  // Teks narasi & doa utama (100% Bahasa Indonesia)
  texts: {
    bismillah: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    openingParagraph:
      "Puji syukur kehadirat Allah SWT, berkat karunia-Nya kami dapat melakukan tasyakuran dan aqiqah putri kami.",
    invitationParagraph:
      "Oleh karena itu kami mengundang Bapak/Ibu untuk hadir dalam acara kami.",
    closingThanks:
      "Terima kasih yang sebesar-besarnya kami haturkan kepada Bapak/Ibu, keluarga, sahabat, serta kerabat atas segala perhatian, doa tulus, dan kehadirannya dalam acara tasyakuran dan aqiqah putri kami.",
    closingPrayer:
      "Semoga Asyifa Nur Qanita tumbuh menjadi anak yang shalihah, berbakti kepada kedua orang tua, cerdas, lembut hatinya, bermanfaat bagi agama, keluarga, dan sesama, serta senantiasa berada dalam lindungan dan keberkahan Allah SWT. Aamiin Ya Rabbal 'Alamiin.",
    closingHighlight:
      "Merupakan suatu kebahagiaan dan kehormatan bagi kami apabila Bapak/Ibu berkenan hadir dan memberikan doa restu.",
  },
};

export default invitationConfig;
