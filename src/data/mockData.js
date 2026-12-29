export const ZONA_TPA = [
  'Zona Timbunan Selatan',
  'Zona Timbunan Utara',
  'Zona Timbunan Barat',
  'Zona Timbunan Timur',
  'Jalan Operasional Utama',
  'Area Kolam Lindi',
  'Area Jembatan Timbang',
  'Bengkel & Pool Alat Berat',
];

export const KATEGORI_LAPORAN = [
  'Kebakaran',
  'Titik Panas',
  'Kecelakaan Kerja',
  'Kerusakan Alat',
  'Kondisi Berbahaya Lainnya',
];

export const KATEGORI_BAHAYA = [
  'Titik Rawan Kebakaran',
  'Paparan Asap',
  'Kondisi Timbunan Sampah',
  'Permukaan Kerja Tidak Rata',
  'Aktivitas Alat Berat',
];

export const initialReports = [
  {
    id: 'LAP-2026-001',
    kategori: 'Titik Panas',
    prioritas: 'Darurat',
    lokasi: 'Zona Timbunan Selatan',
    waktu: '2026-12-29T18:45',
    pelapor: 'I Wayan Sudarma',
    keterangan:
      'Terdeteksi kepulan asap putih tipis dan suhu permukaan tinggi di lereng selatan blok B akibat akumulasi gas metana. Diperlukan penyiraman segera oleh Mobil Tangki Air.',
    foto: null,
    status: 'Menunggu',
    penangan: '',
    hasilPenanganan: '',
    updatedAt: '2026-12-29T18:45',
  },
  {
    id: 'LAP-2026-002',
    kategori: 'Kebakaran',
    prioritas: 'Darurat',
    lokasi: 'Zona Timbunan Barat',
    waktu: '2026-12-29T14:20',
    pelapor: 'I Made Arta',
    keterangan:
      'Muncul bara api kecil seluas ±3x4 meter dekat jalur akses pembuangan truk. Operator ekskavator sudah diminta menjauhkan sampah kering di sekitar lokasi.',
    foto: null,
    status: 'Ditindaklanjuti',
    penangan: 'Ir. Ketut Santika (Pengawas K3L)',
    hasilPenanganan:
      'Mobil Tangki Air MTA-01 sudah berada di lokasi melakukan penyiraman intensif. Area dibatasi radius 15 meter dengan pita pengaman.',
    updatedAt: '2026-12-29T14:50',
  },
  {
    id: 'LAP-2026-003',
    kategori: 'Kerusakan Alat',
    prioritas: 'Sedang',
    lokasi: 'Bengkel & Pool Alat Berat',
    waktu: '2026-12-28T10:15',
    pelapor: 'Ni Luh Sari (Teknisi)',
    keterangan:
      'Selang hidrolik boom pada Ekskavator EKS-03 mengalami rembesan oli cukup jelas saat pemanasan pagi. Unit sementara diistirahatkan agar tidak terjadi risiko kecelakaan/kebakaran.',
    foto: null,
    status: 'Ditindaklanjuti',
    penangan: 'Agus Pranata (Kepala Mekanik)',
    hasilPenanganan:
      'Suku cadang selang hidrolik sedang dipesan dari gudang Denpasar, estimasi pemasangan besok pagi.',
    updatedAt: '2026-12-28T13:30',
  },
  {
    id: 'LAP-2026-004',
    kategori: 'Kondisi Berbahaya Lainnya',
    prioritas: 'Sedang',
    lokasi: 'Jalan Operasional Utama',
    waktu: '2026-12-27T09:05',
    pelapor: 'I Komang Budi',
    keterangan:
      'Permukaan jalan menuju Zona Utara bergelombang dan licin akibat tumpahan air lindi dari truk sampah yang tidak tertutup rapat.',
    foto: null,
    status: 'Selesai',
    penangan: 'Regu Kebersihan & Buldoser BLD-01',
    hasilPenanganan:
      'Area telah diratakan ulang dengan urugan kapur/tanah merah serta diberi rambu peringatan kecepatan maks 15 km/jam.',
    updatedAt: '2026-12-27T15:10',
  },
  {
    id: 'LAP-2026-005',
    kategori: 'Kecelakaan Kerja',
    prioritas: 'Tinggi',
    lokasi: 'Zona Timbunan Utara',
    waktu: '2026-12-25T11:40',
    pelapor: 'I Gede Putra',
    keterangan:
      'Petugas pemilah mengalami lecet ringan pada betis karena tersandung besi bekas menonjol di timbunan sampah baru. Sudah diberikan P3K di pos jaga.',
    foto: null,
    status: 'Selesai',
    penangan: 'Drh./Petugas P3K Pos Induk',
    hasilPenanganan:
      'Luka dibersihkan dan diperban. Dilakukan briefing ulang wajib menggunakan sepatu safety steel toe di seluruh zona aktif.',
    updatedAt: '2026-12-25T14:00',
  },
];

export const initialHazards = [
  {
    id: 'HZ-01',
    nama: 'Lereng Blok B – Kantong Gas Metana',
    kategori: 'Titik Rawan Kebakaran',
    zona: 'Zona Timbunan Selatan',
    risiko: 'Tinggi',
    deskripsi:
      'Akumulasi gas metana dan tumpukan sampah plastik kering rentan mengalami pembakaran spontan terutama saat suhu siang tinggi dan angin kencang dari arah tenggara.',
    mitigasi:
      'Pantau suhu dengan termometer inframerah tiap 2 jam, siagakan Mobil Tangki Air di radius 50 meter, dan lakukan penyiraman preventif.',
    lastChecked: '2026-12-29',
  },
  {
    id: 'HZ-02',
    nama: 'Area Bongkar Muat Sisi Barat',
    kategori: 'Paparan Asap',
    zona: 'Zona Timbunan Barat',
    risiko: 'Tinggi',
    deskripsi:
      'Arah angin dominan membawa asap tipis dari titik panas ke area pemilahan dan pos petugas sehingga menurunkan jarak pandang dan kualitas udara.',
    mitigasi:
      'Wajib gunakan respirator N95/cartridge, rotasi petugas tiap 2 jam, dan sediakan titik istirahat berventilasi bersih di pos induk.',
    lastChecked: '2026-12-29',
  },
  {
    id: 'HZ-03',
    nama: 'Tebing Timbunan Ketinggian ±14 Meter',
    kategori: 'Kondisi Timbunan Sampah',
    zona: 'Zona Timbunan Selatan',
    risiko: 'Sedang',
    deskripsi:
      'Kemiringan lereng di sisi timur laut mulai terjal (>45°), berisiko longsor sampah ketika hujan deras atau dilewati alat berat terlalu dekat bibir lereng.',
    mitigasi:
      'Bentuk terasering bertahap dengan buldoser, jaga jarak aman minimal 5 meter dari bibir tebing bagi truk pengangkut.',
    lastChecked: '2026-12-28',
  },
  {
    id: 'HZ-04',
    nama: 'Simpang Menuju Kolam Lindi',
    kategori: 'Permukaan Kerja Tidak Rata',
    zona: 'Area Kolam Lindi',
    risiko: 'Sedang',
    deskripsi:
      'Terdapat lubang bekas roda truk berat sedalam ±20 cm dan genangan air lindi yang licin, berpotensi membuat petugas tergelincir atau truk miring.',
    mitigasi:
      'Pasang kerucut pengaman (traffic cone), lakukan perataan rutin menggunakan agregat, dan batasi kecepatan kendaraan.',
    lastChecked: '2026-12-27',
  },
  {
    id: 'HZ-05',
    nama: 'Radius Putar Ekskavator & Buldoser',
    kategori: 'Aktivitas Alat Berat',
    zona: 'Zona Timbunan Utara',
    risiko: 'Tinggi',
    deskripsi:
      'Titik buta (blind spot) operator alat berat sangat tinggi saat manuver mundur di tengah aktivitas truk masuk dan petugas lapangan.',
    mitigasi:
      'Wajibkan rompi reflektif visibilitas tinggi, fungsikan alarm mundur & lampu rotary, serta terapkan sistem pemandu (spotter).',
    lastChecked: '2026-12-29',
  },
  {
    id: 'HZ-06',
    nama: 'Jalur Antrean Jembatan Timbang',
    kategori: 'Permukaan Kerja Tidak Rata',
    zona: 'Area Jembatan Timbang',
    risiko: 'Rendah',
    deskripsi:
      'Permukaan aspal mulai retak halus dan garis marka pejalan kaki memudar, namun lalu lintas sudah teratur satu arah.',
    mitigasi:
      'Jadwalkan pengecatan ulang marka jalur pejalan kaki dan pemeliharaan ringan permukaan aspal.',
    lastChecked: '2026-12-26',
  },
  {
    id: 'HZ-07',
    nama: 'Penyimpanan BBM & Oli Bekas',
    kategori: 'Titik Rawan Kebakaran',
    zona: 'Bengkel & Pool Alat Berat',
    risiko: 'Sedang',
    deskripsi:
      'Area penyimpanan bahan mudah terbakar di dekat aktivitas pengelasan ringan memerlukan pengawasan ketat dan APAR aktif.',
    mitigasi:
      'Sediakan 2 unit APAR CO2/Dry Powder, pasang rambu Dilarang Merokok, dan gunakan baki penampung tumpahan (spill tray).',
    lastChecked: '2026-12-28',
  },
];

export const initialEquipment = [
  {
    id: 'EQ-MTA-01',
    kode: 'MTA-01',
    nama: 'Mobil Tangki Air 1 (Kapasitas 8.000 L)',
    jenis: 'Mobil Tangki Air',
    lokasi: 'Siaga Zona Selatan',
    status: 'Layak',
    lastInspection: '2026-12-29',
    riwayatInspeksi: [
      {
        id: 'INS-101',
        tanggal: '2026-12-29',
        petugas: 'I Wayan Sudarma',
        status: 'Layak',
        catatan: 'Pompa bertekanan normal, tangki penuh 100%, selang utama tidak bocor.',
      },
      {
        id: 'INS-095',
        tanggal: '2026-12-22',
        petugas: 'Agus Pranata',
        status: 'Layak',
        catatan: 'Perawatan rutin saringan pompa air dan pelumasan klep buang.',
      },
    ],
  },
  {
    id: 'EQ-MTA-02',
    kode: 'MTA-02',
    nama: 'Mobil Tangki Air 2 (Kapasitas 5.000 L)',
    jenis: 'Mobil Tangki Air',
    lokasi: 'Pool Alat Berat',
    status: 'Layak',
    lastInspection: '2026-12-28',
    riwayatInspeksi: [
      {
        id: 'INS-102',
        tanggal: '2026-12-28',
        petugas: 'Ni Luh Sari',
        status: 'Layak',
        catatan: 'Mesin, rem, lampu rotary, dan tekanan semprot dalam kondisi baik.',
      },
    ],
  },
  {
    id: 'EQ-EKS-01',
    kode: 'EKS-01',
    nama: 'Ekskavator Komatsu PC200 (Unit 1)',
    jenis: 'Ekskavator',
    lokasi: 'Zona Timbunan Selatan',
    status: 'Layak',
    lastInspection: '2026-12-29',
    riwayatInspeksi: [
      {
        id: 'INS-103',
        tanggal: '2026-12-29',
        petugas: 'I Made Arta',
        status: 'Layak',
        catatan: 'Sistem hidrolik aman, alarm mundur aktif, kaca kabin bersih.',
      },
    ],
  },
  {
    id: 'EQ-EKS-02',
    kode: 'EKS-02',
    nama: 'Ekskavator Hitachi ZX210 (Unit 2)',
    jenis: 'Ekskavator',
    lokasi: 'Zona Timbunan Utara',
    status: 'Layak',
    lastInspection: '2026-12-27',
    riwayatInspeksi: [
      {
        id: 'INS-104',
        tanggal: '2026-12-27',
        petugas: 'I Gede Putra',
        status: 'Layak',
        catatan: 'Track rantai kencang normal, oli mesin & radiator cukup.',
      },
    ],
  },
  {
    id: 'EQ-EKS-03',
    kode: 'EKS-03',
    nama: 'Ekskavator Kobelco SK200 (Unit 3)',
    jenis: 'Ekskavator',
    lokasi: 'Bengkel & Pool Alat Berat',
    status: 'Perlu Perbaikan',
    lastInspection: '2026-12-28',
    riwayatInspeksi: [
      {
        id: 'INS-105',
        tanggal: '2026-12-28',
        petugas: 'Ni Luh Sari',
        status: 'Perlu Perbaikan',
        catatan: 'Rembesan oli pada selang hidrolik boom. Unit ditandai Out of Service sementara.',
      },
    ],
  },
  {
    id: 'EQ-BLD-01',
    kode: 'BLD-01',
    nama: 'Buldoser Komatsu D65P',
    jenis: 'Buldoser',
    lokasi: 'Zona Timbunan Barat',
    status: 'Layak',
    lastInspection: '2026-12-28',
    riwayatInspeksi: [
      {
        id: 'INS-106',
        tanggal: '2026-12-28',
        petugas: 'Agus Pranata',
        status: 'Layak',
        catatan: 'Blade, sistem pengereman, dan sabuk pengaman operator berfungsi baik.',
      },
    ],
  },
  {
    id: 'EQ-NZL-01',
    kode: 'NZL-01',
    nama: 'Nozzle Jet & Selang Pemadam 2.5"',
    jenis: 'Nozzle & Pemadam',
    lokasi: 'Pos Tanggap Darurat',
    status: 'Layak',
    lastInspection: '2026-12-29',
    riwayatInspeksi: [
      {
        id: 'INS-107',
        tanggal: '2026-12-29',
        petugas: 'I Wayan Sudarma',
        status: 'Layak',
        catatan: 'Karet seal dan kopling tersambung rapat, siap pakai untuk pemadaman.',
      },
    ],
  },
  {
    id: 'EQ-NZL-02',
    kode: 'NZL-02',
    nama: 'Nozzle Kabut (Fog) 1.5" & APAR 9 kg',
    jenis: 'Nozzle & Pemadam',
    lokasi: 'Bengkel & Pool Alat Berat',
    status: 'Perlu Perbaikan',
    lastInspection: '2026-12-26',
    riwayatInspeksi: [
      {
        id: 'INS-108',
        tanggal: '2026-12-26',
        petugas: 'I Komang Budi',
        status: 'Perlu Perbaikan',
        catatan: 'Jarum tekanan 1 unit APAR mendekati zona kuning, perlu pengisian ulang.',
      },
    ],
  },
];

export const initialApd = [
  {
    id: 'APD-01',
    nama: 'Helm Safety (SNI, Kuning & Putih)',
    kategori: 'Pelindung Kepala',
    stokTersedia: 42,
    stokRusak: 3,
    minimum: 35,
    kondisi: 'Baik',
    catatan: 'Cukup untuk seluruh petugas harian & pengawas.',
  },
  {
    id: 'APD-02',
    nama: 'Masker / Respirator N95 & Cartridge',
    kategori: 'Pelindung Pernapasan',
    stokTersedia: 28,
    stokRusak: 0,
    minimum: 50,
    kondisi: 'Perlu Restock',
    catatan: 'Penggunaan meningkat akibat penanganan titik panas dan paparan asap.',
  },
  {
    id: 'APD-03',
    nama: 'Sepatu Safety Steel Toe (Tahan Paku)',
    kategori: 'Pelindung Kaki',
    stokTersedia: 38,
    stokRusak: 5,
    minimum: 35,
    kondisi: 'Baik',
    catatan: '5 pasang sol aus telah ditarik dari distribusi.',
  },
  {
    id: 'APD-04',
    nama: 'Rompi Reflektif Visibilitas Tinggi',
    kategori: 'Pelindung Tubuh',
    stokTersedia: 46,
    stokRusak: 4,
    minimum: 35,
    kondisi: 'Baik',
    catatan: 'Wajib dipakai di seluruh jalur truk & alat berat.',
  },
  {
    id: 'APD-05',
    nama: 'Sarung Tangan Heavy Duty Anti-Tergores',
    kategori: 'Pelindung Tangan',
    stokTersedia: 22,
    stokRusak: 8,
    minimum: 30,
    kondisi: 'Perlu Restock',
    catatan: 'Pengajuan pengadaan 50 pasang baru sudah masuk rencana Januari.',
  },
  {
    id: 'APD-06',
    nama: 'Kacamata Safety Anti-Debu & Asap',
    kategori: 'Pelindung Mata',
    stokTersedia: 31,
    stokRusak: 2,
    minimum: 25,
    kondisi: 'Baik',
    catatan: 'Terutama diprioritaskan bagi tim penyiraman dan operator.',
  },
];

export const sopsData = [
  {
    id: 'SOP-01',
    kode: 'SOP-K3L-01',
    judul: 'Prosedur Pelaporan Insiden & Titik Panas',
    tingkat: 'Kritis',
    ringkasan: 'Langkah cepat melapor ketika menemukan asap, bara api, kecelakaan, atau bahaya baru di lapangan.',
    langkah: [
      'Pastikan keselamatan diri sendiri terlebih dahulu; jangan mendekati sumber api atau asap pekat tanpa APD lengkap.',
      'Buka menu "Lapor Darurat" pada aplikasi K3L ini atau hubungi Pos Pengawas melalui radio HT Channel 1.',
      'Sebutkan kategori kejadian, Zona TPA (mis. Zona Timbunan Selatan), perkiraan luas dampak, dan foto kondisi jika aman.',
      'Tetap berada di titik aman hingga Pengawas K3L atau Regu Tanggap Darurat mengonfirmasi penerimaan laporan.',
    ],
  },
  {
    id: 'SOP-02',
    kode: 'SOP-K3L-02',
    judul: 'Pembatasan & Isolasi Area Berbahaya',
    tingkat: 'Tinggi',
    ringkasan: 'Mengamankan radius sekitar lokasi kebakaran, longsoran, atau kerusakan alat berat.',
    langkah: [
      'Pasang pita pengaman (barricade line) atau kerucut lalu lintas minimal radius 15 meter dari titik panas/api, dan 25 meter jika angin kencang.',
      'Hentikan sementara arus masuk truk pengangkut sampah menuju blok yang terdampak dan arahkan ke zona alternatif.',
      'Pastikan tidak ada pemulung, petugas non-regu, atau kendaraan umum berada di dalam zona terisolasi.',
      'Cabut pembatasan area hanya setelah dinyatakan aman oleh Pengawas K3L.',
    ],
  },
  {
    id: 'SOP-03',
    kode: 'SOP-K3L-03',
    judul: 'Koordinasi Petugas (Operator Alat Berat & Mobil Tangki)',
    tingkat: 'Tinggi',
    ringkasan: 'Sinkronisasi gerak antara operator ekskavator/buldoser dan kru mobil tangki air saat pemadaman.',
    langkah: [
      'Gunakan HT Channel 1 sebagai jalur komunikasi darurat tunggal; hindari percakapan non-operasional.',
      'Mobil Tangki Air (MTA-01/MTA-02) memposisikan kendaraan membelakangi arah angin (upwind) agar kru terhindar dari paparan asap.',
      'Operator Ekskavator/Buldoser membuka/memisahkan lapisan sampah kering membentuk sekat bakar (firebreak) hanya setelah instruksi Pengawas.',
      'Tetapkan 1 pemandu (spotter) berrompi reflektif untuk mengarahkan mundur armada tangki air di permukaan tidak rata.',
    ],
  },
  {
    id: 'SOP-04',
    kode: 'SOP-K3L-04',
    judul: 'Penggunaan Alat Pemadam (APAR & Nozzle Air)',
    tingkat: 'Sedang',
    ringkasan: 'Panduan praktis metode PASS untuk APAR dan teknik semprotan air pada timbunan sampah.',
    langkah: [
      'PULL: Tarik pin pengaman pada tuas APAR dengan posisi badan menghadap ke arah datangnya angin.',
      'AIM: Arahkan selang/nozzle tepat ke pangkal bara atau dasar nyala api (bukan ke puncak asap).',
      'SQUEEZE: Tekan tuas secara mantap dan merata untuk mengeluarkan media pemadam.',
      'SWEEP: Sapukan semprotan ke kiri dan kanan; untuk timbunan sampah gunakan mode kabut (fog) guna menurunkan suhu permukaan secara merata.',
    ],
  },
  {
    id: 'SOP-05',
    kode: 'SOP-K3L-05',
    judul: 'Jalur Evakuasi & Titik Kumpul Aman',
    tingkat: 'Kritis',
    ringkasan: 'Rute keluar darurat menuju titik kumpul utama di luar zona paparan asap dan lalu lintas alat berat.',
    langkah: [
      'Segera hentikan aktivitas saat sirine peringatan berbunyi 3 kali panjang atau ada perintah evakuasi dari Pengawas.',
      'Bergerak menjauhi arah angin pembawa asap melalui Jalan Operasional Utama menuju Gerbang Depan.',
      'Berkumpul di Titik Kumpul (Assembly Point) di Lapangan Parkir Pos Induk dekat Jembatan Timbang.',
      'Pengawas melakukan absensi cepat (headcount) seluruh petugas, operator alat berat, dan sopir truk.',
    ],
  },
];

export const educationMaterials = [
  {
    id: 'EDU-01',
    judul: 'Penggunaan & Perawatan APD Standar TPA',
    kategori: 'APD',
    durasi: '10 Menit Baca',
    ringkasan: 'Cara memilih, memakai, dan memeriksa kelayakan helm, respirator, sepatu steel toe, dan rompi reflektif sebelum shift dimulai.',
    poinPenting: [
      'Periksa keretakan helm dan kelonggaran tali dagu sebelum memasuki zona timbunan.',
      'Pastikan segel masker N95/respirator rapat di area hidung dan pipi; ganti segera bila lembap atau bau gas menembus.',
      'Sepatu safety wajib bersol tahan tusukan benda tajam (paku, pecahan kaca, besi bekas).',
      'Rompi reflektif wajib dipakai di luar jaket agar selalu terlihat dari blind spot alat berat.',
    ],
    konten:
      'Lingkungan kerja TPA Regional Sarbagita Suwung memiliki risiko majemuk: debu, gas metana, benda tajam, serta lalu lintas alat berat. Alat Pelindung Diri (APD) adalah benteng pertahanan terakhir. Pemeriksaan harian selama 2 menit sebelum memulai shift mampu menekan risiko kecelakaan kerja secara signifikan.',
  },
  {
    id: 'EDU-02',
    judul: 'Pengenalan Dini Bahaya Kebakaran & Titik Panas',
    kategori: 'Kebakaran',
    durasi: '12 Menit Baca',
    ringkasan: 'Mengenali tanda-tanda pembakaran spontan akibat gas metana serta langkah awal pencegahan di musim kemarau.',
    poinPenting: [
      'Waspadai asap putih tipis yang muncul tanpa sumber api terbuka — indikasi bara bawah permukaan.',
      'Bau menyengat disertai rasa panas ekstrem pada permukaan timbunan wajib segera dilaporkan.',
      'Dilarang keras merokok, menyalakan korek, atau membakar sampah di seluruh kawasan TPA.',
      'Prioritaskan penyiraman merata pada zona lereng selatan dan barat saat cuaca kering & berangin.',
    ],
    konten:
      'Kebakaran di TPA sering kali dimulai dari bawah permukaan (subsurface fire) akibat dekomposisi anaerobik yang menghasilkan panas dan gas metana. Deteksi dini melalui pemantauan visual serta laporan cepat dari petugas lapangan mencegah bara kecil meluas menjadi kebakaran besar.',
  },
  {
    id: 'EDU-03',
    judul: 'Keselamatan Operasi di Sekitar Alat Berat',
    kategori: 'Alat Berat',
    durasi: '8 Menit Baca',
    ringkasan: 'Memahami zona blind spot ekskavator & buldoser serta aturan komunikasi visual dengan operator.',
    poinPenting: [
      'Jaga jarak aman minimal 5–8 meter dari radius ayun (swing radius) ekskavator yang sedang bekerja.',
      'Lakukan kontak mata dengan operator atau beri isyarat tangan sebelum melintasi jalur alat berat.',
      'Jangan pernah berdiri tepat di belakang buldoser atau truk sampah yang bersiap mundur.',
      'Laporkan segera apabila alarm mundur atau lampu rotary unit tidak berfungsi.',
    ],
    konten:
      'Operator alat berat memiliki keterbatasan jarak pandang di sisi belakang dan samping kanan unit. Oleh sebab itu, disiplin jalur pejalan kaki, penggunaan rompi reflektif, serta peran spotter saat manuver mundur adalah kunci utama mencegah tabrakan.',
  },
  {
    id: 'EDU-04',
    judul: 'Pencegahan & Penanganan Paparan Asap',
    kategori: 'Kesehatan',
    durasi: '7 Menit Baca',
    ringkasan: 'Langkah menjaga kesehatan pernapasan dan hidrasi petugas saat menghadapi kepulan asap di area kerja.',
    poinPenting: [
      'Pantau arah angin sebelum menempatkan pos kerja atau jalur penyiraman.',
      'Terapkan rotasi kerja tiap 1,5–2 jam sekali bagi petugas yang berada dekat area berasap.',
      'Perbanyak konsumsi air minum bersih di ruang istirahat pos induk untuk mencegah dehidrasi.',
      'Segera lapor ke pos kesehatan jika mengalami pusing, sesak napas, mata perih, atau mual.',
    ],
    konten:
      'Asap hasil pembakaran sampah campuran mengandung partikulat halus (PM2.5) dan gas iritan. Dengan mengatur posisi upwind, mengenakan respirator yang tepat, dan beristirahat teratur, dampak buruk terhadap sistem pernapasan petugas dapat diminimalkan.',
  },
  {
    id: 'EDU-05',
    judul: 'Kesiapsiagaan & Simulasi Tanggap Darurat',
    kategori: 'Darurat',
    durasi: '15 Menit Baca',
    ringkasan: 'Ringkasan peran masing-masing tim (Pengawas, Operator, Kru Tangki Air, Petugas Lapangan) saat keadaan darurat.',
    poinPenting: [
      'Hafalkan jalur evakuasi utama dan lokasi Titik Kumpul di area Pos Induk.',
      'Simulasi tanggap darurat dilaksanakan secara berkala khususnya menjelang puncak musim kemarau.',
      'Pastikan daftar nomor darurat (Damkar Denpasar, BPBD Bali, IGD terdekat) terpasang di setiap pos.',
      'Setiap petugas wajib mengikuti evaluasi pasca-simulasi untuk memperbaiki kecepatan respons.',
    ],
    konten:
      'Keberhasilan penanganan insiden bergantung pada kecepatan koordinasi dan kejelasan peran. Melalui edukasi rutin dan simulasi lapangan, seluruh personel UPTD mampu bertindak tenang, terstruktur, dan aman saat menghadapi keadaan darurat nyata.',
  },
];

export const initialTrainings = [
  {
    id: 'TRN-01',
    tanggal: '2026-12-18',
    judul: 'Simulasi Tanggap Darurat Kebakaran Musim Kemarau',
    instruktur: 'BPBD Provinsi Bali & Tim K3L UPTD',
    peserta: '34 Petugas (Operator, Kru MTA, Pengawas)',
    lokasi: 'Zona Timbunan Selatan & Pos Induk',
    status: 'Selesai',
  },
  {
    id: 'TRN-02',
    tanggal: '2026-12-05',
    judul: 'Pelatihan Penggunaan APAR & Nozzle Kabut',
    instruktur: 'Dinas Damkar Kota Denpasar',
    peserta: '18 Petugas Lapangan & Teknisi',
    lokasi: 'Halaman Pool Alat Berat',
    status: 'Selesai',
  },
  {
    id: 'TRN-03',
    tanggal: '2026-11-21',
    judul: 'Safety Briefing: Blind Spot Alat Berat & Jalur Truk',
    instruktur: 'Ir. Ketut Santika',
    peserta: '26 Operator & Pemandu Jalur',
    lokasi: 'Area Jembatan Timbang',
    status: 'Selesai',
  },
  {
    id: 'TRN-04',
    tanggal: '2027-01-08',
    judul: 'Workshop Kepatuhan APD & Pencegahan Paparan Asap',
    instruktur: 'Tim K3L DKLH Provinsi Bali',
    peserta: 'Seluruh Petugas Shift Pagi & Siang',
    lokasi: 'Ruang Rapat UPTD Suwung',
    status: 'Terjadwal',
  },
];

export const initialSchedules = [
  {
    id: 'SCH-01',
    tanggal: '2026-12-30',
    jam: '08:00',
    kegiatan: 'Inspeksi Gabungan Mobil Tangki Air & Nozzle',
    lokasi: 'Pos Tanggap Darurat',
    jenis: 'Inspeksi',
  },
  {
    id: 'SCH-02',
    tanggal: '2027-01-03',
    jam: '09:00',
    kegiatan: 'Monitoring Suhu Lereng Zona Selatan',
    lokasi: 'Zona Timbunan Selatan',
    jenis: 'Monitoring',
  },
  {
    id: 'SCH-03',
    tanggal: '2027-01-08',
    jam: '08:30',
    kegiatan: 'Workshop Kepatuhan APD & Paparan Asap',
    lokasi: 'Ruang Rapat UPTD Suwung',
    jenis: 'Pelatihan',
  },
  {
    id: 'SCH-04',
    tanggal: '2027-01-15',
    jam: '07:30',
    kegiatan: 'Simulasi Tanggap Darurat Musim Kemarau Tahap II',
    lokasi: 'Zona Timbunan Barat & Pos Induk',
    jenis: 'Simulasi',
  },
];

export const initialNotifications = [
  {
    id: 'NOT-01',
    judul: 'Laporan Darurat: Titik Panas Baru',
    pesan: 'LAP-2026-001 di Zona Timbunan Selatan menunggu tindakan segera.',
    waktu: '15 menit lalu',
    tipe: 'darurat',
    dibaca: false,
  },
  {
    id: 'NOT-02',
    judul: 'Pengingat Inspeksi Alat',
    pesan: 'Inspeksi gabungan Mobil Tangki Air & Nozzle dijadwalkan besok pukul 08:00 WITA.',
    waktu: '2 jam lalu',
    tipe: 'jadwal',
    dibaca: false,
  },
  {
    id: 'NOT-03',
    judul: 'Stok APD Menipis',
    pesan: 'Masker/Respirator N95 (28 pcs) dan Sarung Tangan (22 psg) berada di bawah batas minimum.',
    waktu: '5 jam lalu',
    tipe: 'peringatan',
    dibaca: false,
  },
  {
    id: 'NOT-04',
    judul: 'Jadwal Pelatihan K3L',
    pesan: 'Workshop Kepatuhan APD & Pencegahan Paparan Asap pada 8 Jan 2027.',
    waktu: '1 hari lalu',
    tipe: 'info',
    dibaca: true,
  },
];
