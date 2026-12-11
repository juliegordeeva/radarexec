import type { CTA, Locale } from './types';

type FinalCtaContent = {
  meta: { id: string };
  headline: string;
  body: string;
  ctas: CTA[];
};

export const finalCtaContent: Record<Locale, FinalCtaContent> = {
  ru: {
    meta: { id: 'final-cta' },
    headline: 'Какое решение предстоит вашей команде?',
    body: 'Напишите, что вы обсуждаете, кто участвует и к какому сроку нужен ответ.',
    ctas: [{ label: 'Написать бюро', variant: 'primary' }],
  },
  en: {
    meta: { id: 'final-cta' },
    headline: 'What does your team need to decide?',
    body: 'Tell us what is under discussion, who is involved and when you need a decision.',
    ctas: [{ label: 'Email the bureau', variant: 'primary' }],
  },
};
