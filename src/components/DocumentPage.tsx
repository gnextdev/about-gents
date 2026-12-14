import { ArrowLeft, ArrowRight } from 'lucide-react';
import { allOfficialPages } from '../data/pagesIndex';
import { OfficialPage } from '../data/types';
import { RichPageContent } from './RichPageContent';
import { FaqView } from './FaqView';
import { ContactView } from './ContactView';
import { CareerView } from './CareerView';

interface DocumentPageProps {
  page: OfficialPage;
  onNavigate: (slug: string) => void;
}

export function DocumentPage({ page, onNavigate }: DocumentPageProps) {
  const currentIndex = allOfficialPages.findIndex((p) => p.slug === page.slug);
  const prevPage = currentIndex > 0 ? allOfficialPages[currentIndex - 1] : null;
  const nextPage =
    currentIndex >= 0 && currentIndex < allOfficialPages.length - 1
      ? allOfficialPages[currentIndex + 1]
      : null;

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, slug: string) => {
    e.preventDefault();
    onNavigate(slug);
  };

  const isFaq = page.specialView === 'faq';

  return (
    <div
      className={`mx-auto px-4 py-8 sm:px-6 lg:px-8 lg:py-12 ${
        isFaq ? 'max-w-7xl' : 'max-w-4xl'
      }`}
    >
      <main>
        <article>
          {/* Breadcrumb & Metadata */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-stone-500"
          >
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="hover:text-[#111315]"
            >
              Beranda
            </a>
            <span aria-hidden="true">/</span>
            <span>{page.category}</span>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-[#111315]">{page.navTitle}</span>
          </nav>

          {/* Page Header */}
          <header className="mt-4 border-b border-stone-200 pb-7">
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
              <span className="font-mono">{page.slug}</span>
              {page.lastUpdated ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    Pembaruan Terakhir: {page.lastUpdated}
                  </span>
                </>
              ) : null}
            </div>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#111315] sm:text-4xl">
              {page.title}
            </h1>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-stone-600">
              {page.subtitle}
            </p>

            {/* On-Page Jump Links for Multi-Section Documents */}
            {page.sections.length > 2 &&
            page.specialView !== 'contact' &&
            page.specialView !== 'career' ? (
              <div className="mt-6 rounded-xl border border-stone-200 bg-white p-4">
                <p className="font-display text-xs font-bold text-stone-500">
                  Daftar Isi Halaman
                </p>
                <ul className="mt-2.5 grid grid-cols-1 gap-x-6 gap-y-1.5 sm:grid-cols-2">
                  {page.sections.map((sec) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        className="text-xs font-medium text-stone-700 hover:text-blue-700 hover:underline"
                      >
                        {sec.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </header>

          {/* Body View */}
          <div className="pt-8">
            {page.specialView === 'faq' ? (
              <FaqView onNavigate={onNavigate} />
            ) : page.specialView === 'contact' ? (
              <ContactView />
            ) : page.specialView === 'career' ? (
              <CareerView />
            ) : (
              <RichPageContent sections={page.sections} onNavigate={onNavigate} />
            )}
          </div>

          {/* Bottom Prev / Next Sequence */}
          <nav
            aria-label="Navigasi Halaman Berurutan"
            className="mt-14 grid grid-cols-1 gap-4 border-t border-stone-200 pt-8 sm:grid-cols-2"
          >
            {prevPage ? (
              <a
                href={prevPage.slug}
                onClick={(e) => handleNav(e, prevPage.slug)}
                className="group flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-4 transition-colors hover:border-blue-700/50"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Halaman Sebelumnya</span>
                </span>
                <span className="mt-1.5 font-display text-sm font-bold text-[#111315] group-hover:text-blue-700">
                  {prevPage.navTitle}
                </span>
              </a>
            ) : (
              <div />
            )}

            {nextPage ? (
              <a
                href={nextPage.slug}
                onClick={(e) => handleNav(e, nextPage.slug)}
                className="group flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-4 text-left transition-colors hover:border-blue-700/50 sm:text-right"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 sm:justify-end">
                  <span>Halaman Berikutnya</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="mt-1.5 font-display text-sm font-bold text-[#111315] group-hover:text-blue-700">
                  {nextPage.navTitle}
                </span>
              </a>
            ) : (
              <div />
            )}
          </nav>
        </article>
      </main>
    </div>
  );
}
