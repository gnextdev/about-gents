import { pagesPart1 } from './pagesPart1';
import { pagesPart2 } from './pagesPart2';
import { pagesPart3 } from './pagesPart3';
import { OfficialPage, PageCategory } from './types';

export const allOfficialPages: OfficialPage[] = [
  ...pagesPart1,
  ...pagesPart2,
  ...pagesPart3,
];

export const categoryOrder: PageCategory[] = [
  'Ekosistem',
  'Layanan',
  'Kebijakan & Hukum',
  'Redaksi & Tata Kelola',
  'Dukungan & Perusahaan',
];

export function normalizePath(rawPath: string): string {
  const clean = rawPath.split('?')[0].split('#')[0].trim();
  if (!clean || clean === '/') return '/';
  return clean.endsWith('/') ? clean.slice(0, -1) : clean;
}

export function findPageByPath(path: string): OfficialPage | undefined {
  const normalized = normalizePath(path);
  return allOfficialPages.find(
    (page) =>
      page.slug === normalized ||
      (page.aliases && page.aliases.includes(normalized))
  );
}

export function getPagesByCategory(): {
  category: PageCategory;
  pages: OfficialPage[];
}[] {
  return categoryOrder.map((category) => ({
    category,
    pages: allOfficialPages.filter((p) => p.category === category),
  }));
}
