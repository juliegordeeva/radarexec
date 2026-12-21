import type { FooterColumn, Locale } from './types';
import { CONTACT_EMAIL, CONSENT_PAGE_URL, PRIVACY_PAGE_URL } from '@/lib/contact';
import { buildMailto } from './emailCta';

type FooterContent = {
  brand: string;
  description: string;
  columns: FooterColumn[];
  legal: string;
  sla: string;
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
          { label: 'Публикации', href: '/insights' },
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
          { label: 'Написать в бюро', href: buildMailto('ru', 'general', undefined, { omitBody: true }), external: true },
          { label: CONTACT_EMAIL, href: buildMailto('ru', 'general', undefined, { omitBody: true }), external: true },
          { label: '@Prof_jouls', href: 'https://t.me/Prof_jouls', external: true },
        ],
      },
    ],
    legal: '',
    sla: 'Ответим в течение одного рабочего дня.',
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
          { label: 'Insights', href: '/insights' },
        ],
      },
      {
        title: 'Documents',
        links: [
          { label: 'Personal data processing policy (in Russian)', href: PRIVACY_PAGE_URL, external: true },
          { label: 'Consent to data processing (in Russian)', href: CONSENT_PAGE_URL, external: true },
        ],
      },
      {
        title: 'Contact',
        links: [
          { label: 'Email the bureau', href: buildMailto('en', 'general', undefined, { omitBody: true }), external: true },
          { label: CONTACT_EMAIL, href: buildMailto('en', 'general', undefined, { omitBody: true }), external: true },
          { label: '@Prof_jouls', href: 'https://t.me/Prof_jouls', external: true },
        ],
      },
    ],
    legal: '',
    sla: 'We’ll reply within one business day.',
  },
};
