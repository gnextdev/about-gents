import { Mail, MessageCircle, Globe } from 'lucide-react';
import { getPagesByCategory } from '../data/pagesIndex';

interface FooterProps {
  onNavigate: (slug: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const grouped = getPagesByCategory();

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, slug: string) => {
    e.preventDefault();
    onNavigate(slug);
  };

  return (
    <footer className="border-t border-stone-200 bg-white text-stone-700">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand & Official Contact */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="inline-block font-display text-2xl font-extrabold tracking-tight text-[#111315]"
            >
              gents
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-stone-600">
              Platform digital social-news terpadu yang dikelola oleh{' '}
              <strong className="font-semibold text-[#111315]">GBI Corp</strong> untuk
              pembaca, komunitas, kreator, dan pelaku usaha di Indonesia.
            </p>
            <div className="space-y-2.5 pt-2 text-sm">
              <a
                href="mailto:halo@gents.my.id"
                className="flex items-center gap-2.5 text-stone-700 transition-colors hover:text-blue-700"
              >
                <Mail className="h-4 w-4 shrink-0 text-stone-500" aria-hidden="true" />
                <span>halo@gents.my.id</span>
              </a>
              <a
                href="https://wa.me/6285852488293"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-stone-700 transition-colors hover:text-blue-700"
              >
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-stone-500"
                  aria-hidden="true"
                />
                <span className="tabular-nums">WhatsApp 0858 5248 8293</span>
              </a>
              <a
                href="https://gents.my.id"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-stone-700 transition-colors hover:text-blue-700"
              >
                <Globe className="h-4 w-4 shrink-0 text-stone-500" aria-hidden="true" />
                <span>https://gents.my.id</span>
              </a>
            </div>
          </div>

          {/* All 20 Official Pages Directory */}
          <div className="lg:col-span-8 grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-5">
            {grouped.map((group) => (
              <div key={group.category} className="space-y-3">
                <h3 className="font-display text-xs font-semibold tracking-wide text-[#111315]">
                  {group.category}
                </h3>
                <ul className="space-y-2 text-sm">
                  {group.pages.map((page) => (
                    <li key={page.slug}>
                      <a
                        href={page.slug}
                        onClick={(e) => handleNav(e, page.slug)}
                        className="text-stone-600 transition-colors hover:text-blue-700"
                      >
                        {page.navTitle}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-stone-200 pt-6 text-xs text-stone-500 sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-nums">
            © 2026 GBI Corp · Ekosistem gents (gents.my.id). Seluruh hak cipta dilindungi.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/syarat-ketentuan"
              onClick={(e) => handleNav(e, '/syarat-ketentuan')}
              className="hover:text-[#111315]"
            >
              Syarat &amp; Ketentuan
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="/kebijakan-privasi"
              onClick={(e) => handleNav(e, '/kebijakan-privasi')}
              className="hover:text-[#111315]"
            >
              Kebijakan Privasi
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="/standar-keselamatan-anak"
              onClick={(e) => handleNav(e, '/standar-keselamatan-anak')}
              className="hover:text-[#111315]"
            >
              Keselamatan Anak
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
