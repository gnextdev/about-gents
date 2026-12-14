import { FaqCategory, OfficialPage } from './types';

export const faqCategories: FaqCategory[] = [
  {
    id: 'memulai-akun',
    title: '1. Memulai & Akun',
    items: [
      {
        id: 'siapa-pengguna',
        question: 'Siapa yang dapat menggunakan gents?',
        answer: [
          'Siapa pun yang berusia minimal 16 tahun (sesuai PP Nomor 17 Tahun 2025). Pengguna berusia 16–17 tahun wajib memperoleh persetujuan orang tua/wali.',
        ],
      },
      {
        id: 'mengatur-profil',
        question: 'Bagaimana cara mengatur profil saya?',
        answer: [
          'Buka menu akun di pojok kiri atas, pilih Profil → Edit Profil. Anda dapat mengatur foto profil, banner, nama, bio, minat, dan tautan media sosial. Bagikan hanya informasi yang nyaman ditampilkan ke publik.',
        ],
      },
      {
        id: 'perbedaan-untuk-anda-mengikuti',
        question: 'Apa perbedaan antara tab Untuk Anda (For You) dan Mengikuti (Following)?',
        answer: [
          'Tab Untuk Anda menampilkan rekomendasi unggahan relevan dari seluruh ekosistem, sedangkan tab Mengikuti hanya menampilkan unggahan dari akun atau Circle yang Anda ikuti.',
        ],
      },
      {
        id: 'beralih-akun-tampilan-gelap',
        question: 'Bagaimana cara beralih antar akun atau mengubah tampilan gelap?',
        answer: [
          'Gunakan pengalih akun di menu akun untuk berpindah antara akun pribadi dan akun organisasi. Untuk mengganti tema (Terang, Gelap, atau Default Sistem), buka menu Tampilan lalu simpan perubahan.',
        ],
      },
      {
        id: 'menonaktifkan-menghapus-akun',
        question: 'Bagaimana cara menonaktifkan atau menghapus akun?',
        answer: [
          'Buka Pengaturan → Akun, lalu pilih opsi penonaktifan atau penghapusan akun. Anda juga dapat menghubungi halo@gents.my.id dengan subjek [DUKUNGAN / AKUN].',
        ],
      },
    ],
  },
  {
    id: 'memposting-anonim',
    title: '2. Memposting di Gents & Fitur Anonim',
    items: [
      {
        id: 'cara-posting-feeds',
        question: 'Bagaimana cara membuat postingan di Feeds Gent?',
        answer: [
          'Pilih kolom "Ada apa?" di beranda, pilih lokasi unggahan (profil pribadi atau Circle), tulis pemikiran Anda (maks. 500 karakter), tambahkan gambar/GIF atau topik bila perlu, lalu klik Kirim.',
        ],
      },
      {
        id: 'perbedaan-upvote-suka',
        question: 'Apa perbedaan Upvote/Downvote dan Suka/Tidak Suka?',
        answer: [
          'Upvote/downvote memengaruhi peringkat visibilitas postingan di linimasa, sedangkan suka/tidak suka mencerminkan reaksi pembaca dan memengaruhi Skor Reputasi penulis.',
        ],
      },
      {
        id: 'posting-anonim',
        question: 'Bagaimana cara memposting secara anonim?',
        answer: [
          'Aktifkan opsi Posting sebagai anonim sebelum mengirim unggahan atau komentar. Profil Anda akan disembunyikan dari pengguna lain, namun pengelola tetap mencatat identitas akun untuk penegakan aturan dan kepatuhan hukum.',
          'Catatan: Artikel News tidak dapat diterbitkan secara anonim, dan reaksi pada postingan anonim tidak memengaruhi Skor Reputasi.',
        ],
      },
    ],
  },
  {
    id: 'menulis-news',
    title: '3. Menulis untuk News',
    items: [
      {
        id: 'cara-menulis-news',
        question: 'Bagaimana cara menulis artikel di layanan News?',
        answer: [
          'Buka bagian News → Mulai menulis, pilih kategori dan jenis cerita, tambahkan gambar sampul serta judul (maks. 255 karakter), lalu tulis artikel Anda. Anda dapat menyimpan draf atau langsung mempublikasikannya.',
        ],
      },
      {
        id: 'wajib-diperhatikan-menulis',
        question: 'Apa yang wajib diperhatikan saat menulis?',
        answer: [
          'Berpeganglah pada fakta yang dapat dibuktikan, bedakan fakta dan opini, cantumkan sumber foto/kutipan, dan jangan pernah mengungkap identitas anak korban, saksi, maupun tersangka.',
        ],
      },
      {
        id: 'performa-artikel',
        question: 'Bagaimana cara melihat performa artikel saya?',
        answer: [
          'Buka artikel yang telah terbit dan gulir ke bagian Analisis Pemilik untuk melihat jumlah tayangan, pembaca unik, dan waktu baca secara pribadi.',
        ],
      },
    ],
  },
  {
    id: 'circle-reputasi',
    title: '4. Circle & Skor Reputasi',
    items: [
      {
        id: 'apa-itu-circle',
        question: 'Apa itu Circle dan bagaimana cara bergabung?',
        answer: [
          'Circle adalah komunitas publik berbasis topik—baik Circle bawaan sistem maupun Circle yang dibuat pengguna. Pilih Lihat semua atau Cari Circle, lalu klik Gabung. Anda juga dapat membuat Circle baru melalui menu Buat Circle.',
        ],
      },
      {
        id: 'apa-itu-skor-reputasi',
        question: 'Apa itu Skor Reputasi?',
        answer: [
          'Lencana di samping nama pengguna yang mencerminkan respons komunitas terhadap unggahan, komentar, dan artikel Anda dari waktu ke waktu (terdiri dari 15 tingkatan positif dan 15 tingkatan negatif; akun baru berstatus TBD hingga mencapai batas aktivitas awal). Skor Reputasi adalah sinyal komunitas, bukan jaminan kebenaran fakta.',
        ],
      },
    ],
  },
  {
    id: 'message-pengguna-sekitar',
    title: '5. Message & Pengguna Sekitar',
    items: [
      {
        id: 'message-pribadi',
        question: 'Apakah pesan di fitur Message bersifat pribadi?',
        answer: [
          'Ya. Message menggunakan enkripsi ujung-ke-ujung (end-to-end encryption) sehingga hanya Anda dan lawan bicara yang dapat membacanya. Jika muncul pesan gangguan inisialisasi di peramban, pastikan Anda tidak membuka gents melalui mode penyamaran (incognito), segarkan halaman, atau perbarui peramban Anda.',
        ],
      },
      {
        id: 'cara-kerja-pengguna-sekitar',
        question: 'Bagaimana cara kerja fitur Pengguna Sekitar?',
        answer: [
          'Fitur ini memungkinkan Anda menemukan pengguna gents di area terdekat berdasarkan jangkauan lokasi apabila Anda mengaktifkannya. Demi privasi, Anda dapat mengatur atau menonaktifkan visibilitas lokasi kapan saja di pengaturan privasi.',
        ],
      },
    ],
  },
  {
    id: 'berlangganan-gentsight-gentspay',
    title: '6. Berlangganan, Gentsight & gentsPay',
    items: [
      {
        id: 'kreator-pendapatan',
        question: 'Bagaimana cara kreator menghasilkan pendapatan dan pembaca berlangganan?',
        answer: [
          'Kreator dapat menjual konten eksklusif melalui layanan Berlangganan serta menjalin kolaborasi kampanye bersama UMKM dan brand melalui Gentsight. Pembaca dapat berlangganan paket kreator langsung dari halaman profil atau paket terkait.',
        ],
      },
      {
        id: 'cara-pakai-gentspay',
        question: 'Bagaimana cara menggunakan saldo gentsPay?',
        answer: [
          'Anda dapat mengisi dan menggunakan saldo gentsPay untuk pembayaran paket berlangganan dan layanan internal ekosistem gents. Riwayat transaksi tercatat lengkap di akun Anda. Jika saldo atau transaksi terkendala, hubungi halo@gents.my.id ([DUKUNGAN / AKUN]) dengan menyertakan ID akun dan bukti transaksi.',
        ],
      },
    ],
  },
  {
    id: 'keamanan-pelaporan-privasi',
    title: '7. Keamanan, Pelaporan & Privasi',
    items: [
      {
        id: 'cara-melaporkan',
        question: 'Bagaimana cara melaporkan postingan, Circle, artikel, atau pesan yang melanggar aturan?',
        answer: [
          'Untuk postingan/Circle, klik ikon ⋯ → Laporkan postingan atau Laporkan Circle. Untuk artikel, profil, komentar, atau tangkapan layar teks pesan Message yang melanggar aturan, kirim email ke halo@gents.my.id ([PENGADUAN / SENGKETA]) dengan tautan atau nama pengguna terkait. Identitas pelapor dirahasiakan.',
        ],
      },
      {
        id: 'ancaman-anak-ncii',
        question: 'Apa yang harus dilakukan jika melihat ancaman terhadap anak atau pemerasan gambar intim?',
        answer: [
          'Jika ada bahaya langsung, hubungi polisi (110/112). Blokir pelaku, simpan tautan/nama pengguna (jangan pernah mengunduh atau mengambil tangkapan layar CSAM), dan laporkan segera ke halo@gents.my.id dengan subjek [KESELAMATAN ANAK] atau hubungi SAPA 129 (telepon 129 / WhatsApp 08111-129-129).',
        ],
      },
    ],
  },
];

export const emailSubjectGuides = [
  {
    tag: '[REDAKSI]',
    description:
      'Rilis pers, usulan liputan, klarifikasi, koreksi berita, atau pengajuan hak jawab.',
  },
  {
    tag: '[KEMITRAAN / IKLAN]',
    description:
      'Kerja sama brand, advertorial, kolaborasi kampanye, serta layanan Gentsight (Dukungan UMKM).',
  },
  {
    tag: '[DUKUNGAN / AKUN]',
    description:
      'Bantuan teknis akun, status paket Berlangganan, banding moderasi, atau kendala transaksi dan saldo gentsPay.',
  },
  {
    tag: '[PENGADUAN / SENGKETA]',
    description:
      'Pelaporan konten melanggar aturan, keberatan hak cipta/HAKI, atau penyelesaian sengketa.',
  },
  {
    tag: '[PRIVASI]',
    description:
      'Permintaan akses, pembaruan, pembatasan, atau penghapusan data pribadi sesuai UU PDP.',
  },
  {
    tag: '[KESELAMATAN ANAK]',
    description:
      'Laporan prioritas terkait keselamatan anak dan pelanggaran CSAE/CSAM.',
  },
  {
    tag: '[KARIR]',
    description: 'Lamaran kerja, program magang, atau pengajuan portofolio talenta.',
  },
];

export const careerFields = [
  {
    title: 'Editorial & Kurasi Konten',
    description:
      'Penulis, jurnalis, editor, dan periset topik berita positif, budaya, teknologi, sains, serta potensi Nusantara.',
  },
  {
    title: 'Multimedia & Kreatif Visual',
    description:
      'Desainer grafis, videografer, dan kreator konten visual modern.',
  },
  {
    title: 'Komunitas & Kemitraan Kreator',
    description:
      'Pengelolaan komunitas Circle, hubungan kreator/KOL (Gentsight), serta pengembangan kerja sama brand dan UMKM.',
  },
  {
    title: 'Produk & Pengembangan Platform',
    description:
      'Web/Mobile Developer, UI/UX Designer, Quality Assurance, dan operasional ekosistem digital.',
  },
];

export const pagesPart3: OfficialPage[] = [
  {
    number: 17,
    slug: '/bantuan',
    aliases: ['/pusat-bantuan'],
    category: 'Dukungan & Perusahaan',
    navTitle: 'Pusat Bantuan (FAQ)',
    title: 'Pusat Bantuan gents',
    subtitle:
      'Panduan praktis seputar akun, pembuatan konten, fitur interaksi, layanan transaksi, hingga keamanan pengguna.',
    specialView: 'faq',
    sections: [],
  },
  {
    number: 18,
    slug: '/kontak-kami',
    category: 'Dukungan & Perusahaan',
    navTitle: 'Kontak Kami',
    title: 'Kontak Kami',
    subtitle:
      'Jalur komunikasi resmi bagi pembaca, komunitas, kreator, narasumber, dan mitra usaha bersama tim gents dan GBI Corp.',
    specialView: 'contact',
    sections: [
      {
        id: 'saluran-resmi',
        title: 'Saluran Resmi',
        blocks: [
          {
            type: 'key-value',
            rows: [
              { label: 'Email Utama', value: 'halo@gents.my.id' },
              { label: 'WhatsApp Resmi', value: '0858 5248 8293' },
              { label: 'Situs Platform', value: 'https://gents.my.id' },
            ],
          },
        ],
      },
      {
        id: 'panduan-subjek-email',
        title: 'Panduan Subjek Email',
        blocks: [
          {
            type: 'paragraph',
            text: 'Agar pesan Anda segera diteruskan ke tim yang tepat, mohon cantumkan salah satu kategori berikut pada subjek email Anda:',
          },
          {
            type: 'list',
            items: emailSubjectGuides.map((g) => ({
              lead: g.tag,
              text: g.description,
            })),
          },
        ],
      },
    ],
  },
  {
    number: 19,
    slug: '/karir',
    category: 'Dukungan & Perusahaan',
    navTitle: 'Karir',
    title: 'Karir di gents',
    subtitle:
      'Bergabung bersama GBI Corp membangun ekosistem informasi positif, ruang interaksi komunitas, dan kolaborasi kreator untuk Indonesia.',
    specialView: 'career',
    sections: [
      {
        id: 'misi-tim',
        title: 'Membangun Ekosistem Digital untuk Generasi Z',
        blocks: [
          {
            type: 'paragraph',
            text: 'Kami di GBI Corp membangun gents (gents.my.id) sebagai ekosistem informasi positif, ruang interaksi komunitas, dan kolaborasi kreator untuk Indonesia—terutama Generasi Z. Jika Anda memiliki semangat bertumbuh, ketelitian kerja, serta ketertarikan pada industri media digital dan produk teknologi, mari bergabung bersama kami.',
          },
        ],
      },
      {
        id: 'bidang-peluang',
        title: 'Bidang & Peluang Kontribusi',
        blocks: [
          {
            type: 'list',
            items: careerFields.map((f) => ({
              lead: f.title,
              text: f.description,
            })),
          },
        ],
      },
      {
        id: 'cara-melamar',
        title: 'Cara Melamar',
        blocks: [
          {
            type: 'paragraph',
            text: 'Kirimkan CV, ringkasan pengalaman, serta tautan portofolio atau contoh karya terbaik Anda ke halo@gents.my.id dengan format subjek email: [KARIR - Bidang yang Diminati] Nama Lengkap.',
          },
          {
            type: 'paragraph',
            text: 'Tim rekrutmen kami akan meninjau setiap aplikasi yang masuk dan menghubungi kandidat yang sesuai dengan kebutuhan posisi yang sedang dibuka.',
          },
        ],
      },
    ],
  },
  {
    number: 20,
    slug: '/catatan-rilis',
    category: 'Dukungan & Perusahaan',
    navTitle: 'Catatan Rilis',
    title: 'Catatan Rilis gents',
    subtitle:
      'Dokumentasi pembaruan fitur, peningkatan keamanan, perbaikan sistem, serta pengembangan ekosistem platform gents (gents.my.id) secara berkala.',
    lastUpdated: '14 Desember 2026',
    specialView: 'release',
    sections: [
      {
        id: 'versi-1-0-0',
        title: 'Versi 1.0.0 — Peluncuran Ekosistem Terpadu & Pembaruan Kepatuhan (14 Desember 2026)',
        blocks: [
          {
            type: 'subheading',
            text: 'Fitur Baru & Ekosistem',
          },
          {
            type: 'list',
            items: [
              {
                text: 'Peluncuran integrasi terpadu News, Gents (Feeds Gent), Circle, Message, dan UGC dalam satu akun gents.my.id.',
              },
              {
                text: 'Penambahan fitur Pengguna Sekitar untuk menjalin koneksi komunitas berbasis jangkauan area dengan kontrol privasi pengguna.',
              },
              {
                text: 'Rilis layanan monetisasi dan dukungan usaha: Berlangganan (konten eksklusif kreator), Gentsight (kolaborasi UMKM & KOL), dan dompet saldo internal gentsPay.',
              },
            ],
          },
          {
            type: 'subheading',
            text: 'Keamanan, Privasi & Kepatuhan Hukum',
          },
          {
            type: 'list',
            items: [
              {
                text: 'Penerapan verifikasi batas usia minimum 16 tahun serta perlindungan khusus pengguna remaja (16–17 tahun) sesuai PP Nomor 17 Tahun 2025 (PP Tunas) dan Permenkomdigi Nomor 9 Tahun 2026.',
              },
              {
                text: 'Penerapan enkripsi ujung-ke-ujung (end-to-end encryption) pada layanan pesan singkat Message.',
              },
              {
                text: 'Penyelarasan penuh Syarat dan Ketentuan, Kebijakan Privasi, Kebijakan Cookie, Pedoman Media Siber, serta Standar Keselamatan Anak sesuai UU PDP No. 27 Tahun 2022 dan regulasi Indonesia yang berlaku.',
              },
            ],
          },
          {
            type: 'subheading',
            text: 'Perbaikan & Peningkatan',
          },
          {
            type: 'list',
            items: [
              {
                text: 'Penambahan fitur Analisis Pemilik pada artikel News untuk memantau tayangan, pembaca unik, dan waktu baca.',
              },
              {
                text: 'Penyempurnaan alur pelaporan konten (Laporkan postingan & Laporkan Circle) serta sistem Skor Reputasi komunitas.',
              },
            ],
          },
        ],
      },
    ],
  },
];
