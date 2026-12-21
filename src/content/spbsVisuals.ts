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
        'При конверсии 25% из 80 контактов ожидаем 20 договоров. Сейчас команда может выполнить 12. Удвоение мощности до 24 даёт место ещё для восьми продаж по этому прогнозу. Четыре места останутся свободными.',
      tableSummary: 'Открыть в виде таблицы',
      afterTable:
        'В этой модели TAM и SAM измеряем числом компаний. Доступный объём на год оцениваем по охвату, конверсии и мощности. Проверяем, сколько компаний купят именно по нашей цене и в какой срок.',
      wide: { w: 800, h: 632 },
      mobile: { w: 360, h: 703 },
      headers: ['Что считаем', 'Расчёт за год'],
      rows: [
        ['Весь рынок (TAM)', '2 000 компаний'],
        ['Подходящие по профилю и территории (SAM)', '400 из 2 000 компаний'],
        ['Клиенты через отдел продаж', '80 компаний × 25% = 20 клиентов'],
        ['Возможности команды', '240 доступных человеко-дней ÷ 20 на клиента = 12 клиентов'],
        ['Достижимый объём (SOM)', 'Меньшее из 20 и 12 = 12 контрактов. 12 × 100 000 ₽ = 1 200 000 ₽.'],
        ['Если команда может принять 24 клиента', 'При том же спросе — 20 контрактов и 2 000 000 ₽.'],
      ],
    },
    capacity: {
      open: 'Проверить другой объём продаж',
      intro:
        'Для плана на год примем конверсию 25% и стоимость договора 100 000 ₽. Дробное число договоров округляем вниз. Меняйте охват и мощность, чтобы увидеть ограничение.',
      reachLabel: 'Со сколькими компаниями свяжемся',
      capacityLabel: 'Сколько клиентов сможем обслужить',
      demandLabel: 'Ожидаемый спрос',
      contractsLabel: 'Контракты за год',
      revenueLabel: 'Стоимость договоров',
      reset: 'Вернуть исходные условия',
      limitTeam: 'Объём ограничивает время команды.',
      limitDemand: 'Объём ограничивает спрос.',
      limitMatch: 'Спрос и возможности команды совпадают.',
    },
    channel: {
      id: 'channel-choice',
      title: 'Продавать самим или через партнёра?',
      alt: 'Партнёр лидирует с 3,60 против 3,40. При оценке маржи в 2 балла его итог составит 3,15.',
      caption:
        'Сравниваем каналы после проверки обязательных условий. Приоритеты и оценки условны. Если из-за комиссии балл партнёра за маржу снизится с 3 до 2, вперёд выйдут прямые продажи.',
      tableSummary: 'Открыть в виде таблицы',
      afterTable:
        'Умножьте каждую оценку на вес критерия и сложите результаты. В выбранном сценарии повышение комиссии снижает оценку маржи партнёра с 3 до 2. Итог партнёра падает с 3,60 до 3,15. До решения запросите ставку комиссии и рассчитайте маржу с заказа.',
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
      alt: 'Медиана времени до первого принятого самостоятельного ответа составила 11 рабочих дней вместо 15. Ошибок стало три на 100 ответов при пороге два.',
      caption:
        'Новички начали отвечать самостоятельно на четыре рабочих дня раньше по медиане. В 100 ответах нашли три с ошибкой при допустимых двух. Перед следующим набором разберём их с наставником и повторим проверку на сопоставимой группе.',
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
  },
  en: {
    readinessLink: 'Compare two groups on the new route',
    market: {
      id: 'market-capacity',
      title: 'How many new clients can we serve?',
      alt: 'Expected demand is 20 clients a year. The team can serve 12.',
      caption:
        'At 25% conversion, 80 prospects translate into 20 expected contracts. Capacity is 12. Doubling it to 24 would allow eight more sales under this forecast, with four slots unused.',
      tableSummary: 'View as a table',
      afterTable:
        'TAM and SAM count companies. The one-year estimate uses reach, conversion and delivery capacity. Test which firms will pay our price and when.',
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
        'Assume a 25% conversion rate and RUB 100,000 per contract for the year. Round down to whole contracts. Change reach and capacity to see what constrains sales.',
      reachLabel: 'Companies the sales team will contact',
      capacityLabel: 'Clients the delivery team can serve',
      demandLabel: 'Expected demand',
      contractsLabel: 'Annual contracts',
      revenueLabel: 'Contract value',
      reset: 'Reset to the example',
      limitTeam: 'Delivery capacity limits sales.',
      limitDemand: 'Demand limits sales.',
      limitMatch: 'Demand matches delivery capacity.',
    },
    channel: {
      id: 'channel-choice',
      title: 'Sell directly or through a partner?',
      alt: 'The partner leads 3.60 to 3.40. A margin score of 2 lowers the partner’s total to 3.15.',
      caption: 'First check the terms both channels must meet. These weights and ratings are illustrative. If commission cuts the partner’s margin score from 3 to 2, direct sales take the lead.',
      tableSummary: 'View as a table',
      afterTable:
        'Multiply each score by the criterion weight and add the products. In this sensitivity test, a higher fee lowers the margin score from 3 to 2 and the partner total falls from 3.60 to 3.15. Before deciding, request the fee rate and calculate margin per order.',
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
      alt: 'Median time to the first accepted reply was 11 working days rather than 15. Errors rose to three in 100 answers against a threshold of two.',
      caption:
        'Median time to the first accepted reply fell by four working days. Three of the 100 replies contained an error, above the limit of two. Review those replies with the mentor and repeat the trial with a comparable group before expanding.',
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
  },
};
