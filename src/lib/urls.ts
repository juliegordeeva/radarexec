import type { Locale } from '@/content/types';
import { localizedTo } from '@/i18n';

/** Канонический путь со слешем перед #fragment; .html / robots без слеша. */
export function withTrailingSlash(path: string): string {
  if (!path || path === '/') return '/';
  const hashIndex = path.indexOf('#');
  const hash = hashIndex >= 0 ? path.slice(hashIndex) : '';
  const base = hashIndex >= 0 ? path.slice(0, hashIndex) : path;
  if (!base || base === '/') return `/${hash}`;
  if (base.endsWith('.html') || base.endsWith('.xml') || base.endsWith('.txt')) {
    return `${base}${hash}`;
  }
  const normalized = base.endsWith('/') ? base : `${base}/`;
  return `${normalized}${hash}`;
}

/** Локализованный канонический путь (со слешем, кроме спец. файлов). */
export function localizedCanonical(path: string, locale: Locale): string {
  const hashIndex = path.indexOf('#');
  const hash = hashIndex >= 0 ? `#${path.slice(hashIndex + 1)}` : '';
  let base = hashIndex >= 0 ? path.slice(0, hashIndex) : path;
  if (!base) base = '/';

  // Strip trailing slash for localizedTo, then re-apply
  const logical = base === '/' ? '/' : base.replace(/\/$/, '');
  let localized = localizedTo(logical, locale);

  if (localized === '/en') localized = '/en/';
  else if (localized !== '/' && !localized.endsWith('.html') && !localized.endsWith('/')) {
    localized = `${localized}/`;
  }

  return `${localized}${hash}`;
}

export function absoluteUrl(path: string, site = 'https://bureau.radarexec.ru'): string {
  if (path.startsWith('http')) return path;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (normalized === '/') return `${site}/`;
  return `${site}${normalized}`;
}
