import { OfficialPage } from './types';

export const pagesPart2: OfficialPage[] = [
  {
    number: 8,
    slug: '/syarat-ketentuan',
    aliases: ['/ketentuan-layanan'],
    category: 'Kebijakan & Hukum',
    navTitle: 'Syarat & Ketentuan',
    title: 'Syarat dan Ketentuan Layanan gents',
    subtitle:
      'Perjanjian hukum penggunaan platform gents (gents.my.id) dan seluruh layanan terkait di bawah pengelolaan GBI Corp.',
    lastUpdated: '14 Desember 2026',
    sections: [
      {
        id: 'pembukaan',
        title: 'Ketentuan Umum & Dokumen Terkait',
        blocks: [
          {
            type: 'paragraph',
            text: 'Selamat datang di platform gents. Syarat dan Ketentuan Layanan ("Ketentuan") ini merupakan perjanjian hukum antara Anda dan GBI Corp ("kami", "kita", atau "Pengelola"), perusahaan pengelola platform gents melalui situs web https://gents.my.id dan seluruh layanan terkait di dalamnya ("Layanan").',
          },
          {
            type: 'paragraph',
            text: 'Dengan membuat akun, mengakses, atau menggunakan Layanan, Anda menyatakan telah membaca, memahami, dan menyetujui untuk terikat oleh Ketentuan ini. Jika Anda tidak menyetujui Ketentuan ini, mohon hentikan penggunaan Layanan.',
          },
          {
            type: 'paragraph',
            text: 'Kebijakan berikut merupakan bagian yang tidak terpisahkan dari Ketentuan ini:',
          },
          {
            type: 'link-grid',
            items: [
              { label: 'Kebijakan Privasi', slug: '/kebijakan-privasi' },
              { label: 'Kebijakan Cookie', slug: '/kebijakan-cookie' },
              { label: 'Standar Keselamatan Anak', slug: '/standar-keselamatan-anak' },
              { label: 'Pedoman Media Siber', slug: '/pedoman-media-siber' },
            ],
          },
        ],
      },
      {
        id: 'persyaratan-usia-akun',
        title: '1. Persyaratan Usia & Pendaftaran Akun',
        blocks: [
          {
            type: 'list',
            items: [
              {
                lead: 'Usia Minimum',
                text: 'Anda harus berusia minimal 16 tahun untuk membuat dan menggunakan akun gents, sesuai dengan Peraturan Pemerintah Nomor 17 Tahun 2025 (PP Tunas) dan Peraturan Menteri Komunikasi dan Digital Nomor 9 Tahun 2026. Jika hukum di yurisdiksi Anda menetapkan batas usia lebih tinggi, ketentuan tersebut berlaku. Bagi pengguna berusia 16–17 tahun, persetujuan orang tua atau wali diperlukan sesuai peraturan perundang-undangan.',
              },
              {
                lead: 'Informasi Akurat',
                text: 'Anda wajib memberikan data pendaftaran yang benar, akurat, dan terkini (termasuk tanggal lahir). Dilarang mendaftarkan akun atas nama orang/organisasi lain tanpa izin atau menyamar sebagai pihak lain.',
              },
              {
                lead: 'Keamanan Akun',
                text: 'Anda bertanggung jawab penuh menjaga kerahasiaan kata sandi dan seluruh aktivitas yang terjadi melalui akun Anda. Segera hubungi kami melalui halo@gents.my.id jika menduga adanya akses tidak sah.',
              },
              {
                lead: 'Nama Pengguna & Beberapa Akun',
                text: 'Anda dapat mengelola lebih dari satu akun (misalnya akun pribadi dan akun organisasi resmi yang Anda wakili), namun tidak diperbolehkan membuat akun baru untuk menghindari penangguhan atau pemblokiran. Kami berhak meminta perubahan nama pengguna yang melanggar hak pihak lain atau menyesatkan.',
              },
            ],
          },
        ],
      },
      {
        id: 'konten-lisensi-ugc',
        title: '2. Konten Anda & Lisensi Pengguna (UGC)',
        blocks: [
          {
            type: 'list',
            items: [
              {
                lead: 'Kepemilikan Karya',
                text: 'Anda tetap memegang hak kekayaan intelektual atas tulisan, artikel, komentar, gambar, dan materi orisinal yang Anda unggah melalui fitur UGC (User-Generated Content).',
              },
              {
                lead: 'Lisensi kepada Pengelola',
                text: 'Dengan memublikasikan konten di gents, Anda memberikan kepada GBI Corp lisensi non-eksklusif, global, dan bebas royalti untuk menampung, menyimpan, menyalin, menampilkan, mendistribusikan, dan menyesuaikan format konten tersebut (misalnya mengubah ukuran gambar atau membuat pratinjau) semata-mata untuk mengoperasikan, meningkatkan, dan mempromosikan Layanan dengan mencantumkan atribusi akun Anda. Lisensi ini berakhir ketika Anda menghapus konten atau akun, kecuali sepanjang konten telah dibagikan/dikutip oleh pengguna lain sesuai fitur platform, masih tersimpan sementara dalam cadangan sistem (backup), atau wajib disimpan berdasarkan hukum.',
              },
              {
                lead: 'Sifat Publik Konten',
                text: 'Postingan di Feeds Gent, Circle, artikel News komunitas, komentar, dan profil publik dapat dilihat oleh pengguna lain serta berpotensi terindeks oleh mesin pencari.',
              },
              {
                lead: 'Tanggung Jawab Penuh atas UGC',
                text: 'Pengelola telah mengimbau secara jelas bahwa konten UGC tidak diverifikasi secara faktual oleh redaksi. Anda menjamin bahwa seluruh konten yang Anda publikasikan (baik ditulis mandiri maupun menggunakan alat bantu) akurat, tidak melanggar hukum, dan Anda memiliki hak penuh atas materi pihak ketiga (foto, kutipan, video) yang Anda sertakan.',
              },
            ],
          },
        ],
      },
      {
        id: 'penggunaan-fitur-ekosistem',
        title: '3. Penggunaan Fitur Ekosistem gents',
        blocks: [
          {
            type: 'list',
            items: [
              {
                lead: 'News (Konten Komunitas)',
                text: 'Artikel berita yang diterbitkan anggota mencantumkan nama akun penulis dan penanda sebagai konten komunitas. Penulis wajib berpegang pada fakta yang dapat dipertanggungjawabkan, memisahkan fakta dan opini, mencantumkan sumber foto/kutipan, serta mematuhi pelaporan ramah anak dalam Standar Keselamatan Anak.',
              },
              {
                lead: 'Gents & Circle',
                text: 'Pengguna dapat mengunggah pembaruan di Feeds Gent atau Circle sesuai topik. Pengelola berhak mengubah nama, membatasi, atau menghapus Circle yang melanggar Ketentuan ini.',
              },
              {
                lead: 'Posting Anonim',
                text: 'Fitur anonim (jika tersedia pada Feeds/komentar tertentu) menyembunyikan profil Anda dari pengguna lain, tetapi tidak dari sistem pengelola. Pengelola dapat mengidentifikasi pembuat konten anonim apabila diwajibkan oleh hukum atau untuk melindungi keselamatan publik. Artikel News tidak dapat diterbitkan secara anonim.',
              },
              {
                lead: 'Message (Pesan Singkat)',
                text: 'Percakapan pribadi dienkripsi ujung-ke-ujung (end-to-end encrypted), sehingga pengelola tidak dapat membaca isi pesan Anda. Anda bertanggung jawab penuh atas pesan yang Anda kirimkan.',
              },
              {
                lead: 'Pengguna Sekitar',
                text: 'Penggunaan fitur penemuan berbasis jangkauan lokasi bersifat opsional. Pengguna dilarang menyalahgunakan fitur ini untuk menguntit, melecehkan, atau membahayakan pengguna lain.',
              },
              {
                lead: 'Skor Reputasi & Reaksi',
                text: 'Skor Reputasi merupakan sinyal interaksi komunitas dan bukan jaminan kebenaran konten atau dukungan resmi pengelola. Dilarang memanipulasi suara, reaksi, atau Skor Reputasi menggunakan bot, akun palsu, atau kampanye terkoordinasi.',
              },
            ],
          },
        ],
      },
      {
        id: 'aturan-perilaku-larangan',
        title: '4. Aturan Perilaku & Larangan Platform',
        blocks: [
          {
            type: 'paragraph',
            text: 'Anda wajib mematuhi hukum Republik Indonesia dan dilarang menggunakan gents untuk memposting, membagikan, atau mengirimkan:',
          },
          {
            type: 'ordered-list',
            items: [
              {
                text: 'Informasi palsu yang disajikan sebagai fakta (hoaks, berita bohong, atau media manipulatif yang menyesatkan).',
              },
              {
                text: 'Ujaran kebencian berdasarkan suku, agama, ras, antargolongan (SARA), jenis kelamin, disabilitas, atau karakteristik terlindungi lainnya.',
              },
              {
                text: 'Pelecehan, perundungan (bullying), ancaman, intimidasi, atau penyebaran data pribadi orang lain tanpa persetujuan (doxing).',
              },
              {
                text: 'Segala bentuk materi pelecehan dan eksploitasi seksual anak (CSAE/CSAM)—kami menerapkan kebijakan toleransi nol.',
              },
              {
                text: 'Pornografi, konten seksual eksplisit, atau penyebaran gambar intim tanpa persetujuan (NCII).',
              },
              {
                text: 'Konten kekerasan ekstrem, dukungan terorisme, serta ajakan menyakiti diri sendiri atau bunuh diri.',
              },
              {
                text: 'Promosi atau transaksi barang/jasa ilegal (narkoba, senjata ilegal, perjudian daring, penipuan, dan penggelapan).',
              },
              {
                text: 'Konten yang melanggar hak cipta, merek dagang, atau hak kekayaan intelektual pihak lain.',
              },
              {
                text: 'Spam, tautan phishing, perangkat lunak berbahaya (malware), atau peniruan identitas (impersonation).',
              },
            ],
          },
          {
            type: 'paragraph',
            text: 'Anda juga dilarang menyalahgunakan infrastruktur Layanan, termasuk melakukan scraping/crawling tanpa izin tertulis, mengoperasikan bot otomatis, membobol sistem keamanan, atau memperjualbelikan akun dan Skor Reputasi.',
          },
        ],
      },
      {
        id: 'layanan-berbayar',
        title: '5. Layanan Berbayar, Berlangganan, Gentsight & gentsPay',
        blocks: [
          {
            type: 'list',
            items: [
              {
                lead: 'Berlangganan & Konten Eksklusif',
                text: 'Harga, masa berlaku, mekanisme perpanjangan, dan cakupan akses paket langganan ditampilkan secara transparan sebelum pembayaran dikonfirmasi.',
              },
              {
                lead: 'Gentsight (Dukungan UMKM & KOL)',
                text: 'Setiap konten berbayar, advertorial, atau kolaborasi kampanye wajib mengungkapkan sifat komersial/bersponsor secara jelas kepada audiens.',
              },
              {
                lead: 'gentsPay',
                text: 'Pengisian saldo, pembayaran internal, dan catatan transaksi tunduk pada syarat operasional fitur gentsPay. Pengelola tidak bertanggung jawab atas kesalahan input nominal atau transaksi akibat kelalaian pengguna menjaga keamanan perangkat/akunnya.',
              },
              {
                lead: 'Iklan & Tautan Pihak Ketiga',
                text: 'gents dapat menampilkan iklan resmi atau tautan ke situs pihak ketiga. Pengelola tidak mengendalikan dan tidak bertanggung jawab atas isi maupun kebijakan situs eksternal tersebut.',
              },
            ],
          },
        ],
      },
      {
        id: 'moderasi-banding',
        title: '6. Moderasi, Penindakan & Pengajuan Banding',
        blocks: [
          {
            type: 'list',
            items: [
              {
                text: 'Pengelola berhak meninjau laporan pengguna, membatasi distribusi, menyunting/menghapus konten, menangguhkan fitur tertentu, hingga menutup akun secara permanen apabila terjadi pelanggaran Ketentuan ini atau risiko keamanan ekosistem.',
              },
              {
                text: 'Untuk pelanggaran berat (termasuk CSAE/CSAM, terorisme, atau ancaman kekerasan nyata), penutupan akun dilakukan seketika tanpa peringatan dan dapat dilaporkan kepada aparat penegak hukum.',
              },
              {
                lead: 'Banding',
                text: 'Jika Anda merasa tindakan moderasi dilakukan karena kekeliruan, Anda dapat mengajukan banding tertulis ke halo@gents.my.id dengan subjek [PENGADUAN / SENGKETA] disertai nama pengguna dan penjelasan pendukung.',
              },
            ],
          },
        ],
      },
      {
        id: 'hak-kekayaan-intelektual',
        title: '7. Hak Kekayaan Intelektual',
        blocks: [
          {
            type: 'paragraph',
            text: 'Seluruh merek dagang, logo, desain antarmuka, kode sumber, serta produk editorial resmi gents dan GBI Corp dilindungi oleh hukum hak kekayaan intelektual Indonesia, termasuk Undang-Undang Nomor 28 Tahun 2014 tentang Hak Cipta. Untuk pelaporan dugaan pelanggaran hak cipta atau merek dagang, kirimkan pemberitahuan tertulis ke halo@gents.my.id dengan subjek [PENGADUAN / SENGKETA] disertai bukti kepemilikan hak dan tautan materi terkait.',
          },
        ],
      },
      {
        id: 'perubahan-hukum-sengketa',
        title: '8. Perubahan Ketentuan, Hukum yang Berlaku & Sengketa',
        blocks: [
          {
            type: 'list',
            items: [
              {
                text: 'Pengelola dapat memperbarui Ketentuan ini sewaktu-waktu. Perubahan signifikan akan diinformasikan melalui platform atau email sebelum berlaku efektif.',
              },
              {
                text: 'Ketentuan ini diatur dan ditafsirkan berdasarkan hukum Negara Kesatuan Republik Indonesia.',
              },
              {
                text: 'Segala perselisihan diselesaikan terlebih dahulu melalui musyawarah mufakat melalui kanal resmi kami (halo@gents.my.id). Apabila tidak tercapai kesepakatan, penyelesaian dilakukan melalui mekanisme hukum dan pengadilan yang berwenang di Indonesia sesuai hak konsumen berdasarkan peraturan perundang-undangan.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 9,
    slug: '/kebijakan-privasi',
    category: 'Kebijakan & Hukum',
    navTitle: 'Kebijakan Privasi',
    title: 'Kebijakan Privasi gents',
    subtitle:
      'Tata cara GBI Corp mengumpulkan, menggunakan, menyimpan, membagikan, dan melindungi data pribadi Anda sesuai UU PDP.',
    lastUpdated: '14 Desember 2026',
    sections: [
      {
        id: 'pendahuluan-privasi',
        title: 'Komitmen Perlindungan Data Pribadi',
        blocks: [
          {
            type: 'paragraph',
            text: 'Kebijakan Privasi ini menjelaskan bagaimana GBI Corp selaku pengelola platform gents (https://gents.my.id) mengumpulkan, menggunakan, menyimpan, membagikan, dan melindungi data pribadi Anda sesuai dengan Undang-Undang Nomor 27 Tahun 2022 tentang Perlindungan Data Pribadi (UU PDP) Indonesia. Kebijakan ini merupakan satu kesatuan dengan Syarat dan Ketentuan Layanan dan Kebijakan Cookie.',
          },
        ],
      },
      {
        id: 'informasi-dikumpulkan',
        title: '1. Informasi yang Kami Kumpulkan',
        blocks: [
          {
            type: 'list',
            items: [
              {
                lead: 'Data Akun & Profil',
                text: 'Nama, nama pengguna (username), alamat email atau nomor telepon, kata sandi (terenkripsi), tanggal lahir (untuk verifikasi usia), bahasa, foto profil, banner, bio, minat, dan tautan media sosial yang Anda tambahkan.',
              },
              {
                lead: 'Data Aktivitas & UGC',
                text: 'Artikel, unggahan di Feeds Gent, keanggotaan dan aktivitas di Circle, komentar, suara (upvote/downvote), reaksi (suka/tidak suka), bookmark, Skor Reputasi, serta data pendaftaran kreator/KOL pada layanan Gentsight.',
              },
              {
                lead: 'Data Komunikasi (Message)',
                text: 'Metadata pengiriman pesan (akun yang terlibat dan waktu pengiriman) untuk menyalurkan pesan. Isi pesan Message dienkripsi ujung-ke-ujung (end-to-end encrypted) sehingga kami tidak dapat membacanya.',
              },
              {
                lead: 'Data Lokasi (Pengguna Sekitar)',
                text: 'Perkiraan lokasi atau jangkauan area apabila Anda mengaktifkan fitur Pengguna Sekitar atau menandai lokasi pada profil/postingan secara sukarela.',
              },
              {
                lead: 'Data Transaksi & Layanan Keuangan (gentsPay & Berlangganan)',
                text: 'Catatan aktivasi paket berlangganan, riwayat pengisian dan penggunaan saldo gentsPay, nomor referensi transaksi, serta log verifikasi pembayaran.',
              },
              {
                lead: 'Data Teknis, Perangkat & Log',
                text: 'Alamat IP, jenis peramban, sistem operasi, pengidentifikasi perangkat, cookies/penyimpanan lokal, token notifikasi (push notification), serta catatan log kesalahan dan keamanan sistem.',
              },
              {
                lead: 'Laporan, Dukungan & Pemeriksaan Usia',
                text: 'Isi aduan, pesan ke layanan dukungan/karir, serta bukti usia hanya apabila diminta secara khusus untuk verifikasi.',
              },
            ],
          },
        ],
      },
      {
        id: 'tujuan-dasar-pemrosesan',
        title: '2. Tujuan & Dasar Pemrosesan Data',
        blocks: [
          {
            type: 'paragraph',
            text: 'Berdasarkan Pasal 20 UU PDP, kami memproses data Anda untuk tujuan berikut:',
          },
          {
            type: 'list',
            items: [
              {
                lead: 'Menyediakan & Memelihara Layanan',
                text: 'Membuat akun, menayangkan berita dan UGC, menjalankan pesan singkat, fitur Pengguna Sekitar, serta memproses langganan dan saldo gentsPay.',
              },
              {
                lead: 'Personalisasi & Analitik',
                text: 'Menyusun linimasa Untuk Anda (For You), rekomendasi Circle/Topik Tren, serta menyajikan statistik tayangan dan waktu baca kepada penulis artikel.',
              },
              {
                lead: 'Keamanan & Kepatuhan Hukum',
                text: 'Mendeteksi spam, akun palsu, manipulasi suara, memverifikasi usia pengguna (16+), menegakkan Standar Keselamatan Anak, serta memenuhi kewajiban hukum dari otoritas yang berwenang.',
              },
              {
                lead: 'Komunikasi & Dukungan',
                text: 'Mengirim pemberitahuan layanan/keamanan dan menanggapi permohonan bantuan, hak jawab, atau banding. Pesan promosi hanya dikirim dengan persetujuan Anda.',
              },
            ],
          },
        ],
      },
      {
        id: 'pembagian-pihak-ketiga',
        title: '3. Pembagian Informasi kepada Pihak Ketiga',
        blocks: [
          {
            type: 'paragraph',
            text: 'Kami tidak pernah memperjualbelikan data pribadi pengguna. Informasi hanya dibagikan secara terbatas kepada:',
          },
          {
            type: 'list',
            items: [
              {
                lead: 'Pengguna Lain',
                text: 'Profil publik, unggahan, komentar, Circle, dan lencana Skor Reputasi Anda dapat dilihat oleh publik sesuai pengaturan privasi Anda.',
              },
              {
                lead: 'Penyedia Infrastruktur & Pemrosesan Pembayaran',
                text: 'Mitra hosting, jaringan pengiriman konten & keamanan (seperti layanan CDN/firewall), analitik sistem, notifikasi, dan penyedia gerbang pembayaran (payment gateway) yang bekerja atas instruksi kami dan terikat kewajiban kerahasiaan sesuai UU PDP.',
              },
              {
                lead: 'Mitra Periklanan',
                text: 'Apabila halaman News menayangkan iklan mitra periklanan (seperti Google AdSense/AdMob), mitra tersebut dapat memproses data teknis (IP, cookie, atau ID iklan perangkat) sesuai pilihan persetujuan Anda tanpa menerima nama, email, atau isi pesan pribadi Anda dari kami.',
              },
              {
                lead: 'Aparat Penegak Hukum & Otoritas',
                text: 'Apabila diwajibkan oleh hukum yang berlaku, perintah pengadilan yang sah, atau untuk mencegah ancaman keselamatan jiwa serta pelanggaran keselamatan anak.',
              },
              {
                lead: 'Aksi Korporasi',
                text: 'Dalam hal penggabungan, akuisisi, atau restrukturisasi GBI Corp, dengan pemberitahuan terlebih dahulu kepada pengguna.',
              },
            ],
          },
        ],
      },
      {
        id: 'transfer-data-luar-indonesia',
        title: '4. Transfer Data ke Luar Wilayah Indonesia',
        blocks: [
          {
            type: 'paragraph',
            text: 'Beberapa penyedia infrastruktur teknologi atau keamanan kami mungkin memproses data di server yang berlokasi di luar Indonesia. Apabila hal tersebut terjadi, pemindahan data dilakukan dengan mematuhi ketentuan Pasal 56 UU PDP guna memastikan standar perlindungan data yang setara atau lebih tinggi.',
          },
        ],
      },
      {
        id: 'penyimpanan-keamanan',
        title: '5. Penyimpanan & Keamanan Data',
        blocks: [
          {
            type: 'list',
            items: [
              {
                text: 'Kami menyimpan data pribadi selama akun Anda aktif atau selama diperlukan untuk tujuan layanan dan kewajiban hukum (seperti pencatatan transaksi keuangan atau bukti pelaporan pelanggaran berat). Ketika Anda menghapus akun, data pribadi Anda akan dihapus atau dianonimkan, kecuali bagian yang wajib disimpan oleh hukum.',
              },
              {
                text: 'Kami menerapkan langkah pengamanan teknis dan organisatoris termasuk enkripsi transmisi data, enkripsi ujung-ke-ujung untuk Message, pembatasan akses internal staf, serta pengamanan jaringan.',
              },
              {
                lead: 'Pemberitahuan Kegagalan Perlindungan Data',
                text: 'Sesuai Pasal 46 UU PDP, jika terjadi insiden kebocoran data pribadi, kami akan menyampaikan pemberitahuan tertulis kepada pengguna terdampak dan otoritas berwenang paling lambat 3 x 24 jam.',
              },
            ],
          },
        ],
      },
      {
        id: 'perlindungan-remaja',
        title: '6. Perlindungan Pengguna Remaja (16–17 Tahun)',
        blocks: [
          {
            type: 'paragraph',
            text: 'Sesuai PP Nomor 17 Tahun 2025 (PP Tunas), platform ini tidak ditujukan bagi anak di bawah usia 16 tahun. Pengguna berusia 16 dan 17 tahun dikategorikan sebagai anak menurut UU PDP (Pasal 4 & Pasal 25), sehingga pemrosesan datanya memerlukan persetujuan orang tua/wali dan memperoleh perlindungan ekstra (termasuk imbauan menonaktifkan fitur lokasi publik dan perlindungan dari kontak yang tidak diinginkan). Orang tua atau wali dapat menghubungi halo@gents.my.id untuk meminta akses, koreksi, atau penghapusan akun anak.',
          },
        ],
      },
      {
        id: 'hak-subjek-data',
        title: '7. Hak Anda sebagai Subjek Data',
        blocks: [
          {
            type: 'paragraph',
            text: 'Berdasarkan UU PDP, Anda berhak untuk:',
          },
          {
            type: 'list',
            items: [
              {
                text: 'Mengakses, memperbaiki, atau memperbarui informasi pribadi melalui menu Edit Profil dan Pengaturan.',
              },
              {
                text: 'Meminta penghapusan data, pembatasan pemrosesan, atau menarik persetujuan yang sebelumnya diberikan (penarikan persetujuan tidak memengaruhi keabsahan pemrosesan sebelum penarikan dilakukan).',
              },
              {
                text: 'Menolak atau mengatur preferensi pemasaran dan iklan.',
              },
            ],
          },
          {
            type: 'paragraph',
            text: 'Permintaan resmi terkait hak privasi dapat dikirimkan ke halo@gents.my.id dengan subjek [PRIVASI] (kami dapat meminta verifikasi identitas terlebih dahulu). Permohonan akses, koreksi, pembatasan, atau penarikan persetujuan akan ditanggapi dalam waktu 3 x 24 jam sesuai ketentuan UU PDP (dengan pengecualian berdasarkan Pasal 15 UU PDP). Anda juga berhak mengajukan pengaduan kepada instansi pengawas perlindungan data pribadi di Indonesia.',
          },
        ],
      },
    ],
  },
  {
    number: 10,
    slug: '/kebijakan-cookie',
    category: 'Kebijakan & Hukum',
    navTitle: 'Kebijakan Cookie',
    title: 'Kebijakan Cookie gents',
    subtitle:
      'Penjelasan penggunaan cookie, penyimpanan lokal, dan kunci enkripsi perangkat di situs gents.my.id.',
    lastUpdated: '14 Desember 2026',
    sections: [
      {
        id: 'pengantar-cookie',
        title: 'Ruang Lingkup Kebijakan Cookie',
        blocks: [
          {
            type: 'paragraph',
            text: 'Kebijakan Cookie ini menjelaskan bagaimana GBI Corp menggunakan cookie dan teknologi penyimpanan serupa di situs https://gents.my.id dan aplikasi terkait gents. Kebijakan ini merupakan bagian dari Kebijakan Privasi kami.',
          },
        ],
      },
      {
        id: 'apa-itu-cookie',
        title: '1. Apa itu Cookie?',
        blocks: [
          {
            type: 'paragraph',
            text: 'Cookie adalah berkas teks kecil yang disimpan oleh peramban (browser) di perangkat Anda. Dalam kebijakan ini, istilah "cookie" juga mencakup teknologi serupa seperti Local Storage, IndexedDB, dan skrip pengukuran performa halaman.',
          },
        ],
      },
      {
        id: 'jenis-cookie',
        title: '2. Jenis Cookie yang Kami Gunakan',
        blocks: [
          {
            type: 'list',
            items: [
              {
                lead: 'Sangat Diperlukan (Strictly Necessary)',
                text: 'Menjaga Anda tetap masuk (login), mengamankan sesi akun, serta melindungi platform dari serangan bot dan penyalahgunaan (termasuk melalui penyedia keamanan jaringan kami).',
              },
              {
                lead: 'Preferensi',
                text: 'Mengingat pengaturan tampilan Anda, seperti mode terang/gelap dan pilihan bahasa.',
              },
              {
                lead: 'Obrolan Terenkripsi (Message)',
                text: 'Menyimpan kunci enkripsi lokal di perangkat Anda agar pesan Message tetap dapat didekripsi secara aman hanya oleh Anda.',
              },
              {
                lead: 'Analitik & Pengukuran Konten',
                text: 'Menghitung jumlah tayangan dan durasi baca artikel guna menyajikan statistik agregat kepada penulis (tanpa mengungkapkan identitas pembaca secara individu kepada penulis).',
              },
              {
                lead: 'Periklanan',
                text: 'Apabila iklan ditayangkan di kanal publik (seperti News), mitra periklanan dapat menggunakan cookie atau pengidentifikasi iklan perangkat untuk menayangkan iklan yang relevan, membatasi frekuensi tampilan iklan yang sama, dan mencegah penipuan klik.',
              },
            ],
          },
        ],
      },
      {
        id: 'sematan-pihak-ketiga',
        title: '3. Konten yang Disematkan dari Pihak Ketiga',
        blocks: [
          {
            type: 'paragraph',
            text: 'Artikel atau unggahan dapat memuat sematan (embed) video, gambar, atau tautan dari situs eksternal. Situs eksternal tersebut dapat menempatkan cookie mereka sendiri di peramban Anda di luar kendali kami.',
          },
        ],
      },
      {
        id: 'mengelola-cookie',
        title: '4. Mengelola & Memblokir Cookie',
        blocks: [
          {
            type: 'paragraph',
            text: 'Anda dapat melihat, membatasi, atau menghapus cookie kapan saja melalui pengaturan privasi di peramban atau perangkat Anda, serta menonaktifkan iklan yang dipersonalisasi melalui pengaturan iklan Google (myadcenter.google.com) atau pengaturan privasi perangkat.',
          },
          {
            type: 'paragraph',
            text: 'Harap diperhatikan bahwa memblokir seluruh cookie atau menggunakan mode penyamaran (incognito) dapat menyebabkan:',
          },
          {
            type: 'list',
            items: [
              {
                text: 'Anda keluar dari akun gents secara otomatis dan tidak dapat masuk kembali selama pemblokiran aktif.',
              },
              {
                text: 'Preferensi tampilan dan bahasa kembali ke pengaturan awal.',
              },
              {
                text: 'Fitur pesan terenkripsi (Message) tidak dapat menginisialisasi kunci lokal di perangkat tersebut.',
              },
            ],
          },
        ],
      },
      {
        id: 'kontak-cookie',
        title: '5. Kontak',
        blocks: [
          {
            type: 'paragraph',
            text: 'Pertanyaan mengenai Kebijakan Cookie ini dapat dikirimkan ke halo@gents.my.id dengan subjek [PRIVASI].',
          },
        ],
      },
    ],
  },
  {
    number: 11,
    slug: '/standar-keselamatan-anak',
    category: 'Kebijakan & Hukum',
    navTitle: 'Keselamatan Anak',
    title: 'Standar Keselamatan Anak gents',
    subtitle:
      'Kebijakan toleransi nol terhadap CSAE/CSAM, batas usia minimum 16+, perlindungan pengguna remaja, dan mekanisme pelaporan prioritas.',
    lastUpdated: '14 Desember 2026',
    sections: [
      {
        id: 'toleransi-nol',
        title: '1. Komitmen Toleransi Nol (Zero Tolerance)',
        blocks: [
          {
            type: 'callout',
            tone: 'warning',
            title: 'Kebijakan Mutlak Keamanan Anak',
            text: 'gents (gents.my.id), yang dioperasikan oleh GBI Corp, menerapkan toleransi nol terhadap segala bentuk pelecehan dan eksploitasi seksual anak (CSAE), materi pelecehan seksual anak (CSAM), pengondisian seksual anak (grooming), pemerasan seksual (sextortion), serta konten atau perilaku apa pun yang membahayakan anak. Standar ini berlaku mutlak di seluruh fitur platform: News, Feeds Gent, Circle, komentar, profil, Message, fitur Pengguna Sekitar, postingan/komentar anonim, serta alat bantu penulisan.',
          },
        ],
      },
      {
        id: 'definisi-anak-remaja',
        title: '2. Definisi Anak & Remaja',
        blocks: [
          {
            type: 'list',
            items: [
              {
                lead: 'Anak',
                text: 'Setiap individu yang berusia di bawah 18 tahun.',
              },
              {
                lead: 'CSAE & CSAM',
                text: 'Segala tindakan eksploitasi seksual atau penggambaran visual anak dalam konteks seksual eksplisit, termasuk foto, video, animasi, ilustrasi, maupun materi yang dihasilkan oleh kecerdasan buatan (AI), baik melibatkan anak nyata maupun fiktif.',
              },
              {
                lead: 'Pengguna Remaja',
                text: 'Pengguna berusia 16 dan 17 tahun yang berhak memperoleh perlindungan ekstra di platform.',
              },
            ],
          },
        ],
      },
      {
        id: 'batas-usia-minimum',
        title: '3. Batas Usia Minimum (16+)',
        blocks: [
          {
            type: 'paragraph',
            text: 'Sesuai PP Nomor 17 Tahun 2025 (PP Tunas) dan Permenkomdigi Nomor 9 Tahun 2026, pengguna wajib berusia minimal 16 tahun untuk memiliki akun di gents.',
          },
          {
            type: 'list',
            items: [
              {
                text: 'Akun dengan tanggal lahir di bawah 16 tahun tidak dapat didaftarkan.',
              },
              {
                text: 'Akun yang terindikasi atau terkonfirmasi dimiliki oleh anak di bawah usia 16 tahun akan segera dinonaktifkan dan datanya ditangani sesuai UU PDP.',
              },
              {
                text: 'Pemrosesan akun remaja usia 16–17 tahun wajib memperoleh persetujuan orang tua/wali.',
              },
            ],
          },
        ],
      },
      {
        id: 'larangan-mutlak',
        title: '4. Larangan Mutlak',
        blocks: [
          {
            type: 'paragraph',
            text: 'Tanpa pengecualian (meskipun berdalih lelucon, seni, fiksi, atau edukasi), pengguna dilarang keras:',
          },
          {
            type: 'list',
            items: [
              {
                text: 'Mengunggah, meminta, menjual, memperdagangkan, menyimpan, atau menautkan CSAM dalam bentuk apa pun.',
              },
              {
                text: 'Melakukan grooming, mengirim konten seksual kepada anak, meminta foto intim dari anak, atau mengarahkan anak ke obrolan/aplikasi pribadi untuk tujuan seksual.',
              },
              {
                text: 'Melakukan sextortion atau membagikan gambar intim individu di bawah 18 tahun (termasuk swafoto remaja itu sendiri).',
              },
              {
                text: 'Mengungkap identitas anak korban pelecehan seksual atau anak yang berhadapan dengan hukum.',
              },
              {
                text: 'Melakukan perundungan, doxing (membagikan alamat rumah, sekolah, atau kontak anak), atau mengajak anak melakukan tantangan berbahaya/tindakan ilegal.',
              },
            ],
          },
        ],
      },
      {
        id: 'perlindungan-remaja',
        title: '5. Perlindungan Khusus Pengguna Remaja (16–17 Tahun)',
        blocks: [
          {
            type: 'list',
            items: [
              {
                text: 'Orang dewasa dilarang menjalin atau mencari kontak pribadi bernuansa romantis maupun seksual dengan pengguna remaja di Message, Pengguna Sekitar, maupun ruang publik.',
              },
              {
                text: 'Anonimitas tidak melindungi pelaku: komentar/postingan anonim yang menargetkan atau melecehkan remaja akan dihapus dan identitas akunnya dapat diungkap kepada aparat hukum.',
              },
              {
                text: 'Kampanye dislike/perundungan terkoordinasi terhadap pengguna remaja dilarang keras.',
              },
              {
                text: 'Kami sangat menyarankan pengguna remaja tidak menampilkan informasi lokasi pada profil atau unggahan dan memanfaatkan fitur Blokir, Bisukan, serta Laporkan.',
              },
            ],
          },
        ],
      },
      {
        id: 'pedoman-berita-anak',
        title: '6. Pedoman Penulisan Berita & Cerita Tentang Anak',
        blocks: [
          {
            type: 'paragraph',
            text: 'Sesuai Peraturan Dewan Pers Nomor 1/Peraturan-DP/II/2019 dan UU Sistem Peradilan Pidana Anak, siapa pun yang menulis berita atau cerita tentang anak (baik redaksi maupun pengguna UGC) wajib:',
          },
          {
            type: 'list',
            items: [
              {
                text: 'Menyembunyikan seluruh identitas anak korban, saksi, maupun tersangka (nama, inisial, wajah, suara, sekolah, alamat, dan nama orang tua/pelaku dalam lingkup keluarga yang dapat mengarah ke identitas anak).',
              },
              {
                text: 'Tidak menampilkan detail kekerasan seksual secara vulgar maupun gambar yang sudah diburamkan sekalipun.',
              },
              {
                text: 'Untuk informasi anak hilang, identitas hanya boleh dibagikan untuk kepentingan pencarian dan wajib dihapus setelah anak ditemukan.',
              },
            ],
          },
        ],
      },
      {
        id: 'pelaporan-penindakan',
        title: '7. Cara Melaporkan & Penindakan',
        blocks: [
          {
            type: 'paragraph',
            text: 'Jika anak berada dalam bahaya fisik langsung, segera hubungi kepolisian (110 atau 112).',
          },
          {
            type: 'list',
            items: [
              {
                lead: 'Di dalam Platform',
                text: 'Gunakan menu ⋯ → Laporkan postingan atau Laporkan Circle.',
              },
              {
                lead: 'Melalui Email Prioritas',
                text: 'Kirim email ke halo@gents.my.id dengan subjek [KESELAMATAN ANAK] disertai tautan konten atau nama pengguna. Anda tidak perlu memiliki akun gents untuk melapor.',
              },
              {
                lead: 'Peringatan Penting',
                text: 'Jangan pernah mengunduh, mengambil tangkapan layar (screenshot), atau meneruskan CSAM, bahkan untuk tujuan pelaporan. Cukup sertakan tautan atau nama pengguna.',
              },
            ],
          },
          {
            type: 'paragraph',
            text: 'Seluruh laporan keselamatan anak menjadi prioritas peninjauan tertinggi. Akun yang terbukti melanggar CSAE/CSAM akan diblokir permanen secara langsung tanpa peringatan, bukti diamankan untuk penyelidikan, dan kasus dilaporkan kepada Kepolisian RI, Kementerian Komunikasi dan Digital (Komdigi), atau NCMEC CyberTipline.',
          },
          {
            type: 'subheading',
            text: 'Kanal Bantuan Anak Nasional di Indonesia',
          },
          {
            type: 'key-value',
            rows: [
              {
                label: 'SAPA 129 (KemenPPPA)',
                value: 'Telepon 129 · WhatsApp 08111-129-129',
                note: 'laporsapa129.kemenpppa.go.id',
              },
              {
                label: 'KPAI',
                value: 'WhatsApp 0811-1002-7727',
              },
              {
                label: 'Aduan Konten Komdigi',
                value: 'aduankonten.id',
              },
              {
                label: 'Kepatuhan Keselamatan Anak gents / GBI Corp',
                value: 'halo@gents.my.id',
                note: 'Subjek: [KESELAMATAN ANAK]',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 12,
    slug: '/pedoman-media-siber',
    category: 'Redaksi & Tata Kelola',
    navTitle: 'Pedoman Media Siber',
    title: 'Pedoman Media Siber gents',
    subtitle:
      'Acuan kerja editorial bagi gents (gents.my.id) dalam menjalankan praktik media dan publikasi siber yang bertanggung jawab.',
    sections: [
      {
        id: 'pengantar-pedoman',
        title: 'Acuan Praktik Media Siber',
        blocks: [
          {
            type: 'paragraph',
            text: 'Pedoman ini menjadi acuan kerja editorial bagi gents (gents.my.id) dalam menjalankan praktik media dan publikasi siber yang bertanggung jawab, akurat, berimbang, dan menghormati hak publik.',
          },
        ],
      },
      {
        id: 'ruang-lingkup',
        title: '1. Ruang Lingkup',
        blocks: [
          {
            type: 'paragraph',
            text: 'Pedoman ini berlaku untuk seluruh produk jurnalistik dan materi editorial yang diproduksi oleh tim redaksi gents. Adapun UGC (User-Generated Content) dikelola sebagai layanan publikasi terbuka buatan pengguna yang tunduk pada ketentuan terpisah.',
          },
        ],
      },
      {
        id: 'verifikasi-keberimbangan',
        title: '2. Verifikasi & Keberimbangan Produk Redaksi',
        blocks: [
          {
            type: 'list',
            items: [
              {
                text: 'Setiap berita yang disusun oleh tim redaksi diupayakan melalui proses verifikasi fakta dan kejelasan sumber sebelum dipublikasikan.',
              },
              {
                text: 'Apabila pemberitaan menyangkut pihak tertentu yang berpotensi dirugikan, redaksi memberikan ruang klarifikasi, konfirmasi, atau keberimbangan secara proporsional.',
              },
            ],
          },
        ],
      },
      {
        id: 'pemisahan-fakta-komersial',
        title: '3. Pemisahan Fakta, Opini & Konten Komersial',
        blocks: [
          {
            type: 'list',
            items: [
              {
                text: 'Redaksi membedakan secara tegas antara berita berbasis fakta, tulisan opini/sudut pandang, dan konten komersial (advertorial atau kolaborasi kampanye Gentsight).',
              },
              {
                text: 'Setiap konten berbayar atau bersponsor wajib diberi label penandaan yang jelas agar tidak menyesatkan pembaca.',
              },
            ],
          },
        ],
      },
      {
        id: 'konten-buatan-pengguna',
        title: '4. Konten Buatan Pengguna (UGC)',
        blocks: [
          {
            type: 'list',
            items: [
              {
                text: 'Konten yang diunggah oleh pengguna melalui fitur News komunitas, Feeds Gent, Circle, maupun kolom komentar merupakan UGC.',
              },
              {
                text: 'Materi UGC tidak melalui proses verifikasi faktual oleh tim redaksi, dan pengelola telah mencantumkan keterangan/imbauan bahwa konten tersebut adalah buatan pengguna.',
              },
              {
                text: 'Pengguna bertanggung jawab penuh atas kebenaran informasi, kepatuhan hukum, dan hak kekayaan intelektual atas konten yang diunggahnya.',
              },
              {
                text: 'Pengelola berhak menyunting, menyembunyikan, atau menghapus UGC yang melanggar Syarat dan Ketentuan Layanan, mengandung hoaks berbahaya, ujaran kebencian, pornografi, CSAE, atau melanggar hukum.',
              },
            ],
          },
        ],
      },
      {
        id: 'ralat-hak-jawab',
        title: '5. Ralat, Koreksi & Hak Jawab',
        blocks: [
          {
            type: 'list',
            items: [
              {
                text: 'Apabila terdapat kekeliruan fakta pada produk redaksi, pembaruan atau ralat dilakukan secara terbuka disertai keterangan waktu pembaruan.',
              },
              {
                text: 'Pihak yang merasa dirugikan oleh pemberitaan berhak mengajukan hak jawab atau koreksi melalui halo@gents.my.id dengan subjek [REDAKSI] serta menyertakan tautan artikel dan penjelasan fakta yang relevan.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 13,
    slug: '/susunan-redaksi',
    category: 'Redaksi & Tata Kelola',
    navTitle: 'Susunan Redaksi',
    title: 'Susunan Redaksi gents',
    subtitle:
      'Struktur pengelolaan editorial dan operasional pemberitaan di platform gents (gents.my.id) di bawah naungan GBI Corp.',
    specialView: 'redaksi',
    sections: [
      {
        id: 'struktur-pengelolaan',
        title: 'Struktur Pengelolaan',
        blocks: [
          {
            type: 'paragraph',
            text: 'Halaman ini memuat struktur pengelolaan editorial dan operasional pemberitaan di platform gents (gents.my.id) di bawah naungan GBI Corp sebagai wujud transparansi dan akuntabilitas publik.',
          },
          {
            type: 'key-value',
            rows: [
              {
                label: 'Pemimpin Umum / Penanggung Jawab',
                value: 'Fadhil Al Anshor',
              },
              {
                label: 'Pemimpin Redaksi',
                value: '[Nama Lengkap]',
              },
              {
                label: 'Redaktur Pelaksana / Koordinator Liputan',
                value: '[Nama Lengkap]',
              },
              {
                label: 'Editor & Tim Kurasi Konten',
                value: '[Nama Lengkap]',
              },
              {
                label: 'Tim Multimedia & Kreatif Visual',
                value: '[Nama Lengkap]',
              },
              {
                label: 'Pengembangan Platform & Operasional Digital',
                value: '[Nama Lengkap]',
              },
            ],
          },
        ],
      },
      {
        id: 'catatan-kontributor-ugc',
        title: 'Catatan Kontributor & Konten Pengguna (UGC)',
        blocks: [
          {
            type: 'paragraph',
            text: 'Materi yang dipublikasikan sebagai produk redaksi dikelola sesuai Pedoman Media Siber. Adapun UGC (Layanan Publikasi Terbuka yang dibuat oleh pengguna) tidak diverifikasi secara faktual oleh redaksi dan telah ditandai sebagai konten buatan pengguna, sehingga tanggung jawab hukum dan faktual atas isinya melekat sepenuhnya pada masing-masing pengunggah.',
          },
        ],
      },
      {
        id: 'kontak-redaksi',
        title: 'Kontak Redaksi',
        blocks: [
          {
            type: 'callout',
            title: 'Korespondensi Redaksi',
            text: 'Untuk korespondensi redaksi, rilis pers, klarifikasi, koreksi berita, atau permohonan hak jawab, silakan hubungi halo@gents.my.id dengan mencantumkan subjek [REDAKSI].',
          },
        ],
      },
    ],
  },
  {
    number: 14,
    slug: '/batasan-tanggung-jawab',
    category: 'Redaksi & Tata Kelola',
    navTitle: 'Batasan Tanggung Jawab',
    title: 'Batasan Tanggung Jawab',
    subtitle:
      'Penjelasan ruang lingkup tanggung jawab GBI Corp sebagai pengelola platform gents (gents.my.id) atas penggunaan situs dan layanannya.',
    sections: [
      {
        id: 'ketersediaan-layanan',
        title: '1. Ketersediaan Layanan & Gangguan Teknis',
        blocks: [
          {
            type: 'paragraph',
            text: 'Layanan disediakan "sebagaimana adanya" (as is) dan "sebagaimana tersedia" (as available). Pengelola berupaya menjaga stabilitas dan keamanan sistem, namun tidak bertanggung jawab atas gangguan akses, keterlambatan, atau kehilangan data akibat pemeliharaan sistem, gangguan jaringan internet, kerusakan perangkat pengguna, kegagalan layanan pihak ketiga, maupun keadaan kahar (force majeure).',
          },
        ],
      },
      {
        id: 'konten-ugc-pihak-ketiga',
        title: '2. Konten Pengguna (UGC) & Pihak Ketiga',
        blocks: [
          {
            type: 'paragraph',
            text: 'Konten yang dipublikasikan oleh pengguna melalui layanan UGC tidak diverifikasi secara menyeluruh oleh pengelola dan telah ditandai sebagai konten buatan pengguna. Seluruh pernyataan, klaim, data, maupun materi di dalam UGC menjadi tanggung jawab penuh pengunggahnya. Pengelola tidak menjamin keakuratan atau kelengkapan setiap UGC, namun berhak meninjau, menyembunyikan, atau menghapus konten yang dilaporkan maupun melanggar Syarat dan Ketentuan Layanan.',
          },
        ],
      },
      {
        id: 'keputusan-pengguna',
        title: '3. Keputusan & Tindakan Pengguna',
        blocks: [
          {
            type: 'paragraph',
            text: 'Informasi, berita, opini, maupun diskusi yang tersedia di platform bersifat informatif dan edukatif, serta bukan merupakan nasihat hukum, finansial, investasi, atau medis yang mengikat. Segala keputusan dan risiko yang diambil pengguna berdasarkan informasi di platform menjadi tanggung jawab pengguna sepenuhnya.',
          },
        ],
      },
      {
        id: 'pengecualian-hukum',
        title: '4. Pengecualian Hukum',
        blocks: [
          {
            type: 'paragraph',
            text: 'Tidak ada ketentuan dalam halaman ini yang membatasi tanggung jawab yang tidak dapat dikecualikan berdasarkan hukum Indonesia, termasuk Undang-Undang Nomor 8 Tahun 1999 tentang Perlindungan Konsumen atau kelalaian berat dari pihak pengelola.',
          },
        ],
      },
    ],
  },
  {
    number: 15,
    slug: '/disclaimer',
    category: 'Redaksi & Tata Kelola',
    navTitle: 'Disclaimer',
    title: 'Disclaimer gents',
    subtitle:
      'Ketentuan penyangkalan umum terkait perbedaan konten redaksi & UGC, pembaruan informasi, tautan eksternal, dan kanal resmi.',
    sections: [
      {
        id: 'tujuan-informasi',
        title: 'Tujuan Penyajian Informasi',
        blocks: [
          {
            type: 'paragraph',
            text: 'Seluruh informasi, artikel, data, materi visual, dan percakapan yang tersedia di platform gents (gents.my.id) disajikan untuk tujuan informasi umum, wawasan, dan edukasi.',
          },
        ],
      },
      {
        id: 'poin-penting',
        title: 'Poin Penting Bagi Pengguna',
        blocks: [
          {
            type: 'list',
            items: [
              {
                lead: 'Perbedaan Konten Redaksi & UGC',
                text: 'Materi redaksi dikelola sesuai Pedoman Media Siber, sedangkan UGC (Layanan Publikasi Terbuka) tidak diverifikasi secara faktual oleh pengelola dan telah diimbau sebagai konten buatan pengguna sehingga kebenarannya merupakan tanggung jawab masing-masing pengunggah. Skor Reputasi maupun lencana verifikasi bukanlah jaminan mutlak kebenaran suatu konten.',
              },
              {
                lead: 'Pembaruan Informasi',
                text: 'Fakta dan data dapat berkembang setelah suatu materi dipublikasikan; pengelola berhak memperbarui atau menyesuaikan informasi redaksi sewaktu-waktu.',
              },
              {
                lead: 'Tautan & Layanan Eksternal',
                text: 'Situs kami dapat memuat tautan menuju situs atau layanan pihak ketiga. Pengelola tidak mengendalikan isi maupun kebijakan privasi situs eksternal tersebut.',
              },
              {
                lead: 'Kanal Resmi',
                text: 'Pastikan Anda selalu mengakses layanan resmi melalui domain https://gents.my.id serta berkomunikasi melalui email halo@gents.my.id dan WhatsApp resmi 0858 5248 8293 untuk menghindari penipuan yang mengatasnamakan gents atau GBI Corp.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    number: 16,
    slug: '/sengketa',
    category: 'Redaksi & Tata Kelola',
    navTitle: 'Penyelesaian Sengketa',
    title: 'Penyelesaian Sengketa & Pengaduan',
    subtitle:
      'Mekanisme penyelesaian yang adil, transparan, dan konstruktif atas setiap keberatan, laporan pelanggaran, maupun sengketa.',
    sections: [
      {
        id: 'prinsip-penyelesaian',
        title: 'Prinsip Penanganan Sengketa',
        blocks: [
          {
            type: 'paragraph',
            text: 'Platform gents (gents.my.id) mengedepankan penyelesaian yang adil, transparan, dan konstruktif atas setiap keberatan, laporan pelanggaran, maupun sengketa terkait konten dan layanan.',
          },
        ],
      },
      {
        id: 'tahapan-pengajuan',
        title: 'Tahapan Pengajuan & Penyelesaian',
        blocks: [
          {
            type: 'ordered-list',
            items: [
              {
                lead: 'Penyampaian Laporan Resmi',
                text: 'Pihak yang mengajukan keberatan mengirimkan permohonan tertulis ke halo@gents.my.id dengan subjek [PENGADUAN / SENGKETA] (atau [REDAKSI] untuk sengketa pemberitaan), disertai identitas yang jelas, tautan konten/referensi transaksi terkait, kronologi singkat, dan bukti pendukung.',
              },
              {
                lead: 'Verifikasi & Peninjauan',
                text: 'Tim redaksi atau tim pengelola memeriksa laporan yang masuk berdasarkan Pedoman Media Siber, Syarat dan Ketentuan Layanan, Standar Keselamatan Anak, serta catatan sistem terkait.',
              },
              {
                lead: 'Tindak Lanjut Penyelesaian',
                text: 'Untuk keberatan terkait produk redaksi, penyelesaian dapat berupa pemuatan ralat, koreksi fakta, atau pemenuhan hak jawab secara proporsional. Untuk keberatan terkait UGC, pelanggaran hak cipta, transaksi gentsPay/Berlangganan, atau sengketa akun, pengelola dapat melakukan pembatasan akses, penghapusan konten, pemulihan hak, atau penyesuaian administratif sesuai bukti sistem.',
              },
              {
                lead: 'Musyawarah & Ketentuan Hukum',
                text: 'Setiap perselisihan diselesaikan terlebih dahulu melalui musyawarah untuk mufakat terlebih dahulu. Apabila tidak tercapai kesepakatan, penyelesaian dilakukan sesuai mekanisme hukum yang berlaku di wilayah Republik Indonesia.',
              },
            ],
          },
        ],
      },
    ],
  },
];
