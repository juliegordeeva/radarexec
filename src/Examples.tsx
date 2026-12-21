import { Link } from 'react-router-dom';
import { homeToolLinks, homeToolsHeading, homeKnowledgeTeaser, homeServiceLinks } from '@/content/homeExtras';
import { practiceHeroes } from '@/content/practiceHeroes';
import { teamSessionCopy } from '@/content/teamSession';
import { useLocale, localizedTo } from '@/i18n';
import { assetUrl } from '@/lib/utils';
import { trackEvent } from '@/lib/analytics';
import { Container } from '@/components/ui/Container';

const artwork = [
  'images/practices/service-area.jpg',
  'images/practices/shared-engineers.jpg',
  'images/practices/onboarding.jpg',
  'images/cover.webp',
];

export function Story({ index, detail = false }: { index: number; detail?: boolean }) {
  const lang = useLocale();
  const en = lang === 'en';
  const knowledge = homeKnowledgeTeaser[lang];
  const tool = homeToolLinks[lang][index];
  const practice = homeServiceLinks[lang].items[index];
  function recordExample(placement: string) {
    trackEvent('example_open', { service_id: practice.id, lang, placement });
  }
  const StoryHeading = detail ? 'h2' : 'h3';
  const title =
    index === 3
      ? knowledge.quote.split('*').slice(0, 2)
      : [
          en
            ? ['Should we launch our service ', 'in a new region?']
            : ['Открывать ли сервис ', 'в новом регионе?'],
          en
            ? ['Which project should ', 'the group postpone?']
            : ['Какой проект отложить ', 'в интересах холдинга?'],
          en
            ? ['Who can work a shift ', 'without a mentor?']
            : ['Кого можно поставить в смену ', 'без наставника?'],
        ][index];
  const alt = en
    ? [
        'A gold route links industrial sites on both sides of a river.',
        'A single rail track branches into two possible routes.',
        'A new colleague takes the last steps independently, with the mentor a few steps behind.',
        'Three paper profiles, a fragment of a technical drawing and an open gold circle.',
      ]
    : [
        'Золотая линия маршрута соединяет предприятия на двух берегах реки.',
        'Стрелка разводит одну железнодорожную колею на два пути.',
        'Сотрудница самостоятельно поднимается на верхнюю площадку. Наставник на несколько ступеней позади.',
        'Три бумажных профиля, фрагмент чертежа и разомкнутый золотой круг.',
      ];
  const cross = en
    ? [
        [
          'Education',
          'Our classes are full. Would we earn more by adding a cohort or licensing the course to a partner?',
        ],
        [
          'Software',
          'We can enter a new country or deliver the feature our largest customer needs to renew. Which delay would cost us more?',
        ],
        [
          'Retail',
          'How many stores can we open this season if the same managers have to train each new team?',
        ],
        [
          'Investment',
          'If our investment director leaves, will the committee still know why it turned down a deal that passed the financial tests?',
        ],
      ]
    : [
        [
          'Образование',
          'Все группы в нашей школе заполнены. Что выгоднее — открыть ещё один поток или продать партнёру лицензию на курс?',
        ],
        [
          'ИТ',
          'Наша команда может выйти на рынок новой страны или доработать продукт для продления крупнейшего контракта. Какая отсрочка обойдётся нам дороже?',
        ],
        [
          'Розничная сеть',
          'Сколько магазинов мы можем открыть за сезон, если каждую новую команду обучают одни и те же управляющие?',
        ],
        [
          'Инвестиции',
          'Если уйдёт инвестиционный директор, как комитет узнает, почему мы отказались от сделки, которая прошла финансовую проверку?',
        ],
      ];
  const first = index === 0,
    second = index === 1,
    third = index === 2;
  const practiceName = index === 3 ? practice.label : practiceHeroes[lang][practice.id].h1;
  return (
    <article
      className={'brief-story' + (detail ? ' in-practice' : '')}
      id={detail ? undefined : index === 3 ? 'knowledge' : undefined}
    >
      <div className="story-grid">
        <div className="story-body">
          <p className="story-label">{knowledge.eyebrow}</p>
          <StoryHeading className="story-heading">
            {title[0]}
            <em>{title[1]}</em>
          </StoryHeading>
          <div className="story-copy">
            {detail && first && (
              <>
                <p>
                  {en
                    ? 'We priced the service on the assumption that one crew could cover the entire region. Will the crew reach every customer within four hours at that price?'
                    : 'В расчёт заложили одну бригаду на весь регион. Хватит ли её, чтобы по предложенной цене приезжать к каждому клиенту за четыре часа?'}
                </p>
                <p>
                  {en
                    ? 'The test has two parts. Ask potential customers to confirm the price in writing, then time the journeys to their sites.'
                    : 'Сначала попросим потенциальных клиентов письменно подтвердить, что их устраивает цена. Затем проверим время в пути до их предприятий.'}
                </p>
              </>
            )}
            {detail && second && (
              <>
                <p>
                  {en
                    ? 'Each division needs the engineers for a full quarter. Who will revise the launch date and sales target if the group gives existing contracts priority?'
                    : 'Каждому дивизиону нужна вся команда инженеров на квартал. Если в приоритете поставки, кто изменит дату запуска линии и план продаж?'}
                </p>
                <p>
                  {en
                    ? 'In a two-day workshop, the executive team schedules both projects. Three months later it compares six decisions with what actually changed in the plans.'
                    : 'На двухдневной сессии директора составляют единый график для обоих проектов. Через три месяца сверяют шесть договорённостей с планами подразделений.'}
                </p>
              </>
            )}
            {detail && third && (
              <>
                <p>
                  {en
                    ? 'A customer asks for a change of terms. Can the new hire find the policy, identify who can approve the change and explain the next step?'
                    : 'Клиент просит изменить условия. Найдёт ли новичок действующую инструкцию? Определит ли, кто согласует изменения? Объяснит ли клиенту, что будет дальше?'}
                </p>
                <p>
                  {en ? (
                    <>
                      <strong>Three steps</strong> make up the exercise. For an independent shift, the manager
                      checks a <strong>fourth skill</strong> too. Can the employee record the decision in the
                      system?
                    </>
                  ) : (
                    <>
                      В задании <strong>три действия</strong>. Чтобы поставить сотрудника в смену без
                      наставника, руководитель проверит и <strong>четвёртый навык</strong> — как новичок
                      записывает решение в системе.
                    </>
                  )}
                </p>
                <p>
                  {en
                    ? 'How many new branches can we open next quarter if the team needs more time than planned to train each new hire?'
                    : 'Сколько новых подразделений мы можем открыть в следующем квартале, если подготовка сотрудников к самостоятельной работе занимает больше времени, чем предусмотрено планом развития сети?'}
                </p>
              </>
            )}
            {!detail && first && (
              <>
                <p>
                  {en ? (
                    <>
                      At the proposed price, <strong>3 of 10 companies</strong> confirmed in writing that they
                      would place an order. The service team arrived within four hours on{' '}
                      <strong>4 of 5 trial visits</strong>.
                    </>
                  ) : (
                    <>
                      <strong>3 из 10 компаний</strong> письменно подтвердили, что готовы заказать
                      обслуживание по предложенной цене. Бригада успела к клиенту за четыре часа в{' '}
                      <strong>4 случаях из 5</strong>.
                    </>
                  )}
                </p>
                <p>
                  {en ? (
                    <>
                      <strong>Test one district.</strong> Establish where one crew can meet the deadline and
                      how many orders it would take to cover costs.
                    </>
                  ) : (
                    <>
                      <strong>Проверить один район.</strong> Сначала выясним, где одна бригада выдержит этот
                      срок и сколько заказов потребуется, чтобы покрыть затраты.
                    </>
                  )}
                </p>
              </>
            )}
            {!detail && second && (
              <>
                <p>
                  {en
                    ? 'Two divisions need the same engineers. This quarter the team can either fulfil existing contracts or launch a new production line.'
                    : 'Двум дивизионам нужны одни и те же инженеры. За квартал они успеют либо выполнить поставки по контрактам, либо запустить новую линию.'}
                </p>
                <p className="story-voice">
                  <em>{teamSessionCopy[lang].quote}</em>
                </p>
                <p>
                  {en ? (
                    <>
                      The group kept its delivery dates and moved the launch back one quarter. Three months
                      later, a review found that{' '}
                      <strong>in two of six cases, staff had moved but deadlines had stayed the same.</strong>
                    </>
                  ) : (
                    <>
                      Поставки сохранили в графике, запуск сдвинули на квартал. Через три месяца проверили
                      шесть решений о переводе сотрудников.{' '}
                      <strong>В двух случаях людей перевели, а сроки не пересмотрели.</strong>
                    </>
                  )}
                </p>
              </>
            )}
            {!detail && third && (
              <>
                <p>
                  {en ? (
                    <>
                      By day 60, <strong>8 of 12</strong> new support staff could work independently. The
                      manager had planned for <strong>9</strong>.
                    </>
                  ) : (
                    <>
                      К 60-му дню в службе поддержки готовы работать самостоятельно <strong>8 из 12</strong>{' '}
                      новичков. План — <strong>9</strong>.
                    </>
                  )}
                </p>
                <p>
                  {en
                    ? 'Three of the other four still ask their mentor who can approve a change to a customer’s terms. The fourth needs help recording the decision in the system.'
                    : 'Трое из четырёх оставшихся пока спрашивают наставника, кто вправе согласовать новые условия для клиента. Четвёртому нужна помощь, чтобы записать решение в системе.'}
                </p>
              </>
            )}
            {index === 3 && (
              <>
                <p>{knowledge.question}</p>
                <p>
                  {en
                    ? 'A project manager spotted a delay in the supplier’s assembly schedule. The next team will have a sample email asking for that schedule by component and a list of early warning signs.'
                    : 'Руководитель проекта заметил отставание, когда запросил график сборки по узлам. Следующей команде останутся образец письма поставщику и перечень ранних признаков задержки.'}
                </p>
              </>
            )}
          </div>
          {!detail && (
            <div className="story-tools">
              <Link
                to={localizedTo(tool?.to ?? knowledge.to, lang)}
                onClick={() => recordExample(tool ? 'home-changes-primary' : 'home-knowledge')}
              >
                {tool?.primaryLabel ?? knowledge.linkLabel}
                <span aria-hidden="true"> →</span>
              </Link>
              {tool && (
                <Link
                  to={localizedTo(tool.secondaryTo, lang)}
                  onClick={() => recordExample('home-changes-secondary')}
                >
                  {tool.secondaryLabel}
                  <span aria-hidden="true"> →</span>
                </Link>
              )}
            </div>
          )}
        </div>
        <figure className="story-image">
          <img
            loading="lazy"
            decoding="async"
            src={assetUrl(artwork[index])}
            width="1536"
            height="1024"
            alt={alt[index]}
          />
          {!detail && (
            <figcaption>
              <Link to={localizedTo('/practices/' + practice.id + '/', lang)}>
                {practiceName}
                <span aria-hidden="true">→</span>
              </Link>
            </figcaption>
          )}
          {!detail && (
            <div className="other-field">
              <b>{cross[index][0]}</b>
              <p>{cross[index][1]}</p>
            </div>
          )}
        </figure>
      </div>
    </article>
  );
}

export function Examples() {
  const lang = useLocale();
  return (
    <section id="changes" className="brief-section">
      <Container>
        <div className="brief-intro">
          <h2>{homeToolsHeading[lang]}</h2>
          <p>
            {lang === 'ru'
              ? 'Примеры управленческих задач. Ситуации и цифры условные.'
              : 'The situations and figures in these examples are illustrative.'}
          </p>
        </div>
        {[0, 1, 2, 3].map((i) => (
          <Story key={i} index={i} />
        ))}
      </Container>
    </section>
  );
}
