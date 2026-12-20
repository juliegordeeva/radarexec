import type { EmailContext } from '@/content/emailCta';
import { Container } from './Container';
import { Heading, BodyText } from './Typography';
import { EmailCta } from './EmailCta';

interface CallToActionProps {
  title: string;
  text: string;
  label?: string;
  context?: EmailContext;
  subjectOverride?: string;
  placement?: string;
}

export function CallToAction({
  title,
  text,
  label,
  context = 'general',
  subjectOverride,
  placement = 'call-to-action',
}: CallToActionProps) {
  return (
    <section className="border-t border-line bg-paper py-section-y-sm md:py-section-y-md">
      <Container>
        <Heading as="h2" className="max-w-2xl text-ink">
          {title}
        </Heading>
        <BodyText className="mt-4 max-w-prose">{text}</BodyText>
        <div className="mt-8">
          <EmailCta
            context={context}
            label={label}
            subjectOverride={subjectOverride}
            theme="light"
            placement={placement}
            showHint
            omitBody={context !== 'general'}
          />
        </div>
      </Container>
    </section>
  );
}
