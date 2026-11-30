import type { Locale } from './types';
import type { ServiceId } from './services';
import { CONTACT_EMAIL } from '@/lib/contact';

export type EmailContext =
  | 'general'
  | ServiceId
  | 'knowledge-editorial'
  | 'forum'
  | 'radar-races';

type EmailCopy = {
  subject: string;
  question: string;
};

const table: Record<Locale, Record<EmailContext, EmailCopy>> = {
  ru: {
    general: {
      subject: 'Задача для РАДАР EXECUTIVE',
      question: 'Какое решение предстоит принять вашей команде?',
    },
    'market-research': {
      subject: 'Исследование рынка и бизнес-модель',
      question: 'Какое решение ждёт данных и какое допущение важнее всего проверить?',
    },
    'strategy-facilitation': {
      subject: 'Стратегическая сессия',
      question: 'По какому вопросу руководителям нужно договориться?',
    },
    'employee-onboarding': {
      subject: 'Адаптация и обучение',
      question:
        'Для какой должности и команды нужен маршрут и что новичок должен уметь самостоятельно?',
    },
    'knowledge-management': {
      subject: 'База знаний и передача экспертизы',
      question: 'Какая операция сейчас зависит от одного эксперта?',
    },
    'knowledge-editorial': {
      subject: 'Редакция базы через Telegram и ИИ',
      question: 'Где хранится база и кто утверждает изменения?',
    },
    forum: {
      subject: 'Программа Форума Новых Идей',
      question: 'Для кого планируете программу и какой результат нужен?',
    },
    'radar-races': {
      subject: 'Формат ГОНКИ РАДАР',
      question: 'Для кого планируете программу и какой результат нужен?',
    },
  },
  en: {
    general: {
      subject: 'Enquiry for RADAR EXECUTIVE',
      question: 'What decision does your team need to make?',
    },
    'market-research': {
      subject: 'Market research and business model',
      question: 'Which decision needs evidence and which assumption matters most?',
    },
    'strategy-facilitation': {
      subject: 'Strategy workshop',
      question: 'Which question does your leadership team need to resolve?',
    },
    'employee-onboarding': {
      subject: 'Onboarding and learning',
      question:
        'Which role and team is this for, and what should the new hire be able to do independently?',
    },
    'knowledge-management': {
      subject: 'Knowledge management',
      question: 'Which task currently depends on a single expert?',
    },
    'knowledge-editorial': {
      subject: 'Telegram and AI editorial workflow',
      question: 'Where does your knowledge live and who approves updates?',
    },
    forum: {
      subject: 'Forum of New Ideas programme',
      question: 'Who is the programme for and what should change afterwards?',
    },
    'radar-races': {
      subject: 'RADAR Races format',
      question: 'Who is the programme for and what should change afterwards?',
    },
  },
};

export const emailUi = {
  ru: {
    hint: 'Откроется черновик в вашей почте. Ответим в течение одного рабочего дня.',
    copy: 'Скопировать адрес',
    copied: 'Адрес скопирован',
    write: 'Написать бюро',
  },
  en: {
    hint: 'This opens a draft in your email app. We’ll reply within one business day.',
    copy: 'Copy email address',
    copied: 'Email address copied',
    write: 'Email the bureau',
  },
} as const;

/** Статическая mailto-ссылка: subject/body в UTF-8, переводы CRLF. */
export function buildMailto(locale: Locale, context: EmailContext, subjectOverride?: string): string {
  const copy = table[locale][context];
  const subject = subjectOverride ?? copy.subject;
  const body = `${copy.question}\r\n\r\n`;
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function getEmailCopy(locale: Locale, context: EmailContext): EmailCopy {
  return table[locale][context];
}
