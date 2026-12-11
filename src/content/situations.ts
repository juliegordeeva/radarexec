import type { Locale, SituationItem } from './types';

export type SituationWithLink = SituationItem & {
  linkLabel?: string;
  linkTo?: string;
};

export const situationsContent: Record<
  Locale,
  {
    meta: { id: string; label: string };
    headline: string;
    subheadline: string;
    items: SituationWithLink[];
  }
> = {
  ru: {
    meta: { id: 'situations', label: 'Ситуации' },
    headline: 'С чем к нам обращаются',
    subheadline:
      'С такими вопросами к нам приходят собственники и руководители подразделений.',
    items: [
      { number: '01', text: 'Руководители не могут договориться о приоритетах.' },
      { number: '02', text: 'После объединения отделов непонятно, кто согласует запрос клиента.' },
      { number: '03', text: 'Сложные запросы ждут, пока из отпуска вернётся единственный эксперт.' },
      { number: '04', text: 'Два директора по-разному объясняют, почему остановился проект. Как проверить обе версии?' },
      {
        number: '05',
        text: 'Готовимся вложиться в новое направление. У коммерческой команды и финансового директора разные оценки спроса и затрат. На каких цифрах строить решение?',
        linkLabel: 'Проверить спрос и экономику запуска',
        linkTo: '/practices/market-research',
      },
    ],
  },
  en: {
    meta: { id: 'situations', label: 'Situations' },
    headline: 'What clients come to us with',
    subheadline:
      'Business owners and department heads bring us questions like these.',
    items: [
      { number: '01', text: 'Leaders can’t agree on priorities.' },
      { number: '02', text: 'We merged two departments. Who approves a customer request now?' },
      { number: '03', text: 'Difficult requests sit unanswered when the one person who can resolve them is away.' },
      { number: '04', text: 'Two directors disagree about why a project has stalled. How can we test both explanations?' },
      {
        number: '05',
        text: 'We are considering a new business line. Sales and finance disagree on demand and costs. Which assumptions should guide our investment?',
        linkLabel: 'Assess demand and launch economics',
        linkTo: '/practices/market-research',
      },
    ],
  },
};
