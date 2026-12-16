import { Link } from 'react-router-dom';
import { homeInternational } from '@/content/homeExtras';
import { localizedTo, useLocale } from '@/i18n';
import { Section } from '@/components/ui/Section';
import { Heading, BodyText } from '@/components/ui/Typography';

export function InternationalFlexibility() {
  const locale = useLocale();
  const c = homeInternational[locale];

  return (
    <Section id="international" theme="taupe">
      <div className="mx-auto max-w-[1080px]">
        <Heading as="h2" className="max-w-3xl text-ink">
          {c.headline}
        </Heading>
        <BodyText className="mt-5 max-w-3xl">{c.body}</BodyText>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          <Link
            to={localizedTo('/experts/', locale)}
            className="inline-flex min-h-[44px] items-center font-sans text-sm font-semibold text-accent"
          >
            {locale === 'ru' ? 'Эксперты бюро' : 'Our experts'} →
          </Link>
          <Link
            to={localizedTo('/forum-programs/', locale)}
            className="inline-flex min-h-[44px] items-center font-sans text-sm font-semibold text-accent"
          >
            {locale === 'ru' ? 'Программы Форума' : 'Forum programmes'} →
          </Link>
        </div>
      </div>
    </Section>
  );
}
