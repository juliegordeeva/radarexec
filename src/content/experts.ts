import type { Expert, Locale } from './types';

type ExpertsContent = {
  meta: { id: string; label: string };
  headline: string;
  intro: string;
  founderNote: string;
  experts: Expert[];
};

// Команда экспертов бюро. Единый источник для страницы «Эксперты» и блока команды на главной.
// Факты (образование, опыт) не выдумываются — только подтверждённые владельцем данные.
// EN: имена транслитерированы, названия организаций — по общепринятым формам (на сверке у владельца).
export const expertsContent: Record<Locale, ExpertsContent> = {
  ru: {
    meta: { id: 'experts', label: 'Эксперты' },
    headline: 'Кто ведёт проекты бюро',
    intro:
      'Если вы решаете, стоит ли выпускать новый продукт, начнём с анализа спроса и расчёта затрат. Если директора по-разному оценивают перспективы проекта, соберём их на стратегическую сессию.',
    founderNote:
      'Юлия Гордеева основала РАДАР EXECUTIVE и руководит разработкой практики бизнес-моделирования. Она помогает руководителям разных подразделений и стран сопоставить расчёты и договориться, кто отвечает за принятое решение.',
    experts: [
      {
        id: 'yulia-gordeeva',
        name: 'Юлия Гордеева',
        role: 'Основатель, директор разработки',
        specialization: 'Бизнес-моделирование управленческих процессов',
        isFounder: true,
        photo: 'images/yulia-gordeeva.png',
        education:
          'Лингвистика, финансы, управление, MBA, бизнес-психология и организационное консультирование, коучинг, продюсирование.',
        experience: [
          '2010–2022 — руководитель международных корпоративных программ обучения IBS Plekhanov.',
          '2022 — наст. время — руководитель консалтинговых и обучающих практик для среднего и крупного бизнеса.',
        ],
      },
      {
        id: 'oleg-emikh',
        name: 'Олег Емих',
        role: 'Директор разработки',
        specialization: 'Корпоративное образование',
        exampleTask:
          'Как выстроить обучение внутри компании? Олег руководил корпоративной академией и работает с системами подготовки руководителей.',
        photo: 'images/oleg-emikh.png',
        education: 'Кандидат технических наук.',
        experience: [
          '2006–2014 — руководитель корпоративной академии.',
          '2006–2024 — директор альянса «Бизнес-консалтинга».',
          '2022 — наст. время — заместитель директора Школы управления Финансового университета при Правительстве РФ.',
        ],
      },
      {
        id: 'olga-gordeeva',
        name: 'Ольга Гордеева',
        role: 'Директор разработки',
        specialization: 'Продукт и аналитика',
        exampleTask:
          'Какие данные о клиентах стоит проверить перед запуском продукта? Ольга руководила продуктовой аналитикой в трёх банках.',
        photo: 'images/olga-gordeeva.png',
        photoPosition: 'center',
        education:
          'Магистр управления проектами (Россия). Магистр Business Administration (SKEMA, Франция). Магистр организационного консультирования (Россия). Магистр Counseling (The University of Manchester, Великобритания).',
        experience: [
          '2024 — наст. время — директор по продукту инвестиционного банка.',
          '2014–2024 — руководитель продуктовой аналитики в трёх крупных российских и международных банках.',
        ],
      },
      {
        id: 'valeria-lipova',
        name: 'Валерия Липова',
        role: 'Директор разработки',
        specialization: 'Эффективность бизнеса',
        exampleTask:
          'Как оценить отдачу от нового канала продаж? Валерия более десяти лет занимается развитием бизнеса и электронной коммерцией.',
        photo: 'images/valeria-lipova.jpg',
        education: 'Юрист, продюсер.',
        experience: [
          'Более 10 лет на позициях CBDO / Head of E-commerce. Десятки проектов в e-commerce, travel tech, B2B, e-grocery и на маркетплейсах: Яндекс, МТС Travel, Moldretail Group.',
        ],
      },
      {
        id: 'lada-kuzminskaya',
        name: 'Лада Кузминская',
        role: 'Директор разработки',
        specialization: 'Маркетинг и партнёрства',
        exampleTask:
          'Как привлечь к образовательному проекту компании и государственные организации? Лада более двенадцати лет работает в сфере образования и развивает такие партнёрства.',
        photo: 'images/lada-kuzminskaya.png',
        education: 'Метрология, экономика и управление, международное управление, MBA.',
        experience: [
          'Более 12 лет в управлении образовательными системами, сотрудничестве с государственными организациями, развитии нового бизнеса в сфере образования и кооперации с индустриальными партнёрами.',
        ],
      },
      {
        id: 'elizaveta-sarycheva',
        name: 'Елизавета Сарычева',
        role: 'Директор разработки',
        specialization: 'Устойчивость руководителя',
        exampleTask:
          'Как руководителю действовать под давлением, когда у команды меняются приоритеты? В опыте Елизаветы — международный консалтинг, проекты Олимпийских игр и FIFA.',
        photo: 'images/elizaveta-sarycheva.jpg',
        education: 'Менеджмент (туризм), управление организацией (Франция, магистр), коучинг (ICF).',
        experience: [
          'Два проекта Олимпийских игр, два проекта FIFA (2014–2025), 10 лет в международном консалтинге ICG Inc. для миссии Airbus.',
        ],
      },
    ],
  },
  en: {
    meta: { id: 'experts', label: 'Experts' },
    headline: 'Who leads our projects',
    intro:
      'For a new product, we start by assessing demand and estimating costs. If directors disagree about the project’s prospects, we bring them together for a strategy workshop.',
    founderNote:
      'Yulia Gordeeva founded RADAR EXECUTIVE and leads the development of its business modelling practice. She helps executives across functions and countries compare the figures and agree who will act on the decision.',
    experts: [
      {
        id: 'yulia-gordeeva',
        name: 'Yulia Gordeeva',
        role: 'Founder, Strategic Development Director',
        specialization: 'Business modeling of management processes',
        isFounder: true,
        photo: 'images/yulia-gordeeva.png',
        education:
          'Linguistics, finance, management, MBA, business psychology and organizational consulting, coaching, production.',
        experience: [
          '2010–2022 — Head of international corporate training programs, IBS Plekhanov.',
          '2022 – present — Head of consulting and training practices for mid-size and large businesses.',
        ],
      },
      {
        id: 'oleg-emikh',
        name: 'Oleg Emikh',
        role: 'Strategic Development Director',
        specialization: 'Corporate education',
        exampleTask:
          'How can a company build its own training programmes? Oleg has led a corporate academy and works on management education.',
        photo: 'images/oleg-emikh.png',
        education: 'PhD.',
        experience: [
          '2006–2014 — Head of a corporate academy.',
          '2006–2024 — Director of the Alliance of Business Consulting.',
          '2022 – present — Deputy Director, School of Management, Financial University under the Government of the Russian Federation.',
        ],
      },
      {
        id: 'olga-gordeeva',
        name: 'Olga Gordeeva',
        role: 'Strategic Development Director',
        specialization: 'Product management and analytics',
        exampleTask:
          'What customer data should you examine before launching a product? Olga has led product analytics at three banks.',
        photo: 'images/olga-gordeeva.png',
        photoPosition: 'center',
        education:
          'Master’s in Project Management (Russia). Master of Business Administration (SKEMA, France). Master’s in Organizational Consulting (Russia). Master’s in Counseling (The University of Manchester, UK).',
        experience: [
          '2024 – present — Chief Product Officer at an investment bank.',
          '2014–2024 — Head of product analytics at three major Russian and international banks.',
        ],
      },
      {
        id: 'valeria-lipova',
        name: 'Valeria Lipova',
        role: 'Strategic Development Director',
        specialization: 'Business performance',
        exampleTask:
          'What return can a new sales channel deliver? Valeria has over a decade of experience in business development and e-commerce.',
        photo: 'images/valeria-lipova.jpg',
        education: 'Lawyer, producer.',
        experience: [
          'More than 10 years as CBDO / Head of E-commerce. Dozens of projects in e-commerce, travel tech, B2B, e-grocery, and marketplaces: Yandex, MTS Travel, Moldretail Group.',
        ],
      },
      {
        id: 'lada-kuzminskaya',
        name: 'Lada Kuzminskaya',
        role: 'Strategic Development Director',
        specialization: 'Marketing and partnerships',
        exampleTask:
          'How can an education programme bring together businesses and public institutions? Lada has worked in education and partnerships for over twelve years.',
        photo: 'images/lada-kuzminskaya.png',
        education: 'Metrology, economics and management, international management, MBA.',
        experience: [
          'More than 12 years in managing educational systems, working with government organizations, developing new business in education, and cooperating with industry partners.',
        ],
      },
      {
        id: 'elizaveta-sarycheva',
        name: 'Elizaveta Sarycheva',
        role: 'Strategic Development Director',
        specialization: 'Leadership under pressure',
        exampleTask:
          'How can a leader respond when priorities change under pressure? Elizaveta’s experience spans international consulting, the Olympic Games and FIFA projects.',
        photo: 'images/elizaveta-sarycheva.jpg',
        education:
          'Management (tourism), organizational management (France, Master’s), coaching (ICF).',
        experience: [
          'Two Olympic Games projects, two FIFA projects (2014–2025), 10 years in international consulting at ICG Inc. for the Airbus mission.',
        ],
      },
    ],
  },
};
