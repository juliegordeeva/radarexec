import { experienceNoteContent } from '@/content/experienceNote';
import { Section } from '@/components/ui/Section';
import { Heading, BodyText } from '@/components/ui/Typography';

/** Короткое упоминание RADAR Experience без публичной битой ссылки. */
export function ExperienceNote() {
  const c = experienceNoteContent.ru;

  return (
    <Section id="radar-experience" theme="light">
      <Heading as="h2" className="max-w-xl text-graphite-deep">
        {c.headline}
      </Heading>
      <BodyText className="mt-6 max-w-2xl text-graphite-deep/75">{c.body}</BodyText>
    </Section>
  );
}
