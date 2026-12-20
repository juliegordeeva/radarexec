export function assetUrl(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
}

/** Deterministic grouping so SSR Node and browser Intl cannot diverge on spaces. */
export function formatGroupedNumber(value: number, locale: 'ru' | 'en'): string {
  const sign = value < 0 ? '-' : '';
  const digits = String(Math.trunc(Math.abs(value)));
  const grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, locale === 'ru' ? '\u00a0' : ',');
  return `${sign}${grouped}`;
}

export function cn(...inputs: (string | false | undefined | null)[]) {
  return inputs.filter(Boolean).join(' ');
}

export function scrollToSection(href: string) {
  const id = href.replace('#', '');
  const element = document.getElementById(id);
  if (!element) return;
  const nextHash = `#${id}`;
  if (window.location.hash !== nextHash) {
    window.history.pushState(null, '', `${window.location.pathname}${window.location.search}${nextHash}`);
  }
  element.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
