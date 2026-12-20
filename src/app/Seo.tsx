import { Helmet } from 'react-helmet-async';
import { useLocale } from '@/i18n';
import { absoluteUrl, localizedCanonical } from '@/lib/urls';

export const SITE_URL = 'https://bureau.radarexec.ru';

interface SeoProps {
  title: string;
  description: string;
  /** Логический путь без языкового префикса, например '/practices'. */
  path: string;
  noAlternates?: boolean;
  ogType?: 'website' | 'article';
}

export function Seo({ title, description, path, noAlternates, ogType = 'website' }: SeoProps) {
  const locale = useLocale();
  const canonicalPath = localizedCanonical(path, locale);
  const ruPath = localizedCanonical(path, 'ru');
  const enPath = localizedCanonical(path, 'en');
  const canonical = absoluteUrl(canonicalPath);
  const ruUrl = absoluteUrl(ruPath);
  const enUrl = absoluteUrl(enPath);

  return (
    <Helmet>
      <html lang={locale} />
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      {!noAlternates && <link rel="alternate" hrefLang="ru" href={ruUrl} />}
      {!noAlternates && <link rel="alternate" hrefLang="en" href={enUrl} />}
      {!noAlternates && <link rel="alternate" hrefLang="x-default" href={ruUrl} />}
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:locale" content={locale === 'ru' ? 'ru_RU' : 'en_US'} />
    </Helmet>
  );
}
