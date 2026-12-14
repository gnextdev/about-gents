/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { DocumentPage } from './components/DocumentPage';
import { findPageByPath, normalizePath } from './data/pagesIndex';

function getInitialPath(): string {
  const hash = window.location.hash;
  if (hash && hash.startsWith('#/')) {
    return normalizePath(hash.slice(1));
  }
  return normalizePath(window.location.pathname);
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(getInitialPath);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(getInitialPath());
    };
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  const matchedPage = findPageByPath(currentPath);

  useEffect(() => {
    const canonicalPath = matchedPage ? matchedPage.slug : currentPath === '/' ? '/' : currentPath;
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.setAttribute('href', `https://platform.gents.my.id${canonicalPath}`);
    }

    if (currentPath === '/') {
      document.title = 'gents — Ekosistem Social-News & Kreator Indonesia | platform.gents.my.id';
    } else if (matchedPage) {
      document.title = `${matchedPage.title} — gents (platform.gents.my.id)`;
    } else {
      document.title = 'Halaman Tidak Ditemukan — gents (platform.gents.my.id)';
    }
  }, [currentPath, matchedPage]);

  const handleNavigate = useCallback((targetSlug: string) => {
    const normalized = normalizePath(targetSlug);
    if (window.location.protocol === 'file:') {
      window.location.hash = `#${normalized}`;
    } else {
      window.history.pushState({}, '', normalized);
    }
    setCurrentPath(normalized);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAF9] text-[#111315]">
      <Header
        currentPath={matchedPage ? matchedPage.slug : currentPath}
        onNavigate={handleNavigate}
      />

      <div className="flex-1">
        {currentPath === '/' ? (
          <HomePage onNavigate={handleNavigate} />
        ) : matchedPage ? (
          <DocumentPage page={matchedPage} onNavigate={handleNavigate} />
        ) : (
          <main className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
            <p className="font-mono text-xs font-medium text-stone-500">404</p>
            <h1 className="mt-2 font-display text-3xl font-extrabold text-[#111315]">
              Halaman tidak ditemukan
            </h1>
            <p className="mt-3 text-base text-stone-600">
              Tautan yang Anda tuju tidak tersedia di ekosistem gents. Anda dapat
              kembali ke beranda atau membuka Pusat Bantuan.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate('/');
                }}
                className="rounded-lg bg-[#111315] px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Kembali ke Beranda
              </a>
              <a
                href="/bantuan"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate('/bantuan');
                }}
                className="rounded-lg border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#111315] hover:bg-stone-50"
              >
                Pusat Bantuan (FAQ)
              </a>
            </div>
          </main>
        )}
      </div>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
