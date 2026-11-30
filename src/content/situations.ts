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
      'Мы подключаемся, когда цена управленческой ошибки высока, а решение нужно принять согласованно.',
    items: [
      { number: '01', text: 'Руководители не могут договориться о приоритетах.' },
      { number: '02', text: 'После реструктуризации нарушилась координация в команде.' },
      { number: '03', text: 'Критические знания держатся на отдельных сотрудниках.' },
      { number: '04', text: 'Нужен внешний взгляд на сложную управленческую ситуацию.' },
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
      'We step in when the cost of a management mistake is high and the decision has to be made in alignment.',
    items: [
      { number: '01', text: 'Leaders can’t agree on priorities.' },
      { number: '02', text: 'Coordination broke down after restructuring.' },
      { number: '03', text: 'Critical knowledge sits with a few individuals.' },
      { number: '04', text: 'You need an outside perspective on a complex management situation.' },
      {
        number: '05',
        text: 'We are considering a new business line. Sales and finance disagree on demand and costs. Which assumptions should guide our investment?',
        linkLabel: 'Assess demand and launch economics',
        linkTo: '/practices/market-research',
      },
    ],
  },
};
