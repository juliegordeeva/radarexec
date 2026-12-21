import { formContent } from '@/content/form';
import { homeContact } from '@/content/homeExtras';
import { useLocale } from '@/i18n';
import { Section } from '@/components/ui/Section';
import { Heading, BodyText } from '@/components/ui/Typography';
import { EmailCta } from '@/components/ui/EmailCta';
import { CONSENT_PAGE_URL, PRIVACY_PAGE_URL } from '@/lib/contact';

/** Контактный блок главной: #contact и #final-cta — действия видны сразу. */
export function ContactForm() {
  const locale = useLocale();
  const content = formContent[locale];
  const contact = homeContact[locale];

  return (
    <Section id="contact" theme="light" className="border-t border-line">
      <div id="final-cta" className="mx-auto max-w-[1080px]">
        <Heading as="h2" className="max-w-xl text-ink">
          {contact.headline}
        </Heading>
        <BodyText className="mt-4 max-w-prose">{contact.body}</BodyText>
        <div className="mt-8">
          <EmailCta
            context="general"
            subjectOverride={contact.subject}
            omitBody
            inline
            showQuestion={false}
            theme="light"
            placement="home-contact"
            label={contact.headline}
            showHint
          />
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
      </div>
    </Section>
  );
}
