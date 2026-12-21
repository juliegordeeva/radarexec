import type { Locale } from './types';

export const scenarioMap = {
  ru: {
    label: 'Сценарная карта выхода на новый рынок',
    question: 'Открывать ли сервис в новом регионе?',
    brief: 'Компания обслуживает оборудование и обещает приехать за четыре часа.',
    demand: 'Готовы заказать по предложенной цене',
    demandOptions: ['1 из 10 компаний', '3 из 10 компаний'],
    response: 'Пробные выезды в пределах четырёх часов',
    responseOptions: ['4 из 5 выездов', '5 из 5 выездов'],
    decision: 'Решение',
    link: 'Сравнить четыре сценария',
    fullTitle: 'Условия пилотного запуска',
    thresholds:
      'Для этого примера директора договорились о двух условиях. Хотя бы три из десяти опрошенных компаний должны письменно подтвердить готовность заказать обслуживание по предложенной цене. Бригада должна успеть за четыре часа на всех пяти пробных выездах.',
    headings: ['Готовы заказать', 'Выезды в срок', 'Что делать'],
    foot: 'Цифры условные. Письменное подтверждение показывает интерес по указанной цене. Прогноз выручки потребует данных о заключённых договорах и затратах.',
    rowLabels: ['5 в срок', '0–4 в срок'],
    colLabels: ['0–2 подтверждения', '3–10 подтверждений'],
    axisY: 'Выезды за четыре часа из пяти',
    axisX: 'Подтверждения цены из десяти',
    checkTitle: 'Проверить свои данные',
    checkIntro:
      'Для предложения первых договоров нужны минимум 3 подтверждения из 10 и 5 выездов из 5 в срок. Приезд ровно за 4 часа засчитывается.',
    confirmLabel: 'Письменные подтверждения из 10',
    visitLabel: 'Выезды в срок из 5',
    pick: 'Выберите число',
    needBoth: 'Нужны результаты опроса 10 компаний и всех 5 выездов.',
    needConfirm: 'Укажите, сколько компаний письменно подтвердили готовность заказать обслуживание.',
    needVisits: 'Укажите, на скольких из пяти выездов бригада приехала в течение четырёх часов.',
    basedOn: 'По вашим данным',
    // Array order: 0=postpone, 1=revise, 2=test district, 3=open
    cases: [
      [
        'Отложить запуск',
        'Спрос ниже порога. Были опоздания. Сначала выяснить, почему покупатели отказались, и сколько стоит обеспечить выезд в срок.',
      ],
      [
        'Изменить предложение',
        'Бригада успевает, но желающих мало. Коммерческому директору стоит поговорить с теми, кто отказался, и проверить условия договора.',
      ],
      [
        'Проверить один район',
        'Порог по цене пройден. Операционный директор проверит маршруты и затраты в одном районе. Если там срок недостижим, пересмотрим условия или остановим запуск.',
      ],
      [
        'Предложить первые договоры',
        'Проверьте маржу и доступность бригады до подписания. Дальнейшее расширение зависит от оплаченных заказов и соблюдения срока в реальной работе.',
      ],
    ],
    fills: [
      { tint: '#f5e6df', shade: '#813e2b' },
      { tint: '#f3ecdb', shade: '#76521b' },
      { tint: '#e1ecef', shade: '#205163' },
      { tint: '#dfeee4', shade: '#185341' },
    ],
  },
  en: {
    label: 'Decision matrix · pilot conditions',
    question: 'Should we open a regional service operation?',
    brief: 'An equipment maintenance company promises to reach the customer within four hours.',
    demand: 'Buyers willing to order at the quoted price',
    demandOptions: ['1 of 10 firms', '3 of 10 firms'],
    response: 'Trial visits within four hours',
    responseOptions: ['4 of 5 visits', '5 of 5 visits'],
    decision: 'Decision',
    link: 'Compare all four scenarios',
    fullTitle: 'Four options for entering the region',
    thresholds:
      'In this example, the directors set two conditions. At least three of the ten firms interviewed must confirm in writing that they would buy at the quoted price. The service team must reach the customer within four hours on all five trial visits.',
    headings: ['Willing buyers', 'On-time visits', 'What to do'],
    foot: 'The figures are illustrative. Written interest tests willingness to buy at this price. A revenue forecast also needs signed contracts and cost estimates.',
    rowLabels: ['5 on time', '0–4 on time'],
    colLabels: ['0–2 confirmations', '3–10 confirmations'],
    axisY: 'On-time visits out of five',
    axisX: 'Price confirmations out of ten',
    checkTitle: 'Check your figures',
    checkIntro:
      'To offer initial contracts, at least 3 of 10 companies must confirm interest and all 5 visits must be on time. Arrival at exactly 4 hours counts as on time.',
    confirmLabel: 'Written confirmations out of 10',
    visitLabel: 'On-time visits out of 5',
    pick: 'Select a number',
    needBoth: 'Enter the results for all 10 companies and all 5 trial visits.',
    needConfirm: 'Enter the number of companies that confirmed in writing they would order at the quoted price.',
    needVisits: 'Enter the number of trial visits where the team arrived within four hours.',
    basedOn: 'Based on your figures',
    cases: [
      [
        'Postpone the launch',
        'Demand fell short and the team ran late. Find out why buyers declined and what it would cost to meet the response time.',
      ],
      [
        'Revise the offer',
        'On time, but demand fell short. The sales director should ask buyers why they declined and test revised terms.',
      ],
      [
        'Test one district',
        'Interest met the threshold. Operations will retest response times and costs in one district. Revise the offer or stop if the deadline remains out of reach.',
      ],
      [
        'Offer initial contracts',
        'Check margins and crew availability before signing. Expand only after reviewing paid orders and response times in live operations.',
      ],
    ],
    fills: [
      { tint: '#f5e6df', shade: '#813e2b' },
      { tint: '#f3ecdb', shade: '#76521b' },
      { tint: '#e1ecef', shade: '#205163' },
      { tint: '#dfeee4', shade: '#185341' },
    ],
  },
} as const satisfies Record<Locale, object>;

/** Map confirmations (0–10) and on-time visits (0–5) to case index. */
export function scenarioCaseFromFigures(confirmations: number, onTimeVisits: number): number {
  const highDemand = confirmations >= 3;
  const onTime = onTimeVisits === 5;
  if (onTime && !highDemand) return 1;
  if (onTime && highDemand) return 3;
  if (!onTime && !highDemand) return 0;
  return 2;
}
