import { Container } from './Container';
import { Heading, BodyText } from './Typography';
import { EmailCta } from './EmailCta';

interface CallToActionProps {
  title: string;
  text: string;
  label?: string;
}

export function CallToAction({ title, text, label }: CallToActionProps) {
  return (
    <section className="border-t border-line bg-paper py-section-y-sm md:py-section-y-md">
      <Container>
        <Heading as="h2" className="max-w-2xl text-ink">
          {title}
        </Heading>
        <BodyText className="mt-4 max-w-prose">{text}</BodyText>
        <div className="mt-8">
          <EmailCta context="general" label={label} theme="light" placement="call-to-action" />
        </div>
      </Container>
    </section>
  );
}
