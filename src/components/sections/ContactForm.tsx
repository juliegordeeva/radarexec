import { formContent } from '@/content/form';
import { useLocale } from '@/i18n';
import { Section } from '@/components/ui/Section';
import { Heading, BodyText } from '@/components/ui/Typography';
import { EmailCta } from '@/components/ui/EmailCta';
import { CONSENT_PAGE_URL, PRIVACY_PAGE_URL } from '@/lib/contact';

/** Контактный блок: mailto-путь по ТЗ, без формы и рассылочного чекбокса. */
export function ContactForm() {
  const locale = useLocale();
  const content = formContent[locale];

  return (
    <Section id={content.meta.id} theme="light">
      <Heading as="h2" className="max-w-xl">
        {content.headline}
      </Heading>
      <BodyText className="mt-6 max-w-2xl text-graphite-deep/70">{content.intro}</BodyText>
      <div className="mt-10">
        <EmailCta context="general" theme="light" placement="home-contact" />
      </div>
      <p className="mt-8 max-w-2xl font-sans text-sm text-stone">
        {content.consentPd.prefix}{' '}
        <a href={CONSENT_PAGE_URL} className="underline decoration-champagne/50 underline-offset-2">
          {content.consentPd.consentLink}
        </a>{' '}
        {content.consentPd.and}{' '}
        <a href={PRIVACY_PAGE_URL} className="underline decoration-champagne/50 underline-offset-2">
          {content.consentPd.privacyLink}
        </a>
        .
      </p>
      <p className="mt-4 font-sans text-sm text-stone">{content.microcopy}</p>
    </Section>
  );
}
