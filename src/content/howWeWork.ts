import type { CTA, Locale, ProcessStep } from './types';

type HowWeWorkContent = {
  meta: { id: string; label: string };
  headline: string;
  body: string;
  steps: ProcessStep[];
  ctas?: CTA[];
};

export const howWeWorkContent: Record<Locale, HowWeWorkContent> = {
  ru: {
    meta: { id: 'how-we-work', label: 'Как мы работаем' },
    headline: 'Как готовим решение вместе с вами',
    body: 'На первой встрече обсуждаем вопрос, по которому руководителям предстоит договориться, и выясняем, каких сведений им не хватает.',
    steps: [
      {
        number: '01',
        title: 'Уточняем вопрос',
        description: 'Обсуждаем задачу с собственником, директорами или руководителем изменений.',
      },
      {
        number: '02',
        title: 'Выбираем, что проверить',
        description: 'Вместе решаем, какие данные позволят сравнить варианты и кто ими располагает.',
      },
      {
        number: '03',
        title: 'Определяем состав работы',
        description: 'Для расчёта подключаем аналитика. Для спорного решения между подразделениями приглашаем тех, кто его будет выполнять.',
      },
      {
        number: '04',
        title: 'Проверяем выполнение',
        description:
          'На сессии назначаем ответственного и дату проверки. На контрольной встрече решаем, что продолжить, где нужен ресурс и какой срок придётся изменить.',
      },
    ],
  },
  en: {
    meta: { id: 'how-we-work', label: 'How we work' },
    headline: 'How we help you reach a decision',
    body: 'At our first meeting, we ask what your directors need to decide and what information is missing.',
    steps: [
      {
        number: '01',
        title: 'Identify the decision',
        description:
          'We discuss the task with the owner, the directors, or the person leading the change.',
      },
      {
        number: '02',
        title: 'Agree what to check',
        description: 'We agree which evidence would distinguish the options and who can provide it.',
      },
      {
        number: '03',
        title: 'Choose who takes part',
        description: 'For a financial model, we involve an analyst. When departments disagree, we bring in the people who will carry out the decision.',
      },
      {
        number: '04',
        title: 'Review progress',
        description:
          'At the workshop, we name the person responsible and set a review date. At the review, directors decide what to continue, where more resources are needed and which deadline to change.',
      },
    ],
  },
};
