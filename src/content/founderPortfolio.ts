export type PortfolioBlock =
  | { type: 'record'; title: string; body: string }
  | { type: 'publication'; heading: string; title: string; url: string; note: string };

export type FounderPortfolioChapterId =
  | 'fp-experience'
  | 'fp-projects'
  | 'fp-partners'
  | 'fp-education';

export type FounderPortfolioChapter = {
  id: FounderPortfolioChapterId;
  title: string;
  blocks: PortfolioBlock[];
};

export type FounderPortfolio = {
  title: string;
  eyebrow: string;
  name: string;
  summary: string[];
  figures: { value: string; label: string }[];
  toc: { id: FounderPortfolioChapterId; label: string }[];
  chapters: FounderPortfolioChapter[];
  contactLabel: string;
  closeLabel: string;
  tocLabel: string;
};

/** Эталон: dialog#folio в Bureau_Founder_RU_EN.html (§11.1). */
export const founderPortfolio: Record<'ru' | 'en', FounderPortfolio> = {
  ru: {
    title: 'Международное портфолио',
    eyebrow: 'Основатель бюро, директор разработки',
    name: 'Юлия Гордеева',
    summary: [
      'Я основала консалтинговое бюро РАДАР EXECUTIVE. Провожу стратегические сессии для управленческих команд и консультирую руководителей на русском и английском языках.',
      'Тему для\u00a0выступления мы с\u00a0вами можем найти ещё на\u00a0репетиции годового отчёта. Как\u00a0ваш продюсер я\u00a0предложу её организаторам конференции и\u00a0обсужу с\u00a0ними ваш гонорар.',
    ],
    figures: [
      { value: 'Около 500', label: 'часов стратегических сессий в год' },
      { value: 'Около 30', label: 'авторских курсов с 2022 года' },
    ],
    toc: [
      { id: 'fp-experience', label: 'Опыт' },
      { id: 'fp-projects', label: 'Проекты' },
      { id: 'fp-partners', label: 'Партнёры' },
      { id: 'fp-education', label: 'Образование' },
    ],
    chapters: [
      {
        id: 'fp-experience',
        title: 'Работа с руководителями',
        blocks: [
          {
            type: 'record',
            title: 'С 2022 года',
            body: 'Разработала около 30 авторских курсов. Веду около 500 часов стратегических сессий в год с руководителями компаний в металлургии, нефтяной и атомной промышленности и ИТ.',
          },
          {
            type: 'record',
            title: '2010–2022',
            body: 'В Международной школе бизнеса РЭУ им. Г. В. Плеханова руководила программами магистратуры и MBA. Вместе с зарубежными бизнес-школами разрабатывала корпоративные MBA и мини-MBA.',
          },
          {
            type: 'record',
            title: '2004–2010',
            body: 'В Финансовом университете и РЭУ им. Г. В. Плеханова преподавала деловой английский участникам Президентской программы подготовки управленческих кадров.',
          },
          {
            type: 'record',
            title: 'Преподавание в бизнес-школах',
            body: 'В качестве приглашённого преподавателя работаю с бизнес-школами МГУ, РУДН, РАНХиГС, Финансового университета и РЭУ им. Г. В. Плеханова. Веду курсы по стратегическому лидерству, планированию, организационной эффективности и личному бренду руководителя.',
          },
        ],
      },
      {
        id: 'fp-projects',
        title: 'Международные проекты',
        blocks: [
          {
            type: 'record',
            title: 'RADAR International',
            body: 'Продюсирую проекты коллег по Школе продюсирования Николая Картозии и представляю их на международных площадках.',
          },
          {
            type: 'record',
            title: 'Европа и Япония',
            body: 'С 2014 по 2024 год вместе с командами европейских и японских автоконцернов выстраивала системы обучения сотрудников.',
          },
          {
            type: 'record',
            title: 'Франция, Китай и Япония',
            body: 'Преподавала в бизнес-школах трёх стран. Руководила программой Doing Business in Russia для иностранных руководителей.',
          },
          {
            type: 'record',
            title: 'ОАЭ',
            body: 'С 2007 по 2012 год проводила тренинги по межкультурной деловой коммуникации для сотрудников международных корпораций в Эмиратах.',
          },
          {
            type: 'record',
            title: 'Профессиональные форумы',
            body: 'Представляла Международную школу бизнеса РЭУ им. Г. В. Плеханова на конференциях и в рабочих группах. Среди площадок, на которых я работала, — ECBE, Eduniversal и EFMD.',
          },
        ],
      },
      {
        id: 'fp-partners',
        title: 'Партнёры и заказчики школы',
        blocks: [
          {
            type: 'record',
            title: 'Академические партнёры',
            body: 'Во Франции мы сотрудничали с IÉSEG, SKEMA и ESSEC, в Италии — с SDA Bocconi и Университетом Боккони, в Японии — с Университетом Мэйдзи.',
          },
          {
            type: 'record',
            title: 'Корпоративные заказчики школы',
            body: 'Среди заказчиков программ школы были Société Générale, Decathlon, Ingka Group, Leroy Merlin, Danone и компании «большой четвёрки».',
          },
        ],
      },
      {
        id: 'fp-education',
        title: 'Образование и исследования',
        blocks: [
          {
            type: 'record',
            title: '2025',
            body: '«Креативный продюсер». МГУ имени М. В. Ломоносова и Школа продюсирования Николая Картозии.',
          },
          {
            type: 'record',
            title: '2024',
            body: 'Аспирантура экономического факультета МГУ имени М. В. Ломоносова, кафедра управления организацией.',
          },
          {
            type: 'record',
            title: '2022',
            body: '«Лидеры как преподаватели». Школа управления СКОЛКОВО.',
          },
          {
            type: 'record',
            title: '2021',
            body: 'Квалификация Associate Certified Coach (ACC), Международная федерация коучинга (ICF).',
          },
          {
            type: 'record',
            title: '2020',
            body: '«Психологическое бизнес-консультирование. Профессиональный коучинг». Московский институт психоанализа.',
          },
          {
            type: 'record',
            title: '2018–2020',
            body: 'International Business, Strategic Leadership и Leadership Growth. SDA Bocconi School of Management и SKEMA Business School.',
          },
          {
            type: 'record',
            title: '2018',
            body: 'MBA по стратегическому менеджменту. РЭУ им. Г. В. Плеханова.',
          },
          {
            type: 'record',
            title: '2009',
            body: 'Business Cultural Trainer’s Certificate, International House London.',
          },
          {
            type: 'record',
            title: '2007',
            body: 'Финансы и кредит. Финансовая академия при Правительстве РФ.',
          },
          {
            type: 'record',
            title: '2004',
            body: 'Лингвистика и межкультурная коммуникация. Московский государственный областной университет.',
          },
          {
            type: 'publication',
            heading: 'Научная публикация',
            title:
              'Модель универсальной управленческой компетентности как способ достижения стратегической эффективности бизнеса',
            url: 'https://istina.msu.ru/publications/article/692001299/',
            note: 'М. И. Маркова, Ю. В. Гордеева. «Инновации и инвестиции», 2024, № 8, с. 507–509.',
          },
        ],
      },
    ],
    contactLabel: 'Написать в бюро',
    closeLabel: 'Закрыть',
    tocLabel: 'Разделы портфолио',
  },
  en: {
    title: 'International portfolio',
    eyebrow: 'Founder and Strategic Development Director',
    name: 'Julia V. Gordeeva',
    summary: [
      'I founded RADAR EXECUTIVE, a management consultancy. I lead strategy workshops for senior teams and advise executives in English and Russian.',
      'We might find a topic for your next talk while rehearsing your annual business review. As your representative, I’ll pitch it to conference organisers and negotiate your speaking\u00a0fee.',
    ],
    figures: [
      { value: 'About 500', label: 'hours a year leading strategy workshops' },
      { value: 'About 30', label: 'courses designed since 2022' },
    ],
    toc: [
      { id: 'fp-experience', label: 'Experience' },
      { id: 'fp-projects', label: 'Projects' },
      { id: 'fp-partners', label: 'Partners' },
      { id: 'fp-education', label: 'Education' },
    ],
    chapters: [
      {
        id: 'fp-experience',
        title: 'Executive education and advisory work',
        blocks: [
          {
            type: 'record',
            title: 'Since 2022',
            body: 'I have designed around 30 courses. I spend about 500 hours a year leading strategy workshops for executives in the metals, oil, nuclear and technology sectors.',
          },
          {
            type: 'record',
            title: '2010–2022',
            body: 'At Plekhanov International Business School, I led master’s and MBA programmes. I worked with partner schools abroad to design corporate MBA and mini-MBA programmes.',
          },
          {
            type: 'record',
            title: '2004–2010',
            body: 'I taught business English to executives on the Presidential Management Training Programme at the Financial University and Plekhanov Russian University of Economics.',
          },
          {
            type: 'record',
            title: 'Guest teaching',
            body: 'I teach strategic leadership, planning, organisational effectiveness and personal branding for executives. My guest teaching appointments include business schools at Lomonosov Moscow State University, RUDN University, RANEPA, the Financial University and Plekhanov Russian University of Economics.',
          },
        ],
      },
      {
        id: 'fp-projects',
        title: 'International projects',
        blocks: [
          {
            type: 'record',
            title: 'RADAR International',
            body: 'I produce projects with fellow participants at Nikolay Kartozia’s School of Producing and represent their work internationally.',
          },
          {
            type: 'record',
            title: 'Europe and Japan',
            body: 'From 2014 to 2024, I worked with European and Japanese automotive groups to develop employee training systems.',
          },
          {
            type: 'record',
            title: 'France, China and Japan',
            body: 'I taught at business schools in all three countries. I also ran Doing Business in Russia, a programme for international executives.',
          },
          {
            type: 'record',
            title: 'United Arab Emirates',
            body: 'From 2007 to 2012, I ran cross-cultural business communication workshops for employees of multinational companies in the UAE.',
          },
          {
            type: 'record',
            title: 'International forums',
            body: 'I represented Plekhanov International Business School at conferences and in working groups, including those of ECBE, Eduniversal and EFMD.',
          },
        ],
      },
      {
        id: 'fp-partners',
        title: 'School partners and clients',
        blocks: [
          {
            type: 'record',
            title: 'Academic partners',
            body: 'Our partners included IÉSEG, SKEMA and ESSEC in France, SDA Bocconi and Bocconi University in Italy, and Meiji University in Japan.',
          },
          {
            type: 'record',
            title: 'Corporate clients of the school',
            body: 'The school’s corporate clients included Société Générale, Decathlon, Ingka Group, Leroy Merlin, Danone and the Big Four professional services firms.',
          },
        ],
      },
      {
        id: 'fp-education',
        title: 'Education and research',
        blocks: [
          {
            type: 'record',
            title: '2025',
            body: 'Creative Producer, Lomonosov Moscow State University and Nikolay Kartozia’s School of Producing.',
          },
          {
            type: 'record',
            title: '2024',
            body: 'Postgraduate research, Department of Organisation Management, Faculty of Economics, Lomonosov Moscow State University.',
          },
          {
            type: 'record',
            title: '2022',
            body: 'Leaders as Teachers, SKOLKOVO School of Management.',
          },
          {
            type: 'record',
            title: '2021',
            body: 'Associate Certified Coach (ACC), International Coaching Federation (ICF).',
          },
          {
            type: 'record',
            title: '2020',
            body: 'Psychological Business Consulting and Professional Coaching, Moscow Institute of Psychoanalysis.',
          },
          {
            type: 'record',
            title: '2018–2020',
            body: 'International Business, Strategic Leadership and Leadership Growth, SDA Bocconi School of Management and SKEMA Business School.',
          },
          {
            type: 'record',
            title: '2018',
            body: 'MBA in Strategic Management, Plekhanov Russian University of Economics.',
          },
          {
            type: 'record',
            title: '2009',
            body: 'Business Cultural Trainer’s Certificate, International House London.',
          },
          {
            type: 'record',
            title: '2007',
            body: 'Finance and Credit, Financial Academy under the Government of the Russian Federation.',
          },
          {
            type: 'record',
            title: '2004',
            body: 'Linguistics and Intercultural Communication, Moscow Region State University.',
          },
          {
            type: 'publication',
            heading: 'Research paper',
            title:
              'A model of universal managerial competence for achieving strategic effectiveness in business',
            url: 'https://istina.msu.ru/publications/article/692001299/',
            note: 'M. I. Markova and J. V. Gordeeva. Innovations and Investments, 2024, no. 8, pp. 507–509. In Russian.',
          },
        ],
      },
    ],
    contactLabel: 'Contact the bureau',
    closeLabel: 'Close',
    tocLabel: 'Portfolio sections',
  },
};
