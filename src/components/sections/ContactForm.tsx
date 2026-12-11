import { formContent } from '@/content/form';
import { finalCtaContent } from '@/content/finalCta';
import { useLocale } from '@/i18n';
import { Section } from '@/components/ui/Section';
import { Heading, BodyText } from '@/components/ui/Typography';
import { EmailCta } from '@/components/ui/EmailCta';
import { CONSENT_PAGE_URL, PRIVACY_PAGE_URL } from '@/lib/contact';

/** Один контактный блок: якоря #final-cta и #contact (аудит 11.12). */
export function ContactForm() {
  const locale = useLocale();
  const content = formContent[locale];
  const final = finalCtaContent[locale];

  return (
    <Section id="contact" theme="light" className="border-t border-line">
      <div id="final-cta">
        <Heading as="h2" className="max-w-xl text-ink">
          {final.headline}
        </Heading>
        <BodyText className="mt-4 max-w-prose">{final.body}</BodyText>
        <Heading as="h3" className="mt-10 text-ink">
          {content.headline}
        </Heading>
        <BodyText className="mt-3 max-w-prose">{content.intro}</BodyText>
        <div className="mt-8">
          <EmailCta context="general" theme="light" placement="home-contact" />
        </div>
        <p className="mt-8 max-w-prose font-sans text-sm text-ink-secondary">
          {content.consentPd.prefix}{' '}
          <a href={CONSENT_PAGE_URL} className="underline decoration-accent/40 underline-offset-2">
            {content.consentPd.consentLink}
          </a>{' '}
          {content.consentPd.and}{' '}
          <a href={PRIVACY_PAGE_URL} className="underline decoration-accent/40 underline-offset-2">
            {content.consentPd.privacyLink}
          </a>
          .
        </p>
        <p className="mt-3 font-sans text-sm text-ink-secondary">{content.microcopy}</p>
      </div>
    </Section>
  );
}
