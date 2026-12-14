import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Search, X } from 'lucide-react';
import { allOfficialPages, getPagesByCategory } from '../data/pagesIndex';
import { MediaImage } from './MediaImage';
import heroImg from '../assets/images/hero_gents_ecosystem_1797187041700.jpg';
import newsImg from '../assets/images/feature_news_editorial_1797187043242.jpg';
import communityImg from '../assets/images/feature_community_circle_1797187043567.jpg';
import gentsightImg from '../assets/images/feature_gentsight_umkm_1797187043271.jpg';

interface HomePageProps {
  onNavigate: (slug: string) => void;
}

type PillarFilter = 'all' | 'media-sosial' | 'kreator-ekonomi';

const ecosystemPillars: {
  number: string;
  name: string;
  group: Exclude<PillarFilter, 'all'>;
  summary: string;
  slug: string;
}[] = [
  {
    number: '01',
    name: 'News',
    group: 'media-sosial',
    summary:
      'Layanan berita dan wawasan terkurasi seputar teknologi, budaya, sains, dan liputan Nusantara.',
    slug: '/news',
  },
  {
    number: '02',
    name: 'Gents',
    group: 'media-sosial',
    summary:
      'Ruang interaksi sosial umum melalui Feeds Gent untuk berbagi pemikiran dan menanggapi topik terkini.',
    slug: '/gents',
  },
  {
    number: '03',
    name: 'Circle',
    group: 'media-sosial',
    summary:
      'Komunitas daring berbasis minat, hobi, atau profesi agar diskusi berjalan lebih terarah.',
    slug: '/gents',
  },
  {
    number: '04',
    name: 'Message',
    group: 'media-sosial',
    summary:
      'Sarana pesan singkat pribadi terenkripsi ujung-ke-ujung (end-to-end encrypted) antar-pengguna.',
    slug: '/gents',
  },
  {
    number: '05',
    name: 'Pengguna Sekitar',
    group: 'media-sosial',
    summary:
      'Fitur penemuan pengguna gents di area terdekat berbasis jangkauan lokasi dengan kontrol privasi.',
    slug: '/gents',
  },
  {
    number: '06',
    name: 'Berlangganan',
    group: 'kreator-ekonomi',
    summary:
      'Fasilitas penjualan konten eksklusif bagi kreator serta akses keanggotaan tambahan bagi pembaca.',
    slug: '/berlangganan',
  },
  {
    number: '07',
    name: 'Gentsight',
    group: 'kreator-ekonomi',
    summary:
      'Layanan dukungan UMKM yang menghubungkan kreator dan KOL dengan brand dan komunitas.',
    slug: '/gentsight',
  },
  {
    number: '08',
    name: 'gentsPay',
    group: 'kreator-ekonomi',
    summary:
      'Dompet saldo dan pencatatan transaksi keuangan internal ekosistem gents yang praktis dan transparan.',
    slug: '/gentspay',
  },
  {
    number: '09',
    name: 'UGC',
    group: 'media-sosial',
    summary:
      'Layanan publikasi terbuka bagi pengguna untuk membagikan tulisan, opini, dan karya secara mandiri.',
    slug: '/pedoman-media-siber',
  },
];

const gentsValues = [
  {
    letter: 'G',
    title: 'Gagasan Konstruktif',
    desc: 'Menyajikan berita, ide, dan wawasan yang relevan serta membangun optimisme tanpa mengabaikan fakta.',
  },
  {
    letter: 'E',
    title: 'Edukatif',
    desc: 'Mendorong pemahaman yang jernih, literasi informasi yang sehat, serta ruang diskusi publik yang bermakna.',
  },
  {
    letter: 'N',
    title: 'Normatif',
    desc: 'Menjunjung tinggi etika, standar profesional, serta kepatuhan terhadap norma dan hukum yang berlaku.',
  },
  {
    letter: 'T',
    title: 'Transparansi',
    desc: 'Menjaga kejelasan standar etika pemberitaan, penandaan UGC, tata kelola data, dan keterbukaan komunikasi.',
  },
  {
    letter: 'S',
    title: 'Sinergi',
    desc: 'Mempertemukan pembaca, komunitas, kreator, dan pelaku usaha melalui dukungan UMKM dalam satu ekosistem.',
  },
];

const gbiCorpPillars = [
  {
    index: '01',
    title: 'Media',
    detail: 'Mengelola 4 merek media digital.',
  },
  {
    index: '02',
    title: 'Jobs Portal',
    detail: 'Portal informasi lowongan pekerjaan melalui merek lokercom.',
  },
  {
    index: '03',
    title: 'Agency',
    detail: 'Layanan periklanan dan dukungan pemasaran bagi pelaku usaha.',
  },
  {
    index: '04',
    title: 'Teknologi',
    detail: 'Unit pengembangan produk digital yang mengelola platform gents.',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const [pillarFilter, setPillarFilter] = useState<PillarFilter>('all');
  const [directoryQuery, setDirectoryQuery] = useState('');

  const visiblePillars = useMemo(() => {
    if (pillarFilter === 'all') return ecosystemPillars;
    return ecosystemPillars.filter((p) => p.group === pillarFilter);
  }, [pillarFilter]);

  const groupedPages = useMemo(() => {
    const q = directoryQuery.trim().toLowerCase();
    return getPagesByCategory()
      .map((group) => ({
        ...group,
        pages: group.pages.filter(
          (p) =>
            !q ||
            p.navTitle.toLowerCase().includes(q) ||
            p.title.toLowerCase().includes(q) ||
            p.subtitle.toLowerCase().includes(q) ||
            p.slug.toLowerCase().includes(q)
        ),
      }))
      .filter((g) => g.pages.length > 0);
  }, [directoryQuery]);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, slug: string) => {
    e.preventDefault();
    onNavigate(slug);
  };

  return (
    <div>
      {/* 1. Hero Section: 2-Column Split + Full-Width GBI Corp Strip */}
      <section className="border-b border-stone-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div className="space-y-5">
                <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#111315] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                  Satu ekosistem social-news untuk membaca, berdiskusi, dan berkolaborasi.
                </h1>
                <p className="max-w-xl text-pretty text-base leading-relaxed text-stone-600 sm:text-lg">
                  gents menyatukan artikel berita terkurasi, ruang interaksi komunitas,
                  ekosistem kreator, dukungan UMKM, hingga transaksi digital dalam satu
                  akun terpadu untuk masyarakat Indonesia—terutama{' '}
                  <span className="whitespace-nowrap">Generasi Z.</span>
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href="/platform"
                  onClick={(e) => handleNav(e, '/platform')}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-800 whitespace-nowrap shrink-0"
                >
                  <span>Jelajahi Platform</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="/tentang"
                  onClick={(e) => handleNav(e, '/tentang')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111315] underline decoration-stone-300 underline-offset-4 transition-colors hover:decoration-[#111315] whitespace-nowrap shrink-0"
                >
                  <span>Tentang gents &amp; GBI Corp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <MediaImage
                src={heroImg}
                alt="Tim redaksi dan kreator muda Indonesia berkolaborasi di ruang studio gents"
                className="aspect-[16/10] w-full rounded-xl border border-stone-200 lg:h-full lg:aspect-auto"
              />
            </div>
          </div>

          {/* 4-Column GBI Corp Strip */}
          <div className="mt-12 grid grid-cols-1 divide-y divide-stone-200 rounded-xl border border-stone-200 bg-[#FAFAF9] sm:grid-cols-2 sm:divide-y-0 md:grid-cols-4 md:divide-x">
            {gbiCorpPillars.map((pillar) => (
              <div key={pillar.index} className="p-5">
                <span className="font-mono text-xs font-medium text-stone-400 tabular-nums">
                  {pillar.index}
                </span>
                <h2 className="mt-1 font-display text-sm font-bold text-[#111315]">
                  GBI Corp · {pillar.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-stone-600">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. 9 Pilar Utama Ekosistem (Interactive Filter) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-stone-200 pb-6 md:flex-row md:items-end">
          <div className="space-y-2">
            <p className="text-xs font-medium text-blue-700">
              Pilar Utama Platform
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#111315] sm:text-3xl">
              Sembilan layanan terhubung dalam satu akun
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori pilar gents"
            className="inline-flex items-center gap-1 self-start rounded-lg bg-stone-200/70 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={pillarFilter === 'all'}
              onClick={() => setPillarFilter('all')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                pillarFilter === 'all'
                  ? 'bg-white text-[#111315] shadow-xs'
                  : 'text-stone-600 hover:text-[#111315]'
              }`}
            >
              Semua (9)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={pillarFilter === 'media-sosial'}
              onClick={() => setPillarFilter('media-sosial')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                pillarFilter === 'media-sosial'
                  ? 'bg-white text-[#111315] shadow-xs'
                  : 'text-stone-600 hover:text-[#111315]'
              }`}
            >
              Berita &amp; Sosial
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={pillarFilter === 'kreator-ekonomi'}
              onClick={() => setPillarFilter('kreator-ekonomi')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                pillarFilter === 'kreator-ekonomi'
                  ? 'bg-white text-[#111315] shadow-xs'
                  : 'text-stone-600 hover:text-[#111315]'
              }`}
            >
              Kreator &amp; Ekonomi
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePillars.map((pillar) => (
            <a
              key={pillar.number}
              href={pillar.slug}
              onClick={(e) => handleNav(e, pillar.slug)}
              className="group flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-6 transition-colors duration-150 hover:border-blue-700/50"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-medium text-stone-400 tabular-nums">
                    {pillar.number}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-stone-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-700"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-[#111315] group-hover:text-blue-700">
                  {pillar.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  {pillar.summary}
                </p>
              </div>
              <span className="mt-5 inline-block text-xs font-semibold text-stone-700 group-hover:text-blue-700">
                Buka halaman layanan
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* 3. Editorial Feature Showcase (Asymmetric Visual Grid) */}
      <section className="border-y border-stone-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium text-blue-700">
              Pengalaman Terintegrasi
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#111315] sm:text-3xl">
              Dari ruang redaksi hingga dukungan UMKM lokal
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <a
              href="/news"
              onClick={(e) => handleNav(e, '/news')}
              className="group block space-y-3"
            >
              <MediaImage
                src={newsImg}
                alt="Meja editorial digital News gents"
                className="aspect-[4/3] w-full rounded-xl border border-stone-200"
              />
              <div className="space-y-1">
                <p className="text-xs text-stone-500">
                  News · Pedoman Media Siber
                </p>
                <h3 className="font-display text-lg font-bold text-[#111315] group-hover:text-blue-700">
                  Kabar Pilihan, Liputan Nusantara &amp; Rubrik Wawasan
                </h3>
                <p className="text-sm leading-relaxed text-stone-600">
                  Produk jurnalistik redaksi disertai ruang partisipasi UGC yang
                  terhubung langsung ke diskusi komunitas.
                </p>
              </div>
            </a>

            <a
              href="/gents"
              onClick={(e) => handleNav(e, '/gents')}
              className="group block space-y-3"
            >
              <MediaImage
                src={communityImg}
                alt="Diskusi komunitas Circle di ruang kreatif modern"
                className="aspect-[4/3] w-full rounded-xl border border-stone-200"
              />
              <div className="space-y-1">
                <p className="text-xs text-stone-500">
                  Gents &amp; Circle · Message · Pengguna Sekitar
                </p>
                <h3 className="font-display text-lg font-bold text-[#111315] group-hover:text-blue-700">
                  Percakapan Sehat di Feeds Gent &amp; Komunitas Circle
                </h3>
                <p className="text-sm leading-relaxed text-stone-600">
                  Diskusi berbasis minat dengan sistem Skor Reputasi, obrolan pribadi
                  terenkripsi, dan penemuan jejaring sekitar.
                </p>
              </div>
            </a>

            <a
              href="/gentsight"
              onClick={(e) => handleNav(e, '/gentsight')}
              className="group block space-y-3"
            >
              <MediaImage
                src={gentsightImg}
                alt="Kolaborasi kreator konten dan pemilik UMKM kopi lokal melalui Gentsight"
                className="aspect-[4/3] w-full rounded-xl border border-stone-200"
              />
              <div className="space-y-1">
                <p className="text-xs text-stone-500">
                  Gentsight · Berlangganan · gentsPay
                </p>
                <h3 className="font-display text-lg font-bold text-[#111315] group-hover:text-blue-700">
                  Kolaborasi Kreator, Brand &amp; Dukungan UMKM
                </h3>
                <p className="text-sm leading-relaxed text-stone-600">
                  Menghubungkan kreator dan KOL dengan pelaku UMKM serta memfasilitasi
                  konten eksklusif melalui dompet gentsPay.
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* 4. Nilai Utama (G-E-N-T-S) */}
      <section className="bg-[#111315] text-stone-100">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium text-blue-400">
              Nilai Utama Kami
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Lima prinsip yang menjaga kualitas ekosistem G-E-N-T-S
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-stone-800 bg-stone-800 sm:grid-cols-2 lg:grid-cols-5">
            {gentsValues.map((item) => (
              <div key={item.letter} className="bg-[#16191D] p-6">
                <span className="font-display text-3xl font-extrabold text-blue-400">
                  {item.letter}
                </span>
                <h3 className="mt-3 font-display text-base font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-300">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Direktori Lengkap 20 Halaman Resmi */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-stone-200 pb-6 md:flex-row md:items-end">
          <div className="space-y-2">
            <p className="text-xs font-medium text-blue-700">
              Indeks Dokumen &amp; Halaman Resmi
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#111315] sm:text-3xl">
              Seluruh halaman informasi, kebijakan, dan tata kelola ({allOfficialPages.length})
            </h2>
          </div>

          <div className="relative w-full md:w-80">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={directoryQuery}
              onChange={(e) => setDirectoryQuery(e.target.value)}
              placeholder="Cari halaman (mis. privasi, sengketa, karir)..."
              aria-label="Cari halaman resmi gents"
              className="w-full rounded-lg border border-stone-300 bg-white py-2.5 pl-10 pr-9 text-sm text-[#111315] placeholder:text-stone-400 focus:border-blue-700 focus:outline-none"
            />
            {directoryQuery ? (
              <button
                type="button"
                onClick={() => setDirectoryQuery('')}
                aria-label="Hapus pencarian halaman"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-stone-400 hover:text-stone-700"
              >
                <X className="h-4 w-4" />
              </button>
            ) : null}
          </div>
        </div>

        <div className="mt-8 space-y-10">
          {groupedPages.map((group) => (
            <div key={group.category} className="space-y-3">
              <h3 className="font-display text-sm font-bold text-stone-500">
                {group.category}
              </h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {group.pages.map((page) => (
                  <a
                    key={page.slug}
                    href={page.slug}
                    onClick={(e) => handleNav(e, page.slug)}
                    className="group flex items-start justify-between gap-4 rounded-xl border border-stone-200 bg-white p-4 transition-colors duration-150 hover:border-blue-700/50"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-stone-400">
                        <span className="font-mono tabular-nums">
                          {String(page.number).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">/</span>
                        <span className="font-mono">{page.slug}</span>
                      </div>
                      <h4 className="font-display text-sm font-bold text-[#111315] group-hover:text-blue-700">
                        {page.navTitle}
                      </h4>
                      <p className="line-clamp-2 text-xs leading-relaxed text-stone-600">
                        {page.subtitle}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="mt-1 h-4 w-4 shrink-0 text-stone-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-700"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
