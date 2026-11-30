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
    headline: 'Начнём с вашей управленческой задачи',
    body: 'Опишите решение, которое нужно принять, или ситуацию, которую нужно исследовать с топ-командой. Ответим в течение одного рабочего дня.',
    ctas: [{ label: 'Написать бюро', variant: 'primary' }],
  },
  en: {
    meta: { id: 'final-cta' },
    headline: 'Let’s start with your management task',
    body: 'Tell us the decision your team needs to make, or the situation to examine with leadership. We’ll reply within one business day.',
    ctas: [{ label: 'Email the bureau', variant: 'primary' }],
  },
};
