import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { SearchModal } from './SearchModal';

interface HeaderProps {
  currentPath: string;
  onNavigate: (slug: string) => void;
}

interface DropdownLink {
  label: string;
  description: string;
  slug: string;
}

interface DropdownCategory {
  id: 'tentang' | 'layanan' | 'kebijakan';
  label: string;
  columns?: 1 | 2;
  items: DropdownLink[];
}

const dropdownCategories: DropdownCategory[] = [
  {
    id: 'tentang',
    label: 'Tentang',
    columns: 1,
    items: [
      {
        label: 'Tentang Kami',
        description: 'Apa itu gents, nilai G-E-N-T-S & GBI Corp',
        slug: '/tentang',
      },
      {
        label: 'Platform & Fitur',
        description: 'Ringkasan 9 pilar layanan ekosistem gents',
        slug: '/platform',
      },
      {
        label: 'Susunan Redaksi',
        description: 'Struktur pengelola editorial & penanggung jawab',
        slug: '/susunan-redaksi',
      },
      {
        label: 'Karir',
        description: 'Peluang kontribusi di GBI Corp & gents',
        slug: '/karir',
      },
      {
        label: 'Catatan Rilis',
        description: 'Pembaruan fitur dan kepatuhan platform',
        slug: '/catatan-rilis',
      },
    ],
  },
  {
    id: 'layanan',
    label: 'Layanan',
    columns: 1,
    items: [
      {
        label: 'News',
        description: 'Layanan berita terkurasi & liputan Nusantara',
        slug: '/news',
      },
      {
        label: 'Gents & Circle',
        description: 'Feeds Gent, komunitas Circle, Message & Lokasi',
        slug: '/gents',
      },
      {
        label: 'Berlangganan',
        description: 'Konten eksklusif kreator & keanggotaan',
        slug: '/berlangganan',
      },
      {
        label: 'Gentsight',
        description: 'Dukungan UMKM & kolaborasi kreator/KOL',
        slug: '/gentsight',
      },
      {
        label: 'gentsPay',
        description: 'Dompet saldo & pencatatan transaksi internal',
        slug: '/gentspay',
      },
    ],
  },
  {
    id: 'kebijakan',
    label: 'Kebijakan',
    columns: 2,
    items: [
      {
        label: 'Syarat & Ketentuan',
        description: 'Aturan layanan, akun, dan UGC',
        slug: '/syarat-ketentuan',
      },
      {
        label: 'Kebijakan Privasi',
        description: 'Perlindungan data pribadi sesuai UU PDP',
        slug: '/kebijakan-privasi',
      },
      {
        label: 'Kebijakan Cookie',
        description: 'Pengelolaan cookie & kunci lokal Message',
        slug: '/kebijakan-cookie',
      },
      {
        label: 'Standar Keselamatan Anak',
        description: 'Toleransi nol CSAE/CSAM & batas usia 16+',
        slug: '/standar-keselamatan-anak',
      },
      {
        label: 'Pedoman Media Siber',
        description: 'Verifikasi redaksi, ralat & hak jawab',
        slug: '/pedoman-media-siber',
      },
      {
        label: 'Batasan Tanggung Jawab',
        description: 'Ruang lingkup kewajiban pengelola',
        slug: '/batasan-tanggung-jawab',
      },
      {
        label: 'Disclaimer',
        description: 'Perbedaan redaksi/UGC & kanal resmi',
        slug: '/disclaimer',
      },
      {
        label: 'Penyelesaian Sengketa',
        description: 'Mekanisme pengaduan & musyawarah',
        slug: '/sengketa',
      },
    ],
  },
];

function isCategoryActive(category: DropdownCategory, currentPath: string): boolean {
  if (category.id === 'tentang' && currentPath === '/platform-kami') return true;
  if (category.id === 'kebijakan' && currentPath === '/ketentuan-layanan') return true;
  return category.items.some((item) => item.slug === currentPath);
}

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [openDropdown, setOpenDropdown] = useState<DropdownCategory['id'] | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<DropdownCategory['id'] | null>(
    'tentang'
  );
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpenDropdown(null);
        setSearchOpen((prev) => !prev);
      }
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    slug: string
  ) => {
    e.preventDefault();
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigate(slug);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/90 bg-[#FAFAF9]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand wordmark only */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="font-display text-xl font-extrabold tracking-tight text-[#111315] whitespace-nowrap shrink-0"
        >
          gents
        </a>

        {/* Zone 2: Category Dropdown Navigation (Tentang, Layanan, Kebijakan) + Bantuan */}
        <nav
          ref={navRef}
          aria-label="Navigasi Utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600"
        >
          {dropdownCategories.map((category) => {
            const isOpen = openDropdown === category.id;
            const isActive = isCategoryActive(category, currentPath);

            return (
              <div key={category.id} className="relative">
                <button
                  type="button"
                  onClick={() =>
                    setOpenDropdown((prev) =>
                      prev === category.id ? null : category.id
                    )
                  }
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  className={`relative inline-flex items-center gap-1 py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive || isOpen
                      ? 'text-[#111315] font-semibold'
                      : 'text-stone-600 hover:text-[#111315]'
                  }`}
                >
                  <span>{category.label}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-blue-700' : 'text-stone-400'
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-0.5 bg-blue-700 transition-opacity duration-150 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </button>

                {isOpen ? (
                  <div
                    role="menu"
                    aria-label={`Menu ${category.label}`}
                    className="absolute left-0 top-full z-50 mt-3 w-64 space-y-0.5 rounded-xl border border-stone-200 bg-white p-1.5 shadow-xl"
                  >
                    {category.items.map((item) => {
                      const itemActive = currentPath === item.slug;
                      return (
                        <a
                          key={item.slug}
                          role="menuitem"
                          href={item.slug}
                          onClick={(e) => handleLinkClick(e, item.slug)}
                          className={`block rounded-lg px-3 py-2 text-sm transition-colors duration-150 ${
                            itemActive
                              ? 'bg-blue-50 font-semibold text-blue-700'
                              : 'font-medium text-[#111315] hover:bg-stone-50'
                          }`}
                        >
                          {item.label}
                        </a>
                      );
                    })}
                  </div>
                ) : null}
              </div>
            );
          })}

          <a
            href="/bantuan"
            onClick={(e) => handleLinkClick(e, '/bantuan')}
            className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
              currentPath === '/bantuan' || currentPath === '/pusat-bantuan'
                ? 'text-[#111315] font-semibold'
                : 'text-stone-600 hover:text-[#111315]'
            }`}
          >
            Bantuan
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 -bottom-0.5 h-0.5 bg-blue-700 transition-opacity duration-150 ${
                currentPath === '/bantuan' || currentPath === '/pusat-bantuan'
                  ? 'opacity-100'
                  : 'opacity-0'
              }`}
            />
          </a>
        </nav>

        {/* Zone 3: Primary action + search icon (+ mobile menu trigger on <md) */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="/kontak-kami"
            onClick={(e) => handleLinkClick(e, '/kontak-kami')}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#111315] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-blue-700 whitespace-nowrap shrink-0"
          >
            Hubungi Kami
          </a>
          <button
            type="button"
            onClick={() => {
              setOpenDropdown(null);
              setMobileOpen(false);
              setSearchOpen(true);
            }}
            aria-label="Cari halaman atau FAQ"
            title="Cari (Ctrl+K)"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-stone-200 bg-white text-[#111315] transition-colors duration-150 hover:border-stone-300 hover:bg-stone-50"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-stone-200 bg-white text-[#111315] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer with Category Dropdowns */}
      {mobileOpen ? (
        <div className="max-h-[82vh] overflow-y-auto border-t border-stone-200 bg-white px-4 py-4 shadow-lg md:hidden">
          <nav aria-label="Menu Mobile" className="flex flex-col gap-1.5">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                currentPath === '/'
                  ? 'bg-stone-100 text-[#111315] font-semibold'
                  : 'text-stone-700 hover:bg-stone-50'
              }`}
            >
              Beranda
            </a>

            {dropdownCategories.map((category) => {
              const expanded = mobileExpanded === category.id;
              const active = isCategoryActive(category, currentPath);
              return (
                <div
                  key={category.id}
                  className="rounded-lg border border-stone-200/80 bg-[#FAFAF9]"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setMobileExpanded((prev) =>
                        prev === category.id ? null : category.id
                      )
                    }
                    aria-expanded={expanded}
                    className={`flex w-full items-center justify-between px-3 py-2.5 text-sm ${
                      active
                        ? 'font-semibold text-blue-700'
                        : 'font-medium text-[#111315]'
                    }`}
                  >
                    <span>{category.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-stone-400 transition-transform duration-150 ${
                        expanded ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {expanded ? (
                    <div className="space-y-0.5 border-t border-stone-200/80 bg-white p-1.5">
                      {category.items.map((item) => (
                        <a
                          key={item.slug}
                          href={item.slug}
                          onClick={(e) => handleLinkClick(e, item.slug)}
                          className={`block rounded-md px-3 py-2 text-sm ${
                            currentPath === item.slug
                              ? 'bg-blue-50 font-semibold text-blue-700'
                              : 'text-stone-700 hover:bg-stone-50'
                          }`}
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })}

            <a
              href="/bantuan"
              onClick={(e) => handleLinkClick(e, '/bantuan')}
              className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                currentPath === '/bantuan' || currentPath === '/pusat-bantuan'
                  ? 'bg-stone-100 text-[#111315] font-semibold'
                  : 'text-stone-700 hover:bg-stone-50'
              }`}
            >
              Bantuan (FAQ)
            </a>

            <a
              href="/kontak-kami"
              onClick={(e) => handleLinkClick(e, '/kontak-kami')}
              className="mt-2 inline-flex items-center justify-center rounded-lg bg-[#111315] px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Hubungi Kami
            </a>
          </nav>
        </div>
      ) : null}

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={onNavigate}
      />
    </header>
  );
}
