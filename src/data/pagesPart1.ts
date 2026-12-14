import { OfficialPage } from './types';

export const pagesPart1: OfficialPage[] = [
  {
    number: 1,
    slug: '/tentang',
    category: 'Ekosistem',
    navTitle: 'Tentang Kami',
    title: 'Tentang gents',
    subtitle:
      'Platform digital social-news terpadu oleh GBI Corp yang menyatukan berita, interaksi komunitas, ekosistem kreator, dan transaksi digital.',
    sections: [
      {
        id: 'apa-itu-gents',
        title: 'Apa itu gents?',
        blocks: [
          {
            type: 'paragraph',
            text: 'gents (gents.my.id) adalah platform digital social-news terpadu yang menjadi wadah bagi siapa saja untuk membaca, menulis, dan mendiskusikan berita, sekaligus menyatukan artikel berita, ruang interaksi sosial, ekosistem kreator, dan layanan transaksi digital dalam satu alur pengalaman yang modern dan saling terhubung.',
          },
          {
            type: 'paragraph',
            text: 'Anda tidak perlu memiliki latar belakang jurnalistik untuk menerbitkan konten di gents. Namun, setiap pengguna wajib menyajikan informasi secara akurat dan bertanggung jawab atas setiap unggahannya. Kami percaya informasi yang jernih serta ruang diskusi yang sehat membantu masyarakat memahami realitas dengan lebih utuh sekaligus membuka peluang kolaborasi nyata.',
          },
        ],
      },
      {
        id: 'nilai-utama',
        title: 'Nilai Utama Kami (G-E-N-T-S)',
        blocks: [
          {
            type: 'list',
            items: [
              {
                lead: 'G — Gagasan Konstruktif',
                text: 'Menyajikan berita, ide, dan wawasan yang relevan serta membangun optimisme tanpa mengabaikan fakta.',
              },
              {
                lead: 'E — Edukatif',
                text: 'Mendorong pemahaman yang jernih, literasi informasi yang sehat, serta ruang diskusi publik yang bermakna.',
              },
              {
                lead: 'N — Normatif',
                text: 'Menjunjung tinggi etika, standar profesional, serta kepatuhan terhadap norma dan hukum yang berlaku.',
              },
              {
                lead: 'T — Transparansi',
                text: 'Menjaga kejelasan standar etika pemberitaan, penandaan konten buatan pengguna (UGC), tata kelola data, dan keterbukaan komunikasi.',
              },
              {
                lead: 'S — Sinergi',
                text: 'Mempertemukan pembaca, komunitas, kreator, dan pelaku usaha melalui layanan dukungan UMKM dalam satu ekosistem yang saling menguatkan.',
              },
            ],
          },
        ],
      },
      {
        id: 'pilar-utama-platform',
        title: 'Pilar Utama Platform',
        blocks: [
          {
            type: 'paragraph',
            text: 'gents beroperasi melalui integrasi layanan berikut dalam satu akun terpadu:',
          },
          {
            type: 'ordered-list',
            items: [
              {
                lead: 'News',
                text: 'Layanan berita dan wawasan terkurasi.',
                linkSlug: '/news',
                linkLabel: 'Pelajari News',
              },
              {
                lead: 'Gents',
                text: 'Layanan interaksi sosial melalui Feeds Gent.',
                linkSlug: '/gents',
                linkLabel: 'Pelajari Gents',
              },
              {
                lead: 'Circle',
                text: 'Ruang komunitas daring berbasis minat atau topik tertentu.',
                linkSlug: '/gents',
                linkLabel: 'Pelajari Circle',
              },
              {
                lead: 'Message',
                text: 'Layanan pesan singkat dan komunikasi langsung antar-pengguna.',
                linkSlug: '/gents',
                linkLabel: 'Pelajari Message',
              },
              {
                lead: 'Pengguna Sekitar',
                text: 'Fitur pencarian dan penemuan pengguna gents di area sekitar berbasis jangkauan lokasi.',
                linkSlug: '/gents',
                linkLabel: 'Detail Fitur',
              },
              {
                lead: 'Berlangganan',
                text: 'Fasilitas penjualan konten eksklusif bagi kreator serta akses fitur tambahan.',
                linkSlug: '/berlangganan',
                linkLabel: 'Pelajari Berlangganan',
              },
              {
                lead: 'Gentsight',
                text: 'Layanan dukungan UMKM yang menghubungkan kreator/KOL dengan brand, komunitas, dan pelaku usaha.',
                linkSlug: '/gentsight',
                linkLabel: 'Pelajari Gentsight',
              },
              {
                lead: 'gentsPay',
                text: 'Layanan dompet saldo dan transaksi keuangan internal pengguna gents.',
                linkSlug: '/gentspay',
                linkLabel: 'Pelajari gentsPay',
              },
              {
                lead: 'UGC (User-Generated Content)',
                text: 'Layanan publikasi terbuka yang dibuat secara mandiri oleh pengguna.',
                linkSlug: '/pedoman-media-siber',
                linkLabel: 'Pedoman UGC',
              },
            ],
          },
        ],
      },
      {
        id: 'siapa-kami',
        title: 'Siapa Kami',
        blocks: [
          {
            type: 'paragraph',
            text: 'gents dibangun dan dikelola oleh GBI Corp, perusahaan media-teknologi Indonesia yang berfokus pada budaya dan percakapan penting bagi Generasi Z. GBI Corp mengelola empat pilar bisnis utama:',
          },
          {
            type: 'list',
            items: [
              {
                lead: 'Media',
                text: 'Mengelola 4 merek media digital.',
              },
              {
                lead: 'Jobs Portal',
                text: 'Portal informasi lowongan pekerjaan melalui merek lokercom.',
              },
              {
                lead: 'Agency',
                text: 'Layanan periklanan dan dukungan pemasaran bagi pelaku usaha.',
              },
              {
                lead: 'Teknologi',
                text: 'Unit pengembangan produk digital yang mengelola platform gents.',
              },
            ],
          },
        ],
      },
      {
        id: 'jelajahi-lebih-lanjut',
        title: 'Jelajahi Lebih Lanjut',
        blocks: [
          {
            type: 'paragraph',
            text: 'Kenali struktur pengelola kami, standar kerja jurnalistik, jalur korespondensi, serta peluang bergabung bersama tim kami:',
          },
          {
            type: 'link-grid',
            items: [
              {
                label: 'Susunan Redaksi',
                description: 'Struktur pengelolaan editorial & operasional gents',
                slug: '/susunan-redaksi',
              },
              {
                label: 'Pedoman Media Siber',
                description: 'Standar kerja jurnalistik, verifikasi & hak jawab',
                slug: '/pedoman-media-siber',
              },
              {
                label: 'Kontak Kami',
                description: 'Jalur korespondensi resmi & panduan subjek email',
                slug: '/kontak-kami',
              },
              {
                label: 'Karir',
                description: 'Peluang bergabung bersama tim GBI Corp & gents',
                slug: '/karir',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 2,
    slug: '/platform',
    aliases: ['/platform-kami'],
    category: 'Ekosistem',
    navTitle: 'Platform & Fitur',
    title: 'Platform & Fitur Ekosistem gents',
    subtitle:
      'Dirancang agar pembaca, komunitas, kreator, dan mitra usaha terhubung dalam satu ekosistem tanpa berpindah platform.',
    sections: [
      {
        id: 'ringkasan-ekosistem',
        title: 'Satu Akun, Ekosistem Terpadu',
        blocks: [
          {
            type: 'paragraph',
            text: 'Ekosistem gents (gents.my.id) dirancang agar pembaca, komunitas, kreator, dan mitra usaha tidak perlu berpindah-pindah tempat untuk membaca berita, berdiskusi, berkolaborasi, hingga bertransaksi.',
          },
        ],
      },
      {
        id: 'fitur-komponen-utama',
        title: 'Fitur & Komponen Utama',
        blocks: [
          {
            type: 'list',
            items: [
              {
                lead: 'News (Layanan Berita)',
                text: 'Menyajikan liputan terkini, wawasan konstruktif, serta pembaruan seputar teknologi, budaya, sains, dan isu publik dalam format yang jernih dan terhubung langsung ke diskusi komunitas.',
                linkSlug: '/news',
                linkLabel: 'Buka halaman News',
              },
              {
                lead: 'Gents & Circle (Interaksi Sosial & Komunitas)',
                text: 'Gents hadir sebagai ruang interaksi sosial umum melalui Feeds Gent, sedangkan Circle menyediakan ruang komunitas berbasis minat, hobi, atau topik spesifik agar percakapan berjalan lebih terarah.',
                linkSlug: '/gents',
                linkLabel: 'Buka halaman Gents & Circle',
              },
              {
                lead: 'Message (Layanan Pesan Singkat)',
                text: 'Sarana obrolan pribadi terenkripsi ujung-ke-ujung (end-to-end encrypted) untuk berjejaring dan berkolaborasi antar-pengguna.',
              },
              {
                lead: 'Pengguna Sekitar',
                text: 'Fitur penemuan berbasis jangkauan untuk mencari dan terhubung dengan pengguna gents lain di sekitar lokasi Anda (dengan kontrol privasi penuh).',
              },
              {
                lead: 'Berlangganan (Monetisasi Kreator)',
                text: 'Memungkinkan kreator menyediakan dan menjual konten eksklusif secara langsung kepada pengikut serta pendukungnya.',
                linkSlug: '/berlangganan',
                linkLabel: 'Buka halaman Berlangganan',
              },
              {
                lead: 'Gentsight (Layanan Dukungan UMKM)',
                text: 'Menghubungkan kreator konten dan Key Opinion Leader (KOL) dengan brand, UMKM, dan komunitas untuk kolaborasi kampanye yang terukur.',
                linkSlug: '/gentsight',
                linkLabel: 'Buka halaman Gentsight',
              },
              {
                lead: 'gentsPay (Layanan Keuangan Pengguna)',
                text: 'Memudahkan pengelolaan saldo, pembayaran konten berlangganan, dan transaksi internal ekosistem secara praktis serta tercatat transparan.',
                linkSlug: '/gentspay',
                linkLabel: 'Buka halaman gentsPay',
              },
              {
                lead: 'UGC (User-Generated Content)',
                text: 'Layanan publikasi terbuka bagi pengguna untuk membagikan tulisan, opini, dan karya secara mandiri, dengan keterangan bahwa materi UGC tidak diverifikasi faktual oleh redaksi dan tunduk pada ketentuan hukum serta etika platform.',
              },
            ],
          },
        ],
      },
      {
        id: 'untuk-siapa',
        title: 'Untuk Siapa gents Dirancang?',
        blocks: [
          {
            type: 'list',
            items: [
              {
                lead: 'Pembaca & Komunitas',
                text: 'Yang menginginkan informasi tepercaya sekaligus ruang diskusi publik yang sehat dan relevan.',
              },
              {
                lead: 'Kreator & KOL',
                text: 'Yang ingin membangun audiens, memonetisasi konten eksklusif, serta mengelola portofolio kolaborasi.',
              },
              {
                lead: 'Brand, UMKM & Mitra',
                text: 'Yang ingin menjangkau audiens Generasi Z dan komunitas lokal melalui kampanye digital yang otentik dan terukur.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 3,
    slug: '/news',
    category: 'Layanan',
    navTitle: 'Layanan News',
    title: 'News (Layanan Berita gents)',
    subtitle:
      'Informasi terkini, liputan potensi daerah, inovasi lokal, sains, budaya, dan perkembangan Nusantara dalam format yang ringkas dan jernih.',
    sections: [
      {
        id: 'pengantar-news',
        title: 'Informasi Ringkas, Jernih & Terhubung',
        blocks: [
          {
            type: 'paragraph',
            text: 'Layanan News di platform gents (gents.my.id) menghadirkan informasi terkini, liputan potensi daerah, inovasi lokal, sains, budaya, dan perkembangan Nusantara dalam format yang ringkas, jernih, dan mudah diikuti.',
          },
        ],
      },
      {
        id: 'temukan-di-news',
        title: 'Apa yang Anda Temukan di Layanan News?',
        blocks: [
          {
            type: 'list',
            items: [
              {
                lead: 'Kabar Pilihan & Liputan Nusantara',
                text: 'Sorotan kisah inspiratif, prestasi anak bangsa, serta perkembangan positif dari berbagai daerah di Indonesia.',
              },
              {
                lead: 'Rubrik Edukasi & Wawasan',
                text: 'Ulasan sejarah, teknologi, budaya, dan topik relevan yang memperkaya perspektif pembaca.',
              },
              {
                lead: 'Sajian Visual & Multimedia',
                text: 'Pengalaman membaca mendalam yang dilengkapi penyajian visual interaktif.',
              },
              {
                lead: 'Terhubung ke Percakapan',
                text: 'Setiap topik berita dapat menjadi pemantik diskusi sehat bersama pembaca lain di ruang interaksi gents dan Circle.',
              },
            ],
          },
        ],
      },
      {
        id: 'standar-penyajian',
        title: 'Standar Penyajian & Partisipasi Warga',
        blocks: [
          {
            type: 'paragraph',
            text: 'Produk jurnalistik yang diterbitkan oleh tim redaksi disusun mengacu pada Pedoman Media Siber. Selain liputan redaksi, kanal News juga menyediakan ruang partisipasi publik berbasis UGC (User-Generated Content) yang ditandai secara jelas sebagai tulisan anggota/kontributor dan tidak melalui proses verifikasi faktual redaksi.',
          },
          {
            type: 'link-grid',
            items: [
              {
                label: 'Pedoman Media Siber',
                description: 'Acuan kerja editorial, verifikasi fakta, ralat, dan hak jawab',
                slug: '/pedoman-media-siber',
              },
              {
                label: 'Susunan Redaksi',
                description: 'Pengelola editorial dan kontak resmi redaksi gents',
                slug: '/susunan-redaksi',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 4,
    slug: '/gents',
    category: 'Layanan',
    navTitle: 'Gents & Circle',
    title: 'Gents & Circle (Layanan Interaksi Sosial & Komunitas)',
    subtitle:
      'Ruang interaksi sosial yang mempertemukan pembaca, komunitas, dan kreator dalam percakapan aktif, terbuka, dan bermakna.',
    sections: [
      {
        id: 'pengantar-gents',
        title: 'Ruang Sosial Terbuka & Komunitas Terfokus',
        blocks: [
          {
            type: 'paragraph',
            text: 'Gents adalah ruang interaksi sosial di dalam gents.my.id yang mempertemukan pembaca, komunitas, dan kreator dalam percakapan yang aktif, terbuka, dan bermakna.',
          },
        ],
      },
      {
        id: 'fitur-interaksi-utama',
        title: 'Fitur Interaksi Utama',
        blocks: [
          {
            type: 'list',
            items: [
              {
                lead: 'Feeds Gent',
                text: 'Alur pembaruan tempat pengguna membagikan pemikiran, tautan menarik, gambar, pembaruan aktivitas, serta menanggapi topik terkini.',
              },
              {
                lead: 'Circle (Komunitas Online)',
                text: 'Ruang komunitas berbasis minat, hobi, profesi, atau isu tertentu—terdiri dari Circle bawaan sistem maupun Circle publik yang dibuat oleh anggota—sehingga diskusi lebih terfokus.',
              },
              {
                lead: 'Message & Pengguna Sekitar',
                text: 'Sarana pesan singkat pribadi antar-pengguna serta penemuan jejaring komunitas di sekitar lokasi Anda.',
              },
              {
                lead: 'Skor Reputasi & Umpan Balik',
                text: 'Sistem suara (upvote/downvote) dan reaksi (suka/tidak suka) sebagai sinyal keterlibatan komunitas terhadap kontribusi pengguna.',
              },
            ],
          },
        ],
      },
      {
        id: 'ugc-etika-komunitas',
        title: 'Ruang Sosial Berbasis UGC & Etika Komunitas',
        blocks: [
          {
            type: 'callout',
            title: 'Keterangan Konten Buatan Pengguna (UGC)',
            text: 'Seluruh unggahan dan percakapan di dalam Gents dan Circle merupakan UGC (Layanan Publikasi Terbuka) yang tidak diverifikasi oleh pengelola dan menjadi tanggung jawab masing-masing pengunggah. Kami mendorong interaksi yang saling menghargai, konstruktif, serta bebas dari hoaks, perundungan, spam, penipuan, dan pelanggaran Syarat dan Ketentuan Layanan.',
          },
          {
            type: 'link-grid',
            items: [
              {
                label: 'Syarat & Ketentuan Layanan',
                description: 'Aturan penggunaan Feeds Gent, Circle, anonim, dan Message',
                slug: '/syarat-ketentuan',
              },
              {
                label: 'Pusat Bantuan (FAQ)',
                description: 'Panduan memposting, skor reputasi, dan fitur Pengguna Sekitar',
                slug: '/bantuan',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 5,
    slug: '/berlangganan',
    category: 'Layanan',
    navTitle: 'Berlangganan',
    title: 'Layanan Berlangganan gents',
    subtitle:
      'Fasilitas penjualan konten eksklusif bagi kreator sekaligus akses keanggotaan tambahan bagi pembaca dan komunitas.',
    sections: [
      {
        id: 'pengantar-berlangganan',
        title: 'Dukungan Berkelanjutan untuk Kreator Lokal',
        blocks: [
          {
            type: 'paragraph',
            text: 'Layanan Berlangganan adalah fasilitas penjualan konten eksklusif bagi kreator sekaligus akses keanggotaan tambahan bagi pembaca dan komunitas untuk mendukung keberlanjutan ekosistem gents (gents.my.id).',
          },
        ],
      },
      {
        id: 'manfaat-berlangganan',
        title: 'Manfaat Berlangganan',
        blocks: [
          {
            type: 'list',
            items: [
              {
                lead: 'Akses Konten & Fitur Eksklusif',
                text: 'Mendapatkan akses ke tulisan, karya, atau ruang komunitas eksklusif kreator sesuai tingkat paket yang dipilih.',
              },
              {
                lead: 'Dukungan Langsung ke Kreator Lokal',
                text: 'Berkontribusi langsung terhadap kemandirian kreator dan pertumbuhan ruang informasi positif di Indonesia.',
              },
              {
                lead: 'Pengelolaan Mudah',
                text: 'Status keanggotaan, riwayat pembayaran, dan masa berlaku paket dapat dipantau langsung melalui pengaturan akun gents Anda.',
              },
            ],
          },
        ],
      },
      {
        id: 'alur-aktivasi',
        title: 'Alur Aktivasi & Ketentuan Umum',
        blocks: [
          {
            type: 'ordered-list',
            items: [
              {
                text: 'Masuk ke akun gents (gents.my.id) dan pilih kreator atau paket langganan yang tersedia.',
              },
              {
                text: 'Selesaikan pembayaran menggunakan metode yang didukung, termasuk saldo gentsPay.',
              },
              {
                text: 'Status langganan aktif secara otomatis setelah sistem mengonfirmasi pembayaran.',
              },
              {
                text: 'Ketentuan masa berlaku, perpanjangan, pembatalan, dan pengembalian dana mengikuti Syarat dan Ketentuan Layanan serta informasi pada halaman checkout masing-masing paket. Jika mengalami kendala aktivasi, hubungi halo@gents.my.id dengan subjek [DUKUNGAN / AKUN] beserta bukti transaksi.',
              },
            ],
          },
          {
            type: 'link-grid',
            items: [
              {
                label: 'Layanan gentsPay',
                description: 'Informasi dompet saldo dan riwayat transaksi',
                slug: '/gentspay',
              },
              {
                label: 'Kontak Dukungan',
                description: 'Bantuan aktivasi dan kendala langganan',
                slug: '/kontak-kami',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 6,
    slug: '/gentsight',
    category: 'Layanan',
    navTitle: 'Gentsight',
    title: 'Gentsight (Layanan Dukungan UMKM & Kolaborasi Kreator)',
    subtitle:
      'Menghubungkan kreator konten dan Key Opinion Leader (KOL) dengan pelaku UMKM, brand, serta komunitas untuk kolaborasi kampanye.',
    sections: [
      {
        id: 'pengantar-gentsight',
        title: 'Kolaborasi Terukur untuk Kreator & UMKM',
        blocks: [
          {
            type: 'paragraph',
            text: 'Gentsight adalah ruang layanan di dalam ekosistem gents (gents.my.id) yang menghubungkan kreator konten dan Key Opinion Leader (KOL) dengan pelaku UMKM, brand, serta komunitas untuk membangun visibilitas dan kolaborasi kampanye.',
          },
        ],
      },
      {
        id: 'manfaat-kreator-kol',
        title: 'Manfaat Bagi Kreator & KOL',
        blocks: [
          {
            type: 'list',
            items: [
              {
                text: 'Memperluas jangkauan karya kepada audiens yang tertarik pada konten positif, gaya hidup, edukasi, budaya, dan perkembangan lokal.',
              },
              {
                text: 'Membuka peluang kerja sama kampanye berbayar, publikasi kolaboratif, maupun program kemitraan ekosistem yang transparan.',
              },
            ],
          },
        ],
      },
      {
        id: 'manfaat-brand-umkm',
        title: 'Manfaat Bagi Brand, UMKM & Mitra',
        blocks: [
          {
            type: 'list',
            items: [
              {
                text: 'Menemukan kreator atau KOL yang relevan dengan karakter audiens dan tujuan kampanye usaha.',
              },
              {
                text: 'Mengintegrasikan pesan kampanye ke dalam alur komunitas dan konten secara alami serta terukur.',
              },
            ],
          },
        ],
      },
      {
        id: 'transparansi-kolaborasi',
        title: 'Transparansi Konten Kolaborasi',
        blocks: [
          {
            type: 'callout',
            title: 'Standar Penandaan Komersial',
            text: 'Setiap kerja sama promosi, endorsement, atau konten bersponsor yang dijalankan melalui Gentsight wajib mematuhi Syarat dan Ketentuan Layanan, menjaga orisinalitas karya, serta mencantumkan penandaan komersial/bersponsor yang jelas sesuai Pedoman Media Siber.',
          },
          {
            type: 'link-grid',
            items: [
              {
                label: 'Ajukan Kemitraan Gentsight',
                description: 'Gunakan subjek [KEMITRAAN / IKLAN] via halaman Kontak Kami',
                slug: '/kontak-kami',
              },
              {
                label: 'Pedoman Media Siber',
                description: 'Standar pemisahan fakta, opini, dan konten bersponsor',
                slug: '/pedoman-media-siber',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 7,
    slug: '/gentspay',
    category: 'Layanan',
    navTitle: 'gentsPay',
    title: 'gentsPay (Layanan Keuangan Pengguna gents)',
    subtitle:
      'Dompet saldo terintegrasi di ekosistem gents untuk pembayaran layanan, langganan kreator, dan transaksi internal secara tercatat.',
    sections: [
      {
        id: 'pengantar-gentspay',
        title: 'Dompet Saldo Terintegrasi Ekosistem',
        blocks: [
          {
            type: 'paragraph',
            text: 'gentsPay adalah fitur dompet saldo terintegrasi di dalam ekosistem gents (gents.my.id) yang memudahkan pengguna melakukan pembayaran layanan, langganan kreator, dan transaksi internal platform secara praktis dan tercatat.',
          },
        ],
      },
      {
        id: 'fungsi-kegunaan',
        title: 'Fungsi & Kegunaan',
        blocks: [
          {
            type: 'list',
            items: [
              {
                text: 'Mempermudah transaksi fitur berbayar, paket Berlangganan, serta layanan ekosistem lainnya di dalam platform gents.',
              },
              {
                text: 'Menyediakan catatan riwayat saldo, pengisian ulang (top-up), dan transaksi yang dapat dipantau secara transparan melalui akun pengguna.',
              },
            ],
          },
        ],
      },
      {
        id: 'keamanan-tanggung-jawab',
        title: 'Keamanan & Tanggung Jawab Pengguna',
        blocks: [
          {
            type: 'list',
            items: [
              {
                text: 'Pengguna wajib menjaga kerahasiaan kata sandi, PIN/verifikasi, perangkat, dan kredensial akses yang terhubung dengan gentsPay.',
              },
              {
                text: 'Pastikan detail nominal, paket layanan, dan tujuan transaksi telah sesuai sebelum melakukan konfirmasi pembayaran.',
              },
            ],
          },
        ],
      },
      {
        id: 'bantuan-kendala-transaksi',
        title: 'Bantuan Kendala Transaksi',
        blocks: [
          {
            type: 'callout',
            title: 'Layanan Bantuan gentsPay',
            text: 'Apabila terjadi kendala teknis, transaksi tertunda, atau ketidaksesuaian catatan saldo, hubungi halo@gents.my.id dengan subjek [DUKUNGAN / AKUN] atau WhatsApp resmi 0858 5248 8293 dengan melampirkan ID akun, waktu kejadian, serta nomor referensi atau bukti transaksi.',
          },
          {
            type: 'link-grid',
            items: [
              {
                label: 'Hubungi Dukungan Resmi',
                description: 'Kirim laporan kendala transaksi gentsPay',
                slug: '/kontak-kami',
              },
              {
                label: 'Penyelesaian Sengketa',
                description: 'Mekanisme peninjauan sengketa transaksi',
                slug: '/sengketa',
              },
            ],
          },
        ],
      },
    ],
  },
];
