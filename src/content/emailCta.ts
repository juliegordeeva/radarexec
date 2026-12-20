import type { Locale } from './types';
import type { ServiceId } from './services';
import { CONTACT_EMAIL } from '@/lib/contact';

export type EmailContext =
  | 'general'
  | ServiceId
  | 'knowledge-editorial'
  | 'forum'
  | 'radar-races'
  | 'market-model-only'
  | 'strategy-facilitator'
  | 'onboarding-training'
  | 'founder'
  | 'strategic-modules'
  | 'experts'
  | 'format-unified-top-team'
  | 'format-strategic-sessions'
  | 'format-knowledge-management'
  | 'format-redistributed-teams'
  | 'format-multigen-teams'
  | 'format-radar-races'
  | 'svo-workplace'
  | 'territory-management'
  | 'corporate-mini-mba'
  | 'insights-change';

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
    'market-model-only': {
      subject: 'Бизнес-модель по нашим данным',
      question: 'Какие данные уже собраны и какое решение должна поддержать модель?',
    },
    'strategy-facilitation': {
      subject: 'Стратегическая сессия',
      question: 'По какому вопросу руководителям нужно договориться?',
    },
    'strategy-facilitator': {
      subject: 'Подготовка сессии для нашего ведущего',
      question: 'Какое решение предстоит принять и кто ведёт встречу?',
    },
    'employee-onboarding': {
      subject: 'Адаптация сотрудников',
      question: 'Кого вы обучаете и что сотрудник должен уметь делать самостоятельно?',
    },
    'onboarding-training': {
      subject: 'Корпоративное обучение',
      question: 'Для какой команды нужно обучение и какой результат вы ждёте?',
    },
    'knowledge-management': {
      subject: 'Как сохранить опыт проектных команд',
      question: 'Какой опыт рискуете потерять и кого нужно подготовить?',
    },
    'knowledge-editorial': {
      subject: 'Обновление базы знаний через Telegram и ИИ',
      question: 'Где хранится база и кто утверждает изменения?',
    },
    founder: {
      subject: 'Обсудить проект с Юлией Гордеевой',
      question: 'Какое решение предстоит принять и чем может помочь бюро?',
    },
    'strategic-modules': {
      subject: 'Двухнедельные стратегические модули',
      question: '',
    },
    forum: {
      subject: 'Программы Форума Новых Идей',
      question: 'Для кого планируете программу и какой результат нужен?',
    },
    'radar-races': {
      subject: 'ГОНКИ РАДАР и стратегическая сессия',
      question: 'Для кого планируете программу и какой результат нужен?',
    },
    experts: {
      subject: 'Подбор экспертов для проекта',
      question: '',
    },
    'format-unified-top-team': {
      subject: 'Стратегическая сессия топ-команды',
      question: '',
    },
    'format-strategic-sessions': {
      subject: 'Двухнедельные стратегические модули',
      question: '',
    },
    'format-knowledge-management': {
      subject: 'Диагностика системы управления знаниями',
      question: '',
    },
    'format-redistributed-teams': {
      subject: 'Работа команды после реорганизации',
      question: '',
    },
    'format-multigen-teams': {
      subject: 'Работа в команде разных поколений',
      question: '',
    },
    'format-radar-races': {
      subject: 'ГОНКИ РАДАР и стратегическая сессия',
      question: '',
    },
    'svo-workplace': {
      subject: 'Возвращение сотрудников к работе после участия в СВО',
      question: 'Для кого планируете программу и какой результат нужен?',
    },
    'territory-management': {
      subject: 'Эффективное управление территориями',
      question: 'Для кого планируете программу и какой результат нужен?',
    },
    'corporate-mini-mba': {
      subject: 'Корпоративный мини-МВА',
      question: 'Для кого планируете программу и какой результат нужен?',
    },
    'insights-change': {
      subject: 'Управление изменениями в команде',
      question: 'Какое изменение вы внедряете и где возникли трудности?',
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
    'market-model-only': {
      subject: 'Business model using our research',
      question: 'What evidence do you already have and which decision should the model support?',
    },
    'strategy-facilitation': {
      subject: 'Strategy workshop',
      question: 'Which question does your leadership team need to resolve?',
    },
    'strategy-facilitator': {
      subject: 'Workshop design for our facilitator',
      question: 'What decision needs to be made and who will facilitate?',
    },
    'employee-onboarding': {
      subject: 'Employee onboarding',
      question: 'Who are you training and what should they be able to do on their own?',
    },
    'onboarding-training': {
      subject: 'Team training',
      question: 'Which team needs training and what should change afterwards?',
    },
    'knowledge-management': {
      subject: 'Retaining project knowledge',
      question: 'Which expertise are you at risk of losing, and who needs to learn it?',
    },
    'knowledge-editorial': {
      subject: 'AI-assisted knowledge base updates via Telegram',
      question: 'Where does your knowledge live and who approves updates?',
    },
    founder: {
      subject: 'Discuss a project with Julia V. Gordeeva',
      question: 'What decision does your team need to make, and how can the bureau help?',
    },
    'strategic-modules': {
      subject: 'Two-week strategy programme',
      question: '',
    },
    forum: {
      subject: 'Forum of New Ideas programmes',
      question: 'Who is the programme for and what should change afterwards?',
    },
    'radar-races': {
      subject: 'RADAR Races and strategy workshop',
      question: 'Who is the programme for and what should change afterwards?',
    },
    experts: {
      subject: 'Selecting experts for a project',
      question: '',
    },
    'format-unified-top-team': {
      subject: 'Leadership strategy workshop',
      question: '',
    },
    'format-strategic-sessions': {
      subject: 'Two-week strategy programme',
      question: '',
    },
    'format-knowledge-management': {
      subject: 'Knowledge management assessment',
      question: '',
    },
    'format-redistributed-teams': {
      subject: 'Team responsibilities after restructuring',
      question: '',
    },
    'format-multigen-teams': {
      subject: 'Working across generations',
      question: '',
    },
    'format-radar-races': {
      subject: 'RADAR Races and strategy workshop',
      question: '',
    },
    'svo-workplace': {
      subject: 'Returning to work after military service',
      question: 'Who is the programme for and what should change afterwards?',
    },
    'territory-management': {
      subject: 'Regional and municipal management',
      question: 'Who is the programme for and what should change afterwards?',
    },
    'corporate-mini-mba': {
      subject: 'Corporate Mini-MBA',
      question: 'Who is the programme for and what should change afterwards?',
    },
    'insights-change': {
      subject: 'Leading change across teams',
      question: 'What is changing in your organisation and where are you getting stuck?',
    },
  },
};

export const emailUi = {
  ru: {
    hint: 'Ответим в течение одного рабочего дня.',
    copy: 'Скопировать адрес',
    copied: 'Адрес скопирован',
    copyFailed: 'Выделите адрес и скопируйте его вручную.',
    write: 'Написать в бюро',
    openMail: 'Открыть почту',
    close: 'Закрыть',
    subjectLabel: 'Тема',
  },
  en: {
    hint: 'We’ll reply within one business day.',
    copy: 'Copy email address',
    copied: 'Email address copied',
    copyFailed: 'Select the address and copy it manually.',
    write: 'Contact the bureau',
    openMail: 'Open email app',
    close: 'Close',
    subjectLabel: 'Subject',
  },
} as const;

export type EmailVariant = {
  id: string;
  label: string;
  context: EmailContext;
};

export const emailChoiceLabels: Record<Locale, Record<string, string>> = {
  ru: {
    'market-research': 'Исследование и модель',
    'market-model-only': 'Только бизнес-модель',
    'strategy-facilitation': 'Проведение сессии',
    'strategy-facilitator': 'У нас свой ведущий',
    'employee-onboarding': 'Адаптация сотрудников',
    'onboarding-training': 'Обучение команды',
    'knowledge-management': 'Сохранить опыт проектных команд',
    'knowledge-editorial': 'Обновление базы через Telegram и ИИ',
  },
  en: {
    'market-research': 'Research and modelling',
    'market-model-only': 'Business model only',
    'strategy-facilitation': 'Facilitated workshop',
    'strategy-facilitator': 'We have a facilitator',
    'employee-onboarding': 'Employee onboarding',
    'onboarding-training': 'Team training',
    'knowledge-management': 'Retaining project knowledge',
    'knowledge-editorial': 'Knowledge base updates via Telegram and AI',
  },
};

/** Mailto: subject only by default (QA 17.12 — no body). Pass omitBody:false to include question. */
export function buildMailto(
  locale: Locale,
  context: EmailContext,
  subjectOverride?: string,
  options?: { omitBody?: boolean },
): string {
  const copy = table[locale][context];
  const subject = subjectOverride ?? copy.subject;
  const params = [`subject=${encodeURIComponent(subject)}`];
  const omitBody = options?.omitBody !== false;
  if (!omitBody && copy.question) {
    params.push(`body=${encodeURIComponent(`${copy.question}\r\n\r\n`)}`);
  }
  return `mailto:${CONTACT_EMAIL}?${params.join('&')}`;
}

export function getEmailCopy(locale: Locale, context: EmailContext): EmailCopy {
  return table[locale][context];
}
