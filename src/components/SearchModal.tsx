import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { allOfficialPages } from '../data/pagesIndex';
import { faqCategories } from '../data/pagesPart3';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (slug: string) => void;
}

interface SearchResult {
  id: string;
  title: string;
  meta: string;
  slug: string;
}

export function SearchModal({ open, onClose, onNavigate }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  const results = useMemo<SearchResult[]>(() => {
    const q = query.trim().toLowerCase();

    if (!q) {
      return allOfficialPages.slice(0, 6).map((p) => ({
        id: `page-${p.slug}`,
        title: p.navTitle,
        meta: `${p.category} · ${p.slug}`,
        slug: p.slug,
      }));
    }

    const pageMatches: SearchResult[] = allOfficialPages
      .filter((page) => {
        const inHeader =
          page.title.toLowerCase().includes(q) ||
          page.navTitle.toLowerCase().includes(q) ||
          page.subtitle.toLowerCase().includes(q) ||
          page.slug.toLowerCase().includes(q);
        const inSections = page.sections.some(
          (sec) =>
            sec.title.toLowerCase().includes(q) ||
            JSON.stringify(sec.blocks).toLowerCase().includes(q)
        );
        return inHeader || inSections;
      })
      .map((p) => ({
        id: `page-${p.slug}`,
        title: p.title,
        meta: `${p.category} · ${p.slug}`,
        slug: p.slug,
      }));

    const faqMatches: SearchResult[] = faqCategories.flatMap((cat) =>
      cat.items
        .filter(
          (item) =>
            item.question.toLowerCase().includes(q) ||
            item.answer.some((a) => a.toLowerCase().includes(q))
        )
        .map((item) => ({
          id: `faq-${item.id}`,
          title: item.question,
          meta: `FAQ · ${cat.title}`,
          slug: '/bantuan',
        }))
    );

    return [...pageMatches, ...faqMatches].slice(0, 12);
  }, [query]);

  if (!open) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Pencarian Ekosistem gents"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-16 sm:pt-24 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-stone-200 px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-stone-400" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari halaman, kebijakan, layanan, atau FAQ..."
            aria-label="Kata kunci pencarian"
            className="w-full bg-transparent text-sm text-[#111315] placeholder:text-stone-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pencarian"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-stone-400 transition-colors hover:bg-stone-100 hover:text-[#111315]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="font-display text-sm font-semibold text-[#111315]">
                Tidak ada hasil untuk &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-xs text-stone-500">
                Coba kata kunci seperti News, gentsPay, UU PDP, Redaksi, atau Karir.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-stone-100">
              <p className="px-3 py-1.5 font-display text-xs font-semibold text-stone-400">
                {query.trim() ? 'Hasil Pencarian' : 'Halaman Utama'}
              </p>
              {results.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onNavigate(item.slug);
                    onClose();
                  }}
                  className="group flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left transition-colors hover:bg-stone-50"
                >
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-semibold text-[#111315] group-hover:text-blue-700">
                      {item.title}
                    </p>
                    <p className="mt-0.5 truncate font-mono text-[11px] text-stone-500">
                      {item.meta}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-stone-400 group-hover:text-blue-700"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
