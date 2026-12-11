import { Seo } from '@/app/Seo';
import { seoContent } from '@/content/seo';
import { useLocale } from '@/i18n';
import { Hero } from '@/components/sections/Hero';
import { FeaturedFormats } from '@/components/sections/FeaturedFormats';
import { Situations } from '@/components/sections/Situations';
import { Process } from '@/components/sections/Process';
import { TeamPreview } from '@/components/sections/TeamPreview';
import { InternationalFlexibility } from '@/components/sections/InternationalFlexibility';
import { ContactForm } from '@/components/sections/ContactForm';
import { JsonLd } from '@/components/seo/JsonLd';

export function HomePage() {
  const locale = useLocale();
  const seo = seoContent[locale].home;
  return (
    <>
      <Seo title={seo.title} description={seo.description} path="/" />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: locale === 'ru' ? 'РАДАР EXECUTIVE' : 'RADAR EXECUTIVE',
          url: 'https://bureau.radarexec.ru/',
          email: 'prof@jgordeeva.ru',
        }}
      />
      <Hero />
      <FeaturedFormats />
      <Situations />
      <Process />
      <TeamPreview />
      <InternationalFlexibility />
      <ContactForm />
    </>
  );
}
