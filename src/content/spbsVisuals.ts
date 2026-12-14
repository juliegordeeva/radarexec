import type { Locale } from './types';

type FigureCopy = {
  id: string;
  title: string;
  alt: string;
  caption: string;
  tableSummary: string;
  afterTable: string;
  wide: { w: number; h: number };
  mobile: { w: number; h: number };
  headers: string[];
  rows: string[][];
};

type CapacityCopy = {
  open: string;
  intro: string;
  reachLabel: string;
  capacityLabel: string;
  demandLabel: string;
  contractsLabel: string;
  revenueLabel: string;
  reset: string;
  limitTeam: string;
  limitDemand: string;
  limitMatch: string;
};

export const spbsVisuals: Record<
  Locale,
  {
    market: FigureCopy;
    capacity: CapacityCopy;
    channel: FigureCopy;
    onboarding: FigureCopy;
    knowledge: FigureCopy;
    readinessLink: string;
  }
> = {
  ru: {
    readinessLink: 'Сравнить две группы на новом маршруте',
    market: {
      id: 'market-capacity',
      title: 'Сколько новых клиентов мы сможем обслужить?',
      alt: 'Потенциальный спрос — 20 клиентов за год. Команда может обслужить 12.',
      caption:
        'При тех же 80 контактах увеличение годовой мощности с 12 до 24 клиентов даст восемь дополнительных контрактов. Дальше ограничением станет спрос.',
      tableSummary: 'Открыть в виде таблицы',
      afterTable:
        'Свободное время команды ограничивает продажи. При расширении команды сначала проверьте, достаточно ли спроса на дополнительные контракты.',
      wide: { w: 800, h: 632 },
      mobile: { w: 360, h: 703 },
      headers: ['Что считаем', 'Расчёт за год'],
      rows: [
        ['Весь рынок (TAM)', '2 000 компаний'],
        ['Подходящие по профилю и территории (SAM)', '400 из 2 000 компаний'],
        ['Клиенты через отдел продаж', '80 компаний × 25% = 20 клиентов'],
        ['Возможности команды', '240 рабочих дней ÷ 20 дней на клиента = 12 клиентов'],
        ['Достижимый объём (SOM)', 'Меньшее из 20 и 12 = 12 контрактов. 12 × 100 000 ₽ = 1 200 000 ₽.'],
        ['Если команда может принять 24 клиента', 'При том же спросе — 20 контрактов и 2 000 000 ₽.'],
      ],
    },
    capacity: {
      open: 'Проверить другой объём продаж',
      intro:
        'Поменяйте охват и возможности команды. Из каждых четырёх компаний одна покупает. Контракт стоит 100 000 ₽. Расчёт на один год, только целые контракты.',
      reachLabel: 'Со сколькими компаниями свяжемся',
      capacityLabel: 'Сколько клиентов сможем обслужить',
      demandLabel: 'Ожидаемый спрос',
      contractsLabel: 'Контракты за год',
      revenueLabel: 'Выручка за год',
      reset: 'Вернуть исходные условия',
      limitTeam: 'Объём ограничивает время команды.',
      limitDemand: 'Объём ограничивает спрос.',
      limitMatch: 'Спрос и возможности команды совпадают.',
    },
    channel: {
      id: 'channel-choice',
      title: 'Продавать самим или через партнёра?',
      alt: 'С текущей оценкой маржи выигрывает партнёр. Если он повысит комиссию, вперёд выйдут прямые продажи.',
      caption:
        'Выбор зависит от одного условия договора. Получите ставку комиссии и пересчитайте маржу с заказа.',
      tableSummary: 'Открыть в виде таблицы',
      afterTable:
        'Умножьте каждую оценку на вес критерия и сложите результаты. При большей комиссии оценка маржи партнёра снижается с 3 до 2. Итог партнёра падает с 3,60 до 3,15. До решения запросите ставку комиссии и рассчитайте маржу с заказа.',
      wide: { w: 800, h: 568 },
      mobile: { w: 360, h: 682 },
      headers: ['Критерий', 'Вес', 'Своя команда', 'Партнёр', 'Партнёр при большей комиссии'],
      rows: [
        ['Маржа с заказа', '45%', '4', '3', '2'],
        ['Скорость первых продаж', '30%', '2', '5', '5'],
        ['Контроль отношений с клиентом', '25%', '4', '3', '3'],
        ['Взвешенный итог из 5', '100%', '3,40', '3,60', '3,15'],
      ],
    },
    onboarding: {
      id: 'onboarding-trial',
      title: 'Можно ли перевести следующую группу на новый маршрут?',
      alt: 'На новом маршруте новичок работает самостоятельно через 11 дней вместо 15. Ошибок стало три на 100 ответов при пороге два.',
      caption:
        'Попросите наставника разобрать три ответа с ошибкой. Повторите проверку на следующей сопоставимой группе.',
      tableSummary: 'Открыть в виде таблицы',
      afterTable:
        'В примере для расширения программы допустимы до двух ответов с ошибкой на 100. В новой группе их три. Разберите эти ответы и повторите проверку на сопоставимой группе. Сравнение двух потоков само по себе не устанавливает причину разницы.',
      wide: { w: 800, h: 648 },
      mobile: { w: 360, h: 686 },
      headers: ['Показатель', 'Прежний маршрут', 'Новый маршрут'],
      rows: [
        [
          'Рабочие дни до первого самостоятельного ответа, принятого по общему листу проверки (медиана)',
          '15',
          '11',
        ],
        ['Часы наставника на новичка за четыре недели (медиана)', '8', '6'],
        ['Ответы с ошибкой из 100 проверенных в каждой группе', '2', '3'],
      ],
    },
    knowledge: {
      id: 'expert-knowledge',
      title: 'Кто разберёт спорный счёт без эксперта?',
      alt: 'Четыре вопроса VRIO показывают, что спорные счета умеет разбирать только один специалист.',
      caption:
        'Коллега получает новый спорный счёт. Эксперт проверяет его решение и дополняет инструкцию там, где потребовалась подсказка.',
      tableSummary: 'Открыть в виде таблицы',
      afterTable:
        'Один специалист умеет закрывать спорные счета. Запишите ход разбора, дайте коллеге новый счёт и попросите эксперта сверить вывод. Редкость метода оценена только относительно двух команд в примере.',
      wide: { w: 800, h: 622 },
      mobile: { w: 360, h: 755 },
      headers: ['Критерий', 'Вопрос', 'Ответ', 'Основание в примере'],
      rows: [
        ['V', 'Есть ли польза?', 'Да', 'Спорные счета закрывают за одну проверку.'],
        [
          'R',
          'Насколько редок метод?',
          'Редок',
          'У двух сопоставимых команд такие счета проходят повторную проверку.',
        ],
        [
          'I',
          'Трудно ли его повторить?',
          'Да',
          'Для разбора нужен архив прежних решений с пояснениями эксперта.',
        ],
        ['O', 'Кто ещё им владеет?', 'Только эксперт', 'Коллеги передают спорный счёт тому же специалисту.'],
      ],
    },
  },
  en: {
    readinessLink: 'Compare two groups on the new route',
    market: {
      id: 'market-capacity',
      title: 'How many new clients can we serve?',
      alt: 'Expected demand is 20 clients a year. The team can serve 12.',
      caption:
        'With outreach still at 80 companies, raising capacity from 12 to 24 brings eight more contracts. Beyond that point, demand limits sales.',
      tableSummary: 'View as a table',
      afterTable:
        'Delivery capacity limits sales. Before adding staff, check whether demand will cover the extra contracts.',
      wide: { w: 800, h: 588 },
      mobile: { w: 360, h: 651 },
      headers: ['Measure', 'Annual calculation'],
      rows: [
        ['Total addressable market (TAM)', '2,000 companies'],
        ['Companies in the target segment and territory (SAM)', '400 of the 2,000 companies'],
        ['Demand from sales outreach', '80 companies × 25% = 20 clients'],
        ['Delivery capacity', '240 staff days ÷ 20 days per client = 12 clients'],
        [
          'Serviceable obtainable market (SOM)',
          'The lower of 20 and 12 is 12 contracts. 12 × RUB 100,000 = RUB 1,200,000.',
        ],
        ['If the team can serve 24 clients', 'With demand unchanged, 20 contracts worth RUB 2,000,000.'],
      ],
    },
    capacity: {
      open: 'Try a different sales scenario',
      intro:
        'Change outreach and delivery capacity. One in four companies buys and each contract is worth RUB 100,000. The model counts whole contracts over one year.',
      reachLabel: 'Companies the sales team will contact',
      capacityLabel: 'Clients the delivery team can serve',
      demandLabel: 'Expected demand',
      contractsLabel: 'Annual contracts',
      revenueLabel: 'Annual revenue',
      reset: 'Reset to the example',
      limitTeam: 'Delivery capacity limits sales.',
      limitDemand: 'Demand limits sales.',
      limitMatch: 'Demand matches delivery capacity.',
    },
    channel: {
      id: 'channel-choice',
      title: 'Sell directly or through a partner?',
      alt: 'With the current margin score the partner leads. If the partner raises its fee, direct sales come first.',
      caption: 'The choice turns on one contract term. Confirm the fee rate and recalculate margin per order.',
      tableSummary: 'View as a table',
      afterTable:
        'Multiply each score by the criterion weight and add the products. If the partner raises its fee, the margin score falls from 3 to 2 and the partner total falls from 3.60 to 3.15. Before deciding, request the fee rate and calculate margin per order.',
      wide: { w: 800, h: 528 },
      mobile: { w: 360, h: 640 },
      headers: ['Criterion', 'Weight', 'Own team', 'Partner', 'Partner with a higher fee'],
      rows: [
        ['Margin per order', '45%', '4', '3', '2'],
        ['Speed of first sales', '30%', '2', '5', '5'],
        ['Control of the customer relationship', '25%', '4', '3', '3'],
        ['Weighted total out of 5', '100%', '3.40', '3.60', '3.15'],
      ],
    },
    onboarding: {
      id: 'onboarding-trial',
      title: 'Can the next cohort move to the new route?',
      alt: 'On the new route a new hire works independently after 11 days instead of 15. Errors rose to three in 100 answers against a threshold of two.',
      caption:
        'Ask the mentor to review the three incorrect answers. Repeat the check with the next comparable cohort.',
      tableSummary: 'View as a table',
      afterTable:
        'In this example the expansion rule allows up to two incorrect answers in 100. The new group has three. Review those answers and retest on a comparable cohort. Comparing two cohorts alone does not prove what caused the difference.',
      wide: { w: 800, h: 600 },
      mobile: { w: 360, h: 640 },
      headers: ['Measure', 'Previous route', 'New route'],
      rows: [
        [
          'Working days to the first independent answer accepted on the shared checklist (median)',
          '15',
          '11',
        ],
        ['Mentor hours per new hire over four weeks (median)', '8', '6'],
        ['Incorrect answers in 100 checked answers per group', '2', '3'],
      ],
    },
    knowledge: {
      id: 'expert-knowledge',
      title: 'Who can settle a disputed invoice without the expert?',
      alt: 'Four VRIO questions show that only one specialist can settle disputed invoices.',
      caption:
        'A colleague receives a new disputed invoice. The expert checks the answer and updates the guide where help was needed.',
      tableSummary: 'View as a table',
      afterTable:
        'Only one specialist can close disputed invoices. Record the review steps, give a colleague a new invoice, and ask the expert to check the result. Rarity is judged only against the two teams in the example.',
      wide: { w: 800, h: 580 },
      mobile: { w: 360, h: 700 },
      headers: ['Criterion', 'Question', 'Answer', 'Evidence in the example'],
      rows: [
        ['V', 'Does it add value?', 'Yes', 'Disputed invoices can be settled in one review.'],
        [
          'R',
          'Is the method rare?',
          'Yes',
          'In two comparable teams such invoices still need a second review.',
        ],
        [
          'I',
          'Is it hard to copy?',
          'Yes',
          'The review needs an archive of past decisions with the expert’s notes.',
        ],
        [
          'O',
          'Who else can apply it?',
          'Only the expert',
          'Colleagues pass disputed invoices to the same specialist.',
        ],
      ],
    },
  },
};
