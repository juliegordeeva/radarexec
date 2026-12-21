import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useLocale } from '@/i18n';
import { practiceHeroes } from '@/content/practiceHeroes';
import { marketCanvas } from '@/content/marketCanvas';
import { Container } from '@/components/ui/Container';
import type { ServiceId } from '@/content/services';

const paths = {
  'market-research': [
    ['business-model', 'Канва бизнес-модели', 'Business model canvas'],
    ['market-capacity', 'Загрузка команды', 'Team capacity'],
    ['scenario-map', 'Сценарная карта', 'Scenario map'],
    ['acquisition-calculator', 'Расходы на заказ', 'Cost per order'],
  ],
  'strategy-facilitation': [
    ['team-alignment', 'Решение топ-команды', 'Executive team decision'],
    ['interest-matrix', 'Матрица интересов', 'Stakeholder matrix'],
    ['review-dashboard', 'Контрольная встреча', 'Milestone review'],
    ['channel-choice', 'Каналы продаж', 'Sales channels'],
    ['own-facilitator', 'Для своего ведущего', 'Support for your facilitator'],
  ],
  'employee-onboarding': [
    ['onboarding-dashboard', 'Первые 90 дней', 'First 90 days'],
    ['readiness-check', 'Лист наблюдения', 'Observation checklist'],
    ['onboarding-trial', 'Сравнение групп', 'Compare groups'],
    ['internal-learning', 'Обучение команды', 'Team training'],
  ],
  'knowledge-management': [
    ['request', 'Запрос в бюро', 'Client enquiry'],
    ['diagnostics', 'Как работает бюро', 'How we work'],
    ['ai-editorial', 'Редакция базы знаний', 'Editorial support'],
  ],
};
export function PracticeLinks({ id }: { id: ServiceId }) {
  const en = useLocale() === 'en';
  return (
    <nav className="practice-links" aria-label={en ? 'On this page' : 'На этой странице'}>
      {paths[id].map(([key, ru, eng]) => (
        <Link key={key} to={{ hash: '#' + key }}>
          {en ? eng : ru} <span aria-hidden="true">↓</span>
        </Link>
      ))}
    </nav>
  );
}

export function PracticeIntro({ id, crumbs, cta }: { id: ServiceId; crumbs: ReactNode; cta: ReactNode }) {
  const lang = useLocale();
  const en = lang === 'en';
  const hero = practiceHeroes[lang][id];
  const training = id === 'employee-onboarding';
  const research = id === 'market-research';
  const note = research
    ? marketCanvas[lang].extra
    : id === 'strategy-facilitation'
      ? en
        ? 'Have a facilitator? We can prepare a script, a business model or a facilitation plan for your specific decision.'
        : 'Если у вас свой ведущий, можно отдельно заказать сценарий, бизнес-модель или индивидуальную модель фасилитации.'
      : en
        ? 'We also design training for existing teams with your managers and external specialists.'
        : 'Для действующих команд создаём курсы с участием ваших руководителей и приглашённых отраслевых экспертов.';
  return (
    <section className="practice-intro">
      <Container>
        {crumbs}
        <div className="practice-first">
          <div>
            <h1>{hero.h1}</h1>
            <p className="practice-lead">{hero.task}</p>
            <p className="practice-aside">{note}</p>
            {cta}
          </div>
          <section
            id={id === 'strategy-facilitation' ? 'preparation' : undefined}
            className="practice-results"
          >
            <h2>{hero.resultsHeading}</h2>
            {hero.results.map((item, i) => (
              <div key={item.title}>
                <h3>{item.title}</h3>
                {training && i === 2 ? (
                  <>
                    <p>
                      {en
                        ? 'Our learning designers and business psychologists choose local and international methods tested in your industry. We can also design a method for your organisation.'
                        : 'Методологи и бизнес-психологи бюро подберут российские и международные методики, проверенные в вашей отрасли. По запросу разработаем методику для вашей компании.'}
                    </p>
                    <p>
                      <strong>eNPS. </strong>
                      {en
                        ? 'A separate question measures how likely employees are to recommend you as an employer.'
                        : 'Отдельно оценим, готовы ли сотрудники рекомендовать компанию как работодателя.'}
                    </p>
                  </>
                ) : (
                  <p>{item.body}</p>
                )}
              </div>
            ))}
          </section>
        </div>
        <PracticeLinks id={id} />
      </Container>
    </section>
  );
}
