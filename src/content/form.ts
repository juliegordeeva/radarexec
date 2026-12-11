import type { Locale } from './types';

type FormContent = {
  meta: { id: string; label: string };
  headline: string;
  intro: string;
  microcopy: string;
  consentPd: {
    prefix: string;
    consentLink: string;
    privacyLink: string;
    and: string;
  };
};

export const formContent: Record<Locale, FormContent> = {
  ru: {
    meta: { id: 'contact', label: 'Контакт' },
    headline: 'Напишите бюро',
    intro:
      'Откроется черновик письма на prof@jgordeeva.ru с темой и первым вопросом. Адрес можно скопировать, если удобнее веб-почта.',
    microcopy: 'Ответим в течение одного рабочего дня.',
    consentPd: {
      prefix: 'Обработка обращений описана в',
      consentLink: 'Согласии на обработку персональных данных',
      privacyLink: 'Политике обработки персональных данных',
      and: 'и',
    },
  },
  en: {
    meta: { id: 'contact', label: 'Contact' },
    headline: 'Email the bureau',
    intro:
      'This opens a draft to prof@jgordeeva.ru with a subject line and opening question. You can also copy the address for webmail.',
    microcopy: 'We’ll reply within one business day.',
    consentPd: {
      prefix: 'How we handle enquiries is described in the',
      consentLink: 'Consent to personal data processing (in Russian)',
      privacyLink: 'Personal data processing policy (in Russian)',
      and: 'and the',
    },
  },
};
