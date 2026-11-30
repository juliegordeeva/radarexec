import type { FooterColumn, Locale } from './types';
import { CONTACT_EMAIL, CONSENT_PAGE_URL, PRIVACY_PAGE_URL } from '@/lib/contact';
import { buildMailto } from './emailCta';

type FooterContent = {
  brand: string;
  description: string;
  columns: FooterColumn[];
  legal: string;
};

export const footerContent: Record<Locale, FooterContent> = {
  ru: {
    brand: 'РАДАР EXECUTIVE',
    description:
      'Исследования рынка, стратегические сессии, адаптация команд и базы знаний для собственников и топ-команд.',
    columns: [
      {
        title: 'Разделы',
        links: [
          { label: 'Практики', href: '/practices' },
          { label: 'Исследование рынка', href: '/practices/market-research' },
          { label: 'Эксперты', href: '/experts' },
          { label: 'Программы', href: '/forum-programs' },
        ],
      },
      {
        title: 'Документы',
        links: [
          { label: 'Политика обработки персональных данных', href: PRIVACY_PAGE_URL, external: true },
          { label: 'Согласие на обработку данных', href: CONSENT_PAGE_URL, external: true },
        ],
      },
      {
        title: 'Контакт',
        links: [
          { label: 'Написать бюро', href: buildMailto('ru', 'general'), external: true },
          { label: CONTACT_EMAIL, href: buildMailto('ru', 'general'), external: true },
          { label: '@Prof_jouls', href: 'https://t.me/Prof_jouls', external: true },
        ],
      },
    ],
    legal: 'Конфиденциальная работа с управленческими задачами высокого значения.',
  },
  en: {
    brand: 'RADAR EXECUTIVE',
    description:
      'Market research, strategy facilitation, onboarding and knowledge transfer for owners and leadership teams.',
    columns: [
      {
        title: 'Sections',
        links: [
          { label: 'Practices', href: '/practices' },
          { label: 'Market research', href: '/practices/market-research' },
          { label: 'Experts', href: '/experts' },
          { label: 'Forum programmes', href: '/forum-programs' },
        ],
      },
      {
        title: 'Documents',
        links: [
          { label: 'Personal data processing policy', href: PRIVACY_PAGE_URL, external: true },
          { label: 'Consent to data processing', href: CONSENT_PAGE_URL, external: true },
        ],
      },
      {
        title: 'Contact',
        links: [
          { label: 'Email the bureau', href: buildMailto('en', 'general'), external: true },
          { label: CONTACT_EMAIL, href: buildMailto('en', 'general'), external: true },
          { label: '@Prof_jouls', href: 'https://t.me/Prof_jouls', external: true },
        ],
      },
    ],
    legal: 'Confidential work on high-stakes management tasks.',
  },
};
