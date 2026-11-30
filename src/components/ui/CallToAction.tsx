import { Container } from './Container';
import { Heading, BodyText } from './Typography';
import { EmailCta } from './EmailCta';
import { ui } from '@/content/ui';
import { useLocale } from '@/i18n';

interface CallToActionProps {
  title: string;
  text?: string;
  buttonLabel?: string;
}

export function CallToAction({ title, text, buttonLabel }: CallToActionProps) {
  const locale = useLocale();
  const label = buttonLabel ?? ui[locale].headerCta;

  return (
    <section className="bg-graphite-deep py-section-y-sm text-ivory md:py-section-y-md">
      <Container className="flex flex-col items-start gap-8">
        <Heading as="h2" className="max-w-2xl text-ivory">
          {title}
        </Heading>
        {text && <BodyText className="max-w-2xl text-stone-light">{text}</BodyText>}
        <EmailCta context="general" label={label} theme="dark" placement="call-to-action" />
      </Container>
    </section>
  );
}
