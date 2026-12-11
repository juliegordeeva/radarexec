import type { Locale } from './types';

type InternationalContent = {
  meta: { id: string };
  headline: string;
  body: string[];
  imageAlt: string;
};

export const internationalContent: Record<Locale, InternationalContent> = {
  ru: {
    meta: { id: 'international' },
    headline: 'Работа с международными командами',
    body: [
      'Сессии ведём на русском, английском и французском.',
      'Команда работала в Латинской Америке, СНГ, странах Ближнего Востока и Северной Африки и в Юго-Восточной Азии. До встречи уточняем, что может решить местный руководитель и где требуется согласие головного офиса.',
    ],
    imageAlt:
      'Международная управленческая команда — профессионалы разных культурных контекстов',
  },
  en: {
    meta: { id: 'international' },
    headline: 'Working with international teams',
    body: [
      'We run workshops in Russian, English and French.',
      'Our projects span Latin America, the CIS, the Middle East and North Africa, and Southeast Asia. Before a workshop, we clarify which decisions local managers can make and which need head office approval.',
    ],
    imageAlt: 'International management team — professionals from different cultural contexts',
  },
};
