// -----------------------------------------------------------------------
// State terpusat dan data default
// -----------------------------------------------------------------------

export const DEFAULT_DATA = {
  // Data Layanan (CRUD Backend)
  services: [
    {
      id: 1,
      name: 'Donor Darah Sukarela',
      description: 'Donor darah untuk masyarakat umum.',
      schedule: 'Setiap hari (08.00 - 20.00 WIB)',
      location: 'Unit Transfusi & Posko BloodCare'
    },
    {
      id: 2,
      name: 'Cek Kesehatan Gratis',
      description: 'Pemeriksaan kesehatan sebelum donor.',
      schedule: 'Senin - Minggu (08.00 - 16.00 WIB)',
      location: 'Klinik Mitra & Mobil Unit'
    },
    {
      id: 3,
      name: 'Konseling Kesehatan',
      description: 'Edukasi dan konsultasi seputar donor darah.',
      schedule: 'Selasa - Sabtu (09.00 - 15.00 WIB)',
      location: 'Pusat Layanan Informasi BloodCare'
    },
    {
      id: 4,
      name: 'Layanan Donor Darah Komunitas',
      description: 'Fasilitasi kegiatan donor darah di kampus, kantor, dan lingkungan warga.',
      schedule: 'Sesuai jadwal pengajuan instansi',
      location: 'Lokasi komunitas & mitra BloodCare'
    }
  ],

  // Data Pendonor (Terhubung dengan Form Registrasi Frontend & Konfirmasi Stok Darah)
  donors: [

  ],

  // Data Stok Darah
  bloodStock: [
    { id: 1, bloodType: 'A+', units: 10, status: 'Tersedia', updatedAt: '05 Des 2026' },
    { id: 2, bloodType: 'A-', units: 10, status: 'Tersedia', updatedAt: '05 Des 2026' },
    { id: 3, bloodType: 'B+', units: 10, status: 'Tersedia', updatedAt: '05 Des 2026' },
    { id: 4, bloodType: 'B-', units: 5, status: 'Menipis', updatedAt: '04 Des 2026' },
    { id: 5, bloodType: 'O+', units: 10, status: 'Tersedia', updatedAt: '05 Des 2026' },
    { id: 6, bloodType: 'O-', units: 5, status: 'Menipis', updatedAt: '04 Des 2026' },
    { id: 7, bloodType: 'AB+', units: 10, status: 'Tersedia', updatedAt: '03 Des 2026' },
    { id: 8, bloodType: 'AB-', units: 0, status: 'Habis', updatedAt: '02 Des 2026' }
  ],

  // Data Jadwal Kegiatan
  events: [
    {
      id: 1,
      title: 'Aksi Donor Darah Bersama STT-NF',
      date: '27 Desember 2026',
      time: '08.00–14.00',
      location: 'Kampus B STT Terpadu Nurul Fikri, Depok',
      quota: 120,
      registered: 0
    },
    {
      id: 2,
      title: 'Donor Darah Peduli Sesama Bojongsari',
      date: '10 Januari 2027',
      time: '09.00–15.00',
      location: 'Aula Kecamatan Bojongsari, Depok',
      quota: 100,
      registered: 0
    },
    {
      id: 3,
      title: 'Gelar Donor Darah Akhir Pekan',
      date: '24 Januari 2027',
      time: '08.30–13.30',
      location: 'Balai Warga & Posko BloodCare',
      quota: 80,
      registered: 0
    }
  ],

  // Data Informasi Edukasi
  informations: [
    {
      id: 1,
      title: 'Syarat Utama Sebelum Donor Darah',
      category: 'Edukasi',
      summary: 'Usia 17–60 tahun, berat badan minimal 45 kg, tidur cukup, dan sarapan sebelum mendonor.'
    },
    {
      id: 2,
      title: 'Pemulihan Setelah Mendonor',
      category: 'Kesehatan',
      summary: 'Perbanyak minum air putih, hindari aktivitas fisik berat selama 12 jam, dan tetap konsumsi makanan bergizi.'
    },
    {
      id: 3,
      title: 'Interval Aman Antar Donor Darah',
      category: 'Panduan',
      summary: 'Donor darah lengkap dapat dilakukan kembali setiap 8–12 minggu sesuai kondisi kesehatan pendonor.'
    }
  ]
};

export const state = {
  mode: 'frontend', // 'frontend' | 'backend'
  frontendPage: 'landing', // 'landing' | 'promo' | 'register' | 'carousel' | 'contact' | 'login'
  mobileMenuOpen: false,

  // Status user login dengan Role Based Access Control ('guest' | 'user' | 'admin')
  user: {
    isLoggedIn: false,
    name: 'Pengunjung Tamu',
    email: '',
    role: 'guest'
  },

  // Carousel state
  promoSlideIndex: 0,
  promoTestimonialIndex: 0,
  campaignSlideIndex: 0,
  eventSlideIndex: 0,

  // Pagination & Search State
  pageSize: 5,

  // Promo carousel slides
  promoSlides: [
    {
      badge: 'Program Unggulan BloodCare',
      title: 'Donor Darah, Hidup Lebih Bermakna',
      subtitle: 'Bersama BloodCare, wujudkan kepedulian untuk sesama.',
      cta: 'Donor Sekarang →',
      target: 'register',
      image: 'img/donor2.jpg'
    },
    {
      badge: 'Stok Darah Terpantau',
      title: 'Transparan & Responsif untuk Kebutuhan Darurat',
      subtitle: 'Pantau ketersediaan golongan darah dan jadwal kegiatan terdekat.',
      cta: 'Lihat Kegiatan →',
      target: 'carousel',
      image: 'img/donor3.jpg'
    },
    {
      badge: 'Layanan Informasi',
      title: 'Butuh Informasi Lebih Lanjut?',
      subtitle: 'Punya pertanyaan seputar donor darah atau layanan kami? Tim BloodCare siap membantu Anda.',
      cta: 'Hubungi Kami →',
      target: 'contact',
      image: 'img/kelompok.jpeg'
    }
  ],

  // Testimoni pendonor
  testimonials: [
    {
      quote: '"Pelayanan nya cepat dan ramah. Donor darah di sini sangat nyaman!"',
      author: 'Rina, Pendonor'
    },
    {
      quote: '"Proses registrasinya simpel dan jadwal kegiatannya selalu jelas."',
      author: 'Budi, Pendonor Rutin'
    },
    {
      quote: '"Petugas menjelaskan syarat donor dengan sabar sehingga tidak tegang."',
      author: 'Nadia, Pendonor Pemula'
    }
  ],

  // Campaign carousel slides
  campaignSlides: [
    {
      tag: 'Aksi Kemanusiaan',
      title: 'Donor Darah, Selamatkan Sesama',
      subtitle: 'Karena setiap tetes darah berarti untuk kehidupan.'
    },
    {
      tag: 'Komunitas Peduli',
      title: 'Satu Kantong Darah, Harapan Baru',
      subtitle: 'Ajak keluarga dan rekan Anda bergabung dalam kegiatan donor terdekat.'
    },
    {
      tag: 'Aman & Terjadwal',
      title: 'Mudah Mendaftar, Nyaman Berbagi',
      subtitle: 'Catat jadwal kegiatan donor darah favorit Anda bersama BloodCare.'
    }
  ]
};
