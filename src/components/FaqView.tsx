import { useState } from 'react';
import { ChevronDown, Mail, MessageCircle } from 'lucide-react';
import { faqCategories } from '../data/pagesPart3';

interface FaqViewProps {
  onNavigate: (slug: string) => void;
}

export function FaqView({ onNavigate }: FaqViewProps) {
  const [activeCategory, setActiveCategory] = useState<string>(faqCategories[0].id);
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    'siapa-pengguna': true,
    'cara-posting-feeds': true,
  });

  const currentCategory =
    faqCategories.find((cat) => cat.id === activeCategory) || faqCategories[0];

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAllVisible = () => {
    const next: Record<string, boolean> = { ...openIds };
    currentCategory.items.forEach((item) => {
      next[item.id] = true;
    });
    setOpenIds(next);
  };

  const collapseAllVisible = () => {
    const next: Record<string, boolean> = { ...openIds };
    currentCategory.items.forEach((item) => {
      delete next[item.id];
    });
    setOpenIds(next);
  };

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
      {/* Left Side: Topic Selector Panel */}
      <div className="space-y-3 rounded-xl border border-stone-200 bg-white p-4 md:sticky md:top-24 md:col-span-4">
        <div className="flex items-center justify-between gap-2 px-1">
          <p className="font-display text-xs font-bold text-stone-500 whitespace-nowrap">
            Topik Bantuan
          </p>
          <span className="text-xs text-stone-400 tabular-nums whitespace-nowrap">
            {currentCategory.items.length} tanya
          </span>
        </div>

        <div className="space-y-1">
          {faqCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#111315] text-white'
                    : 'text-stone-700 hover:bg-stone-100'
                }`}
              >
                <span className="truncate">{cat.title}</span>
                <span
                  className={`tabular-nums shrink-0 ${
                    isActive ? 'text-stone-300' : 'text-stone-400'
                  }`}
                >
                  {cat.items.length}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-stone-100 pt-3 text-xs text-stone-600 whitespace-nowrap">
          <button
            type="button"
            onClick={expandAllVisible}
            className="font-medium hover:text-blue-700"
          >
            Buka semua
          </button>
          <button
            type="button"
            onClick={collapseAllVisible}
            className="font-medium hover:text-blue-700"
          >
            Tutup semua
          </button>
        </div>
      </div>

      {/* Right Side: Per-Topic FAQ Content */}
      <div className="space-y-8 md:col-span-8">
        <section id={currentCategory.id} className="space-y-3">
          <h2 className="font-display text-lg font-bold text-[#111315] sm:text-xl">
            {currentCategory.title}
          </h2>
          <div className="divide-y divide-stone-200 rounded-xl border border-stone-200 bg-white">
            {currentCategory.items.map((item) => {
              const isOpen = Boolean(openIds[item.id]);
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-stone-50"
                  >
                    <span className="font-display text-sm font-semibold text-[#111315] sm:text-base">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-stone-500 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen ? (
                    <div className="space-y-2.5 border-t border-stone-100 bg-stone-50/50 px-5 py-4 text-sm leading-relaxed text-stone-700">
                      {item.answer.map((paragraph, i) => (
                        <p key={i}>{paragraph}</p>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </section>

        {/* Direct Support Footer Box */}
        <div className="flex flex-col justify-between gap-4 rounded-xl border border-stone-200 bg-white p-6 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <h3 className="font-display text-base font-bold text-[#111315]">
              Masih membutuhkan bantuan lebih lanjut?
            </h3>
            <p className="text-sm text-stone-600">
              Hubungi tim dukungan gents melalui email resmi atau WhatsApp dengan
              menyertakan detail akun Anda.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="/kontak-kami"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/kontak-kami');
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-[#111315] px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-700 whitespace-nowrap"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Buka Halaman Kontak</span>
            </a>
            <a
              href="https://wa.me/6285852488293"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#111315] hover:bg-stone-50 whitespace-nowrap tabular-nums"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>0858 5248 8293</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
