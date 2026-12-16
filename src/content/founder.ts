import type { Locale } from './types';

export {
  founderPortfolio,
  type FounderPortfolio,
  type FounderPortfolioChapter,
  type FounderPortfolioChapterId,
  type PortfolioBlock,
} from './founderPortfolio';

export const founderCard: Record<
  Locale,
  {
    role: string;
    name: string;
    experienceHighlight: string;
    experienceContinuation: string;
    bio: string;
    expertiseLabel: string;
    expertise: string[];
    portfolioLabel: string;
    contactLabel: string;
    emailSubject: string;
    replyNote: string;
    photoAlt: string;
    photo: string;
  }
> = {
  ru: {
    role: 'Основатель бюро РАДАР EXECUTIVE',
    name: 'Юлия Гордеева',
    experienceHighlight: '20 лет',
    experienceContinuation:
      'опыта в руководстве международными программами развития топ-менеджеров (C-level) и в международном консалтинге.',
    bio: 'Юлия руководила программами MBA в Международной школе бизнеса РЭУ им. Г. В. Плеханова. Преподавала в бизнес-школах Франции, Китая и Японии. В ОАЭ вела тренинги по межкультурной деловой коммуникации.',
    expertiseLabel: 'Экспертиза',
    expertise: [
      'Стратегическое планирование бизнес-систем',
      'Бизнес-моделирование',
      'Стратегия личного бренда руководителей',
    ],
    portfolioLabel: 'Международное портфолио',
    contactLabel: 'Написать в бюро',
    emailSubject: 'Обсудить проект с Юлией Гордеевой',
    replyNote: 'Ответим в течение одного рабочего дня.',
    photoAlt: 'Юлия Гордеева с микрофоном на сцене',
    photo: 'images/yulia-gordeeva.webp',
  },
  en: {
    role: 'Founder of RADAR EXECUTIVE',
    name: 'Julia V. Gordeeva',
    experienceHighlight: '20 years',
    experienceContinuation:
      'of experience leading global development programmes for C-level executives and working in international consulting.',
    bio: 'Julia led MBA programmes at Plekhanov International Business School and taught at business schools in France, China and Japan. In the UAE, she ran workshops on cross-cultural business communication.',
    expertiseLabel: 'Expertise',
    expertise: [
      'Strategic planning for business systems',
      'Business modelling',
      'Personal brand strategy for executives',
    ],
    portfolioLabel: 'International portfolio',
    contactLabel: 'Contact the bureau',
    emailSubject: 'Discuss a project with Julia V. Gordeeva',
    replyNote: 'We’ll reply within one business day.',
    photoAlt: 'Julia V. Gordeeva on stage with a microphone',
    photo: 'images/yulia-gordeeva.webp',
  },
};
