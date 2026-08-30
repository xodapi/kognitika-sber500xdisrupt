export const RESEARCH_CHECKED_AT = '30 августа 2026';

export type CompetitorCategory = 'Когнитивные тренировки' | 'Носимые устройства' | 'Нейрофидбек' | 'Инфраструктура';
export type EvidenceStatus = 'Опорная работа' | 'Новая граница' | 'Исследовательский прототип' | 'Узкий результат';

export interface ResearchSource {
  label: string;
  url: string;
  kind: 'Официальная страница' | 'PubMed' | 'DOI' | 'Регулятор' | 'Полный текст';
}

export interface CompetitorRecord {
  slug: string;
  name: string;
  category: CompetitorCategory;
  summary: string;
  entryPoint: string;
  feedbackLoop: string;
  adaptation: string;
  hardware: string;
  confirmed: string[];
  unknown: string[];
  implication: string;
  sources: ResearchSource[];
}

export interface PublicationRecord {
  slug: string;
  year: number;
  title: string;
  citation: string;
  status: EvidenceStatus;
  area: string;
  design: string;
  finding: string;
  limitation: string;
  productImplication: string;
  prohibitedClaim: string;
  identifiers: string[];
  sources: ResearchSource[];
}

export const competitors: CompetitorRecord[] = [
  {
    slug: 'wikium',
    name: 'Викиум',
    category: 'Когнитивные тренировки',
    summary: 'Русскоязычная платформа с каталогом тренажёров, персональной программой и дополнительными курсами.',
    entryPoint: 'Онлайн-тренажёры и персональная программа.',
    feedbackLoop: 'Результаты упражнений и регулярная программа внутри платформы.',
    adaptation: 'Персонализация заявлена продуктом; точная логика адаптации публично не раскрыта.',
    hardware: 'Специальное устройство не требуется.',
    confirmed: [
      'Платформа предлагает тренажёры для внимания, памяти и мышления.',
      'Вход в продукт строится вокруг программы занятий и каталога упражнений.',
    ],
    unknown: [
      'Публичная страница не подтверждает DAU, retention или причинный эффект занятий.',
      'Нельзя восстановить алгоритм персонализации только по маркетинговому описанию.',
    ],
    implication: 'Kognitika должна отличаться не размером каталога, а коротким циклом «пульс → результат → следующий шаг» и проверяемым возвратом.',
    sources: [{ label: 'Викиум', url: 'https://wikium.ru/', kind: 'Официальная страница' }],
  },
  {
    slug: 'brainhq',
    name: 'BrainHQ',
    category: 'Когнитивные тренировки',
    summary: 'Платформа упражнений на внимание, скорость обработки и память с отдельным исследовательским разделом.',
    entryPoint: 'Библиотека упражнений и исследовательская повестка.',
    feedbackLoop: 'Адаптивные упражнения и история занятий.',
    adaptation: 'Платформа описывает персонализацию сложности, но отдельный эффект каждого упражнения требует собственной проверки.',
    hardware: 'Специальное устройство не требуется.',
    confirmed: [
      'Есть упражнения, связанные с вниманием, скоростью обработки и памятью.',
      'Компания публикует перечень исследований, где использовались упражнения BrainHQ.',
    ],
    unknown: [
      'Перечень публикаций не доказывает одинаковую эффективность всех модулей и пользователей.',
      'Нельзя переносить результаты конкретного протокола на любые жизненные исходы.',
    ],
    implication: 'Для Kognitika важнее публиковать границы каждого вывода, чем собирать длинный общий список исследований.',
    sources: [{ label: 'BrainHQ for researchers', url: 'https://www.brainhq.com/world-class-science/information-researchers/', kind: 'Официальная страница' }],
  },
  {
    slug: 'lumosity',
    name: 'Lumosity',
    category: 'Когнитивные тренировки',
    summary: 'Известная игровая платформа с короткими заданиями и исторически важным регуляторным уроком о границах рекламных обещаний.',
    entryPoint: 'Короткие игровые задания и регулярные сеты.',
    feedbackLoop: 'Игровой результат, программа занятий и возврат к новым сетам.',
    adaptation: 'Игры меняют сложность по результатам выполнения; дальний перенос из этого не следует.',
    hardware: 'Специальное устройство не требуется.',
    confirmed: [
      'Компания описывает игры как адаптации лабораторных задач.',
      'FTC в 2016 году сообщила о соглашении по поводу вводящих в заблуждение рекламных утверждений.',
    ],
    unknown: [
      'Текущую версию нельзя оценивать только по историческим претензиям FTC.',
      'Удобство и популярность не доказывают медицинский или общий когнитивный эффект.',
    ],
    implication: 'Публичный язык Kognitika должен оставаться на уровне времени, точности, ошибок и регулярности, без IQ, лечения и профилактики.',
    sources: [
      { label: 'Lumosity research and evidence', url: 'https://www.lumosity.com/en/science/research-and-evidence/evidence-for-brain-training/', kind: 'Официальная страница' },
      { label: 'FTC settlement', url: 'https://www.ftc.gov/news-events/news/press-releases/2016/01/lumosity-pay-2-million-to-settle-ftc-deceptive-advertising-charges-its-brain-training-program', kind: 'Регулятор' },
    ],
  },
  {
    slug: 'cognifit',
    name: 'CogniFit',
    category: 'Когнитивные тренировки',
    summary: 'Платформа когнитивной оценки и тренировки с отдельным режимом для исследователей и специалистов.',
    entryPoint: 'Оценка, персонализированные упражнения и профессиональные сценарии.',
    feedbackLoop: 'Результаты оценки используются для предложения дальнейших занятий.',
    adaptation: 'Заявлена персонализация программы; потребительский результат не равен клиническому заключению.',
    hardware: 'Специальное устройство не требуется.',
    confirmed: [
      'Есть отдельный продуктовый контур для исследований.',
      'На профессиональных страницах присутствуют ограничения медицинского применения.',
    ],
    unknown: [
      'Наличие профессионального режима не валидирует любой пользовательский score.',
      'Публичное описание не раскрывает все модели и пороги персонализации.',
    ],
    implication: 'Kognitika может выигрывать прозрачностью серверной проверки и объяснением каждого показателя, не имитируя клиническую платформу.',
    sources: [{ label: 'CogniFit research platform', url: 'https://www.cognifit.com/cognitive-research-tool', kind: 'Официальная страница' }],
  },
  {
    slug: 'elevate',
    name: 'Elevate',
    category: 'Когнитивные тренировки',
    summary: 'Мобильный продукт с короткими упражнениями на фокус, память, математику, чтение и речь.',
    entryPoint: 'Ежедневная программа коротких упражнений.',
    feedbackLoop: 'Регулярные занятия, score и визуальный прогресс.',
    adaptation: 'Программа подстраивает набор занятий, но это не доказывает перенос на работу или учёбу.',
    hardware: 'Специальное устройство не требуется.',
    confirmed: [
      'Официальное описание перечисляет короткие упражнения на несколько навыков.',
      'Формат рассчитан на повторную мобильную практику.',
    ],
    unknown: [
      'Нельзя заключить дальний перенос только из дизайна ежедневной программы.',
      'Публичная страница не даёт воспроизводимых данных о retention.',
    ],
    implication: 'Микроформат уже не уникален сам по себе; отличие Kognitika должно быть в контекстном пульсе, прозрачном evidence-слое и безопасном wearable-контуре.',
    sources: [{ label: 'Elevate', url: 'https://elevateapp.com/', kind: 'Официальная страница' }],
  },
  {
    slug: 'neurotracker',
    name: 'NeuroTrackerX',
    category: 'Когнитивные тренировки',
    summary: 'Тренировка слежения за несколькими объектами, которая также использовалась в исследованиях замкнутого EEG-контура.',
    entryPoint: 'Перцептивно-когнитивная 3D-тренировка.',
    feedbackLoop: 'Сложность движения объектов меняется по результату; в исследованиях добавлялся EEG-нейрофидбек.',
    adaptation: 'Обычная адаптация задания и отдельная экспериментальная EEG-интеграция не должны смешиваться.',
    hardware: 'Базовая тренировка доступна без EEG; исследовательский контур использовал отдельное оборудование.',
    confirmed: [
      'Коммерческая платформа использует парадигму multiple-object tracking.',
      'Опубликована работа 2021 года о сочетании тренировки с EEG-нейрофидбеком.',
    ],
    unknown: [
      'Исследовательская конфигурация не обязательно является функцией стандартной подписки.',
      'Результат одной небольшой работы нельзя переносить на общий интеллект или продуктивность.',
    ],
    implication: 'Это ближайший аналог исследовательского wearable-контура. Kognitika следует начинать с shadow-mode и заранее заданного протокола, а не обещать автоматическое чтение нагрузки.',
    sources: [
      { label: 'NeuroTrackerX', url: 'https://www.neurotrackerx.com/', kind: 'Официальная страница' },
      { label: 'EEG-neurofeedback study', url: 'https://doi.org/10.1038/s41598-021-83456-x', kind: 'DOI' },
    ],
  },
  {
    slug: 'muse',
    name: 'Muse',
    category: 'Носимые устройства',
    summary: 'Потребительская EEG-повязка для медитации, сна и обратной связи о состоянии.',
    entryPoint: 'Покупка сенсорного устройства и приложение.',
    feedbackLoop: 'EEG-сигнал преобразуется в аудио- или визуальную обратную связь.',
    adaptation: 'Преимущественно нейрофидбек и отслеживание, а не автоматическая сложность когнитивного задания.',
    hardware: 'EEG-повязка Muse.',
    confirmed: [
      'Устройство измеряет EEG и используется приложением для обратной связи.',
      'Muse часто используется как consumer-grade устройство в исследованиях.',
    ],
    unknown: [
      'Исследования с Muse не доказывают эффективность каждой функции приложения.',
      'Consumer-grade EEG не равен клинической EEG-системе.',
    ],
    implication: 'Поддержка Muse может быть исследовательским дополнением, но обязательное устройство резко сужает верх воронки MVP.',
    sources: [{ label: 'Muse', url: 'https://choosemuse.com/', kind: 'Официальная страница' }],
  },
  {
    slug: 'myndlift',
    name: 'Myndlift',
    category: 'Нейрофидбек',
    summary: 'Домашний EEG-нейрофидбек с совместимыми повязками Muse и возможностью сопровождения специалистом.',
    entryPoint: 'Приложение, EEG-устройство и персонализированный протокол.',
    feedbackLoop: 'Звук, видео или игра реагируют на рассчитанные EEG-показатели.',
    adaptation: 'Протокол персонализируется, но публичное описание не подтверждает универсальную онлайн-адаптацию сложности когнитивной задачи.',
    hardware: 'Совместимая EEG-повязка.',
    confirmed: [
      'Продукт предлагает домашний нейрофидбек и панель специалиста.',
      'Опубликовано предварительное ретроспективное real-world исследование продукта.',
    ],
    unknown: [
      'Одногрупповое ретроспективное исследование не устанавливает причинный эффект.',
      'Маркетинговые масштабы сессий не заменяют контролируемую проверку.',
    ],
    implication: 'Kognitika может отличаться доступным входом без устройства и публикацией fallback-rate, качества сигнала и расхождений shadow-policy.',
    sources: [
      { label: 'Myndlift', url: 'https://www.myndlift.com/', kind: 'Официальная страница' },
      { label: 'Preliminary real-world evidence', url: 'https://formative.jmir.org/2022/7/e35636', kind: 'Полный текст' },
    ],
  },
  {
    slug: 'mendi',
    name: 'Mendi',
    category: 'Нейрофидбек',
    summary: 'Потребительская fNIRS-повязка, где изменение гемодинамического сигнала управляет простой игрой.',
    entryPoint: 'Покупка fNIRS-устройства и короткие игровые сессии.',
    feedbackLoop: 'Сигнал кровенаполнения префронтальной области отображается в игровом сценарии.',
    adaptation: 'Это обратная связь по сигналу, а не доказанная оценка когнитивной нагрузки или автоматическая настройка задания.',
    hardware: 'fNIRS-повязка Mendi.',
    confirmed: [
      'Продукт использует fNIRS и игровую визуализацию сигнала.',
      'Производитель публикует научное обоснование используемой технологии.',
    ],
    unknown: [
      'Обоснование метода не равно независимой проверке конкретного устройства.',
      'fNIRS зависит от движения, кровотока кожи и задержки гемодинамического ответа.',
    ],
    implication: 'Для быстрых пульсов Kognitika fNIRS менее удобен, чем поведенческая адаптация; его стоит рассматривать только для длинных исследовательских блоков.',
    sources: [{ label: 'Mendi science', url: 'https://www.mendi.io/pages/science', kind: 'Официальная страница' }],
  },
  {
    slug: 'narbis',
    name: 'Narbis',
    category: 'Нейрофидбек',
    summary: 'EEG-очки, линзы которых темнеют при снижении рассчитанного показателя внимания и проясняются при его росте.',
    entryPoint: 'Специальные очки и EEG-датчики для практики во время обычной деятельности.',
    feedbackLoop: 'Прозрачность линз меняется в реальном времени.',
    adaptation: 'Меняется сенсорная обратная связь, а не сложность когнитивного задания.',
    hardware: 'EEG-датчики и электрохромные линзы.',
    confirmed: [
      'Официальное описание заявляет EEG-измерение и изменение прозрачности линз.',
      'Продукт использует алгоритмическую основу, связанную с NASA technology transfer.',
    ],
    unknown: [
      'Не найдено достаточной независимой продукт-специфичной доказательной базы.',
      'Нельзя приравнивать показатель устройства к диагностике внимания.',
    ],
    implication: 'Narbis показывает силу мгновенной понятной обратной связи. Kognitika может использовать тот же принцип без заявления о чтении состояния мозга.',
    sources: [{ label: 'Narbis', url: 'https://www.narbis.com/', kind: 'Официальная страница' }],
  },
  {
    slug: 'sensai',
    name: 'Sens.ai',
    category: 'Носимые устройства',
    summary: 'Премиальная домашняя система, объединяющая EEG, HRV-биофидбек и световую стимуляцию.',
    entryPoint: 'Комплект устройства и приложение с программами.',
    feedbackLoop: 'Измерение, нейрофидбек и отдельные режимы стимуляции.',
    adaptation: 'Заявлена персонализация программы; точная онлайн-логика является закрытой.',
    hardware: 'Фирменная EEG-система и дополнительные сенсоры.',
    confirmed: [
      'Официальные страницы описывают EEG, HRV и персонализированные программы.',
      'Продукт начинается с аппаратного комплекта.',
    ],
    unknown: [
      'Закрытая архитектура не позволяет независимо проверить правила адаптации.',
      'Нельзя переносить общие исследования EEG/HRV на эффективность всего комплекса.',
    ],
    implication: 'Kognitika может занять более доступную позицию: практика работает без устройства, а сенсор добавляется добровольно и только при измеримой пользе.',
    sources: [{ label: 'Sens.ai', url: 'https://sens.ai/', kind: 'Официальная страница' }],
  },
  {
    slug: 'healium',
    name: 'Healium',
    category: 'Нейрофидбек',
    summary: 'Иммерсивные VR/AR-сценарии, которые используют пульс или EEG для визуальной биологической обратной связи.',
    entryPoint: 'VR/AR-приложение и совместимый сенсор.',
    feedbackLoop: 'Показатели пульса или EEG изменяют виртуальную сцену.',
    adaptation: 'Замкнутая обратная связь есть, но продукт ориентирован главным образом на расслабление, а не когнитивную нагрузку.',
    hardware: 'Совместимые часы, пульсометр или EEG-устройство; VR зависит от сценария.',
    confirmed: [
      'Официальная страница перечисляет совместимые источники биосигналов.',
      'Сигнал используется для изменения иммерсивной среды.',
    ],
    unknown: [
      'Изменение сцены не доказывает адаптацию когнитивной тренировки.',
      'Нельзя обобщать результаты отдельных relaxation-протоколов на все сценарии.',
    ],
    implication: 'Визуальная демонстрация контура хорошо объясняет wearable-функцию, но MVP Kognitika должен проверять рекомендацию паузы, а не создавать тяжёлый VR-вход.',
    sources: [{ label: 'Healium', url: 'https://tryhealium.com/how-it-works', kind: 'Официальная страница' }],
  },
  {
    slug: 'neurable',
    name: 'Neurable',
    category: 'Носимые устройства',
    summary: 'EEG-наушники, которые показывают паттерны фокуса и предлагают перерывы.',
    entryPoint: 'Премиальные наушники для работы и приложение.',
    feedbackLoop: 'Отслеживание периодов фокуса и рекомендации о паузах.',
    adaptation: 'Это мониторинг и рекомендация, а не когнитивный тренажёр с меняющейся сложностью.',
    hardware: 'Наушники со встроенными EEG-сенсорами.',
    confirmed: [
      'Продукт показывает пользователю рассчитанные периоды фокуса.',
      'Официальное позиционирование включает рекомендации о перерывах.',
    ],
    unknown: [
      'Потребительский показатель фокуса не является медицинским измерением.',
      'Публичная страница не доказывает влияние рекомендаций на долгосрочную продуктивность.',
    ],
    implication: 'Рекомендация паузы является реалистичным первым wearable-сценарием для Kognitika, безопаснее автоматического усложнения.',
    sources: [{ label: 'Neurable', url: 'https://www.neurable.com/products/how-to-neurable', kind: 'Официальная страница' }],
  },
  {
    slug: 'brainbit',
    name: 'BrainBit',
    category: 'Инфраструктура',
    summary: 'Линейка EEG/EMG/ECG-устройств и SDK для разработчиков нейрофидбек- и исследовательских приложений.',
    entryPoint: 'Аппаратная платформа, SDK и B2B-интеграция.',
    feedbackLoop: 'Зависит от приложения разработчика; SDK предоставляет поток сигналов.',
    adaptation: 'Платформа даёт данные и инструменты, но не доказывает эффективность конкретного пользовательского сценария.',
    hardware: 'Повязки, наушники и многоканальные системы BrainBit.',
    confirmed: [
      'Заявлены SDK для мобильных и desktop-платформ.',
      'Есть отдельные страницы для neurofeedback, education и research use cases.',
    ],
    unknown: [
      'Интеграция SDK требует отдельной проверки качества сигнала и privacy review.',
      'Наличие сенсора не определяет корректный алгоритм интерпретации.',
    ],
    implication: 'BrainBit подходит для малого исследовательского пилота Kognitika, но не должен становиться обязательным условием участия тысячи пользователей.',
    sources: [{ label: 'BrainBit developer platform', url: 'https://brainbit.com/for-developers/', kind: 'Официальная страница' }],
  },
];

export const publications: PublicationRecord[] = [
  {
    slug: 'near-far-transfer-second-order-meta-analysis',
    year: 2019,
    title: 'Near and Far Transfer in Cognitive Training: A Second-Order Meta-Analysis',
    citation: 'Sala et al., Collabra: Psychology',
    status: 'Опорная работа',
    area: 'Перенос результата',
    design: 'Метаанализ второго порядка.',
    finding: 'Результаты когнитивных тренировок необходимо разделять на улучшение самой или близкой задачи и дальний перенос на другие способности.',
    limitation: 'Объединение разных программ и исходов не позволяет приписать единый эффект конкретному микрораунду Kognitika.',
    productImplication: 'Показывать время, точность и ошибки конкретного задания; отдельно проверять возврат и пользовательскую ценность.',
    prohibitedClaim: 'Нельзя обещать общий рост интеллекта, успеваемости или рабочей продуктивности.',
    identifiers: ['DOI 10.1525/collabra.203'],
    sources: [{ label: 'DOI', url: 'https://doi.org/10.1525/collabra.203', kind: 'DOI' }],
  },
  {
    slug: 'cognitive-training-field-in-search',
    year: 2022,
    title: 'Cognitive Training: A Field in Search of a Phenomenon',
    citation: 'Gobet & Sala, American Psychologist',
    status: 'Опорная работа',
    area: 'Методология',
    design: 'Критический обзор области.',
    finding: 'Выводы зависят от качества контрольной группы, выбранного исхода и сходства теста с тренировкой.',
    limitation: 'Обзор задаёт критерии интерпретации, но не оценивает конкретную реализацию Kognitika.',
    productImplication: 'Заранее фиксировать метрики и не выдавать знакомство с задачей за общий когнитивный эффект.',
    prohibitedClaim: 'Нельзя считать улучшение score доказательством изменения человека целиком.',
    identifiers: ['PMID 35939827', 'DOI 10.1177/17456916221091830'],
    sources: [
      { label: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/35939827/', kind: 'PubMed' },
      { label: 'DOI', url: 'https://doi.org/10.1177/17456916221091830', kind: 'DOI' },
    ],
  },
  {
    slug: 'working-memory-transfer-2025',
    year: 2025,
    title: 'Near and far transfer effects of working memory training: A meta-analysis',
    citation: 'Acta Psychologica',
    status: 'Опорная работа',
    area: 'Рабочая память',
    design: 'Метаанализ исследований тренировки рабочей памяти.',
    finding: 'Более длинная тренировка усиливала gains в тренировочных задачах, но улучшения не обобщались надёжно на нетренированные когнитивные задачи.',
    limitation: 'Результат относится к совокупности изученных протоколов и не означает, что любая короткая тренировка бесполезна.',
    productImplication: 'Ценность MVP следует доказывать удобством практики и измеримыми task-level результатами, а не обещанием дальнего переноса.',
    prohibitedClaim: 'Нельзя заявлять, что тренировка рабочей памяти автоматически улучшает все когнитивные навыки.',
    identifiers: ['PMID 40914122'],
    sources: [{ label: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/40914122/', kind: 'PubMed' }],
  },
  {
    slug: 'cogmed-review-2025',
    year: 2025,
    title: 'Cogmed cognitive training for working memory: a systematic review and meta-analysis',
    citation: 'Neuroscience & Biobehavioral Reviews',
    status: 'Опорная работа',
    area: 'Рабочая память',
    design: 'Систематический обзор и метаанализ коммерческой программы Cogmed.',
    finding: 'Работа повторно рассматривает различия между улучшением тренируемых задач, близким и дальним переносом.',
    limitation: 'Выводы о Cogmed нельзя переносить на другой продукт, длительность и аудиторию без отдельного исследования.',
    productImplication: 'Отделять тренировочный score, near-transfer тест и продуктовый retention как разные outcomes.',
    prohibitedClaim: 'Нельзя использовать обзор Cogmed как доказательство эффективности Kognitika.',
    identifiers: ['PMID 40581145'],
    sources: [{ label: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/40581145/', kind: 'PubMed' }],
  },
  {
    slug: 'gamification-cognitive-training',
    year: 2020,
    title: 'The Effects of Gamification on Computerized Cognitive Training: Systematic Review and Meta-Analysis',
    citation: 'Vermeir et al., JMIR Serious Games',
    status: 'Опорная работа',
    area: 'Вовлечение',
    design: 'Систематический обзор и метаанализ.',
    finding: 'Обзор сообщает о потенциальном улучшении мотивации и вовлечения в компьютеризированной когнитивной тренировке при использовании игровых элементов.',
    limitation: 'Игровые элементы неоднородны, а большее вовлечение не означает когнитивную эффективность или долгосрочный retention.',
    productImplication: 'Проверять отдельно дуэли, серии, прогресс и понятный следующий шаг; не складывать их в одну «геймификацию».',
    prohibitedClaim: 'Нельзя обещать конкретный процент роста удержания без собственного A/B-теста.',
    identifiers: ['PMID 32773374', 'DOI 10.2196/18644'],
    sources: [
      { label: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/32773374/', kind: 'PubMed' },
      { label: 'Полный текст', url: 'https://games.jmir.org/2020/3/e18644', kind: 'Полный текст' },
    ],
  },
  {
    slug: 'digital-peer-support-2025',
    year: 2025,
    title: 'The effects of digital peer support interventions on physical and mental health: a review and meta-analysis',
    citation: 'Systematic review and meta-analysis',
    status: 'Новая граница',
    area: 'Социальная поддержка',
    design: 'Систематический обзор и метаанализ цифровых peer-support вмешательств.',
    finding: 'Цифровая peer support может помогать отдельным поведенческим и mental-health outcomes, но эффект зависит от контекста, дизайна и выбранного исхода.',
    limitation: 'Неоднородность вмешательств не позволяет приписать единый эффект асинхронному challenge или когнитивному тренажёру Kognitika.',
    productImplication: 'Тестировать opt-in replay как отдельный канал возврата и распространения; измерять invite-to-complete, D1/D7, жалобы и opt-out.',
    prohibitedClaim: 'Нельзя обещать, что дуэль или социальная поддержка гарантированно сформируют привычку.',
    identifiers: ['PMID 39945388'],
    sources: [
      { label: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/39945388/', kind: 'PubMed' },
      { label: 'Полный текст', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11886969/', kind: 'Полный текст' },
    ],
  },
  {
    slug: 'jitai-systematic-review-protocol',
    year: 2025,
    title: 'Just-In-Time Adaptive Interventions to Promote Behavioral Health: Protocol for a Systematic Review',
    citation: 'Henry et al., JMIR Research Protocols',
    status: 'Новая граница',
    area: 'Timing и адаптация',
    design: 'Протокол систематического обзора JITAI для behavioral-health сценариев.',
    finding: 'JITAI задаёт рамку для описания оптимального момента, контекста, типа поддержки и decision rules в мобильном сервисе.',
    limitation: 'Протокол не устанавливает эффективность конкретного уведомления, модели или когнитивного микрораунда.',
    productImplication: 'До масштабирования заранее фиксировать decision rules, частотный cap и вариант opt-out; тестировать timing малыми когортами.',
    prohibitedClaim: 'Нельзя заявлять, что JITAI автоматически улучшает retention или когнитивные способности.',
    identifiers: ['PMCID PMC11862764'],
    sources: [
      { label: 'Полный текст', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11862764/', kind: 'Полный текст' },
      { label: 'JMIR Research Protocols', url: 'https://www.researchprotocols.org/2025/1/e58917', kind: 'Полный текст' },
    ],
  },
  {
    slug: 'jitai-effectiveness-2025',
    year: 2025,
    title: 'Effectiveness of just-in-time adaptive interventions for improving mental health: a systematic review and meta-analysis',
    citation: 'Systematic review and meta-analysis',
    status: 'Новая граница',
    area: 'Timing и адаптация',
    design: 'Систематический обзор и метаанализ JITAI и ecological momentary interventions в mental-health сценариях.',
    finding: 'Обзор сообщает о небольших и неоднородных улучшениях в изученных сценариях и подчёркивает необходимость ясных decision rules и дальнейшего исследования.',
    limitation: 'Mental-health outcomes и изученные intervention protocols нельзя переносить на cognitive performance или конкретную механику Kognitika.',
    productImplication: 'Использовать JITAI только как исследовательскую рамку для timing; не считать уведомление доказанным рычагом возврата.',
    prohibitedClaim: 'Нельзя обещать, что адаптивное уведомление гарантированно повышает retention или настроение.',
    identifiers: ['PMID 41027677'],
    sources: [
      { label: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/41027677/', kind: 'PubMed' },
      { label: 'Полный текст', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12481328/', kind: 'Полный текст' },
    ],
  },
  {
    slug: 'emotional-ai-companion-risks',
    year: 2025,
    title: 'Emotional risks of AI companions demand attention',
    citation: 'Nature Machine Intelligence',
    status: 'Новая граница',
    area: 'AI safety',
    design: 'Perspective/commentary о рисках эмоционально ориентированных AI-companion продуктов.',
    finding: 'Интеграция AI companions в wellness и mental-health контексты развивается быстрее, чем накопление исследований и практик safety monitoring.',
    limitation: 'Комментарий не оценивает «Когнитивный ритм» и не даёт количественной оценки риска для конкретной механики.',
    productImplication: 'Не использовать companion-framing, dependency mechanics или психологическую интерпретацию; оставить bounded tone, task-level feedback и безопасную остановку.',
    prohibitedClaim: 'Нельзя называть эмоционального AI-компаньона безопасным или терапевтическим без отдельной доказательной и safety-программы.',
    identifiers: ['DOI 10.1038/s42256-025-01093-9'],
    sources: [{ label: 'Nature Machine Intelligence', url: 'https://doi.org/10.1038/s42256-025-01093-9', kind: 'DOI' }],
  },
  {
    slug: 'ai-individualized-cognitive-training',
    year: 2025,
    title: 'Exploring the potential of artificial intelligence in individualized cognitive training: A systematic review',
    citation: 'PLOS ONE',
    status: 'Новая граница',
    area: 'AI-персонализация',
    design: 'Систематический обзор применения AI для индивидуализации когнитивных программ.',
    finding: 'AI рассматривается как способ учитывать различия между пользователями и выбирать индивидуальный curriculum вместо единой программы.',
    limitation: 'Методы, данные и качество исследований неоднородны; обзор не валидирует LLM-генерацию или конкретный алгоритм Kognitika.',
    productImplication: 'Использовать ограниченную схему, серверную валидацию и deterministic fallback; тестировать решение против простой rule-based адаптации.',
    prohibitedClaim: 'Нельзя говорить, что AI уже доказал превосходство персонализации Kognitika.',
    identifiers: ['DOI 10.1371/journal.pone.0316860'],
    sources: [{ label: 'PLOS ONE', url: 'https://doi.org/10.1371/journal.pone.0316860', kind: 'DOI' }],
  },
  {
    slug: 'llm-agents-cognitive-training',
    year: 2026,
    title: 'Large Language Model–Based Agents for Physical Activity and Cognitive Training: Scoping Review',
    citation: 'JMIR AI',
    status: 'Новая граница',
    area: 'LLM и цифровое здоровье',
    design: 'Scoping review.',
    finding: 'Обзор картирует ранний потенциал LLM-агентов, однако доказательства для когнитивной тренировки остаются исследовательскими и методологически ограниченными.',
    limitation: 'Scoping review картирует поле, но не устанавливает причинную эффективность или безопасность конкретного продукта.',
    productImplication: 'Оставлять LLM внутри типизированной схемы и измерять ошибки, стоимость, latency и fallback-rate.',
    prohibitedClaim: 'Нельзя называть LLM доказанным когнитивным вмешательством.',
    identifiers: ['PMID 41818489'],
    sources: [
      { label: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/41818489/', kind: 'PubMed' },
      { label: 'JMIR AI', url: 'https://ai.jmir.org/2026/1/e80123', kind: 'Полный текст' },
    ],
  },
  {
    slug: 'remote-brain-health-assessment',
    year: 2025,
    title: 'Smartwatch- and smartphone-based remote assessment of brain health and detection of mild cognitive impairment',
    citation: 'Nature Medicine',
    status: 'Новая граница',
    area: 'Удалённое измерение',
    design: 'Дистанционное наблюдательное исследование более 23 000 взрослых в США в течение 18 месяцев.',
    finding: 'Наблюдательное исследование оценивало осуществимость масштабного сбора когнитивных и поведенческих измерений через iPhone и Apple Watch.',
    limitation: 'Осуществимость измерения не доказывает лечение, улучшение или корректность автоматической адаптации нагрузки.',
    productImplication: 'Wearable может быть добровольным источником контекста и качества измерения, а не медицинским oracle.',
    prohibitedClaim: 'Нельзя называть данные часов диагностикой или доказательством эффективности тренировки.',
    identifiers: ['DOI 10.1038/s41591-024-03475-9'],
    sources: [
      { label: 'DOI', url: 'https://doi.org/10.1038/s41591-024-03475-9', kind: 'DOI' },
      { label: 'Полный текст', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11922773/', kind: 'Полный текст' },
    ],
  },
  {
    slug: 'wearable-eeg-benchmark',
    year: 2025,
    title: 'Beyond the lab: real-world benchmarking of wearable EEGs for passive brain-computer interfaces',
    citation: 'Brain Informatics',
    status: 'Новая граница',
    area: 'Wearable EEG',
    design: 'Сравнительный benchmark исследовательских и потребительских EEG-систем.',
    finding: 'Исследовательские системы остаются надёжнее для высокоточного мониторинга; consumer-grade устройства могут быть пригодны для exploratory use cases.',
    limitation: 'Надёжность зависит от задачи, электродов, артефактов, среды и процедуры калибровки.',
    productImplication: 'Использовать quality gate, персональный baseline, shadow-mode и когнитивный fallback.',
    prohibitedClaim: 'Нельзя интерпретировать один consumer EEG score как достоверное состояние внимания или усталости.',
    identifiers: ['PMID 41456250', 'DOI 10.1186/s40708-025-00290-x'],
    sources: [
      { label: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/41456250/', kind: 'PubMed' },
      { label: 'DOI', url: 'https://doi.org/10.1186/s40708-025-00290-x', kind: 'DOI' },
    ],
  },
  {
    slug: 'online-eeg-workload-adaptation',
    year: 2017,
    title: 'Online EEG-Based Workload Adaptation of an Arithmetic Learning Environment',
    citation: 'Walter et al., Frontiers in Human Neuroscience',
    status: 'Исследовательский прототип',
    area: 'Замкнутая адаптация',
    design: 'Лабораторный proof-of-concept с онлайн-оценкой EEG-нагрузки.',
    finding: 'Система оценивала mental workload и меняла сложность арифметического учебного материала в замкнутом контуре.',
    limitation: 'Небольшая лабораторная работа, конкретное задание и необходимость калибровки ограничивают переносимость.',
    productImplication: 'Техническая возможность подтверждена, но перед пользовательским rollout нужен shadow-эксперимент с заранее заданными ошибками и rollback.',
    prohibitedClaim: 'Нельзя обещать, что EEG автоматически и универсально определяет правильную сложность.',
    identifiers: ['PMID 28611615', 'DOI 10.3389/fnhum.2017.00286'],
    sources: [
      { label: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/28611615/', kind: 'PubMed' },
      { label: 'DOI', url: 'https://doi.org/10.3389/fnhum.2017.00286', kind: 'DOI' },
    ],
  },
  {
    slug: 'neurotracker-eeg-learning',
    year: 2021,
    title: 'Enhancing learning in a perceptual-cognitive training paradigm using EEG-neurofeedback',
    citation: 'Parsons & Faubert, Scientific Reports',
    status: 'Исследовательский прототип',
    area: 'Замкнутая адаптация',
    design: 'Эксперимент с 40 здоровыми взрослыми и EEG-нейрофидбеком во время NeuroTracker.',
    finding: 'Авторы сообщили об улучшении learning rate в исследуемой перцептивно-когнитивной парадигме при добавлении EEG-neurofeedback.',
    limitation: 'Малая выборка, конкретная задача и отсутствие основания для общего когнитивного или жизненного переноса.',
    productImplication: 'Это аргумент для ограниченного исследовательского пилота, а не для обязательного hardware-first MVP.',
    prohibitedClaim: 'Нельзя переносить результат на продуктивность, интеллект или эффективность Kognitika.',
    identifiers: ['PMID 33602994', 'DOI 10.1038/s41598-021-83456-x'],
    sources: [
      { label: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/33602994/', kind: 'PubMed' },
      { label: 'DOI', url: 'https://doi.org/10.1038/s41598-021-83456-x', kind: 'DOI' },
    ],
  },
  {
    slug: 'attention-neurofeedback-meta-analysis',
    year: 2024,
    title: 'Efficacy of neurofeedback training for improving attentional performance in healthy adults: A systematic review and meta-analysis',
    citation: 'Kimura et al., Imaging Neuroscience',
    status: 'Новая граница',
    area: 'Нейрофидбек',
    design: 'Систематический обзор и метаанализ исследований здоровых взрослых.',
    finding: 'Работа оценивает влияние neurofeedback training на разные компоненты внимания.',
    limitation: 'Протоколы, контрольные условия и показатели различаются; вывод нельзя переносить на любой headset или приложение.',
    productImplication: 'Если тестировать EEG, заранее фиксировать target, sham/control и независимый task-level outcome.',
    prohibitedClaim: 'Нельзя говорить, что любой нейрофидбек доказанно улучшает внимание.',
    identifiers: ['PMID 40800414', 'DOI 10.1162/imag_a_00053'],
    sources: [
      { label: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/40800414/', kind: 'PubMed' },
      { label: 'DOI', url: 'https://doi.org/10.1162/imag_a_00053', kind: 'DOI' },
    ],
  },
  {
    slug: 'consumer-neurofeedback-mindfulness',
    year: 2025,
    title: 'Consumer-Grade Neurofeedback With Mindfulness Meditation: Meta-Analysis',
    citation: 'Treves et al., Journal of Medical Internet Research',
    status: 'Опорная работа',
    area: 'Consumer neurofeedback',
    design: 'Метаанализ consumer-grade neurofeedback и mindfulness-приложений.',
    finding: 'Утверждения, что потребительские устройства позволяют надёжно модулировать мозг и углублять медитацию, текущими данными не поддержаны.',
    limitation: 'Многие исследования малы и используют приложения без полноценного sham-контроля; результат относится к изученным mindfulness-сценариям.',
    productImplication: 'Оценивать дополнительную пользу реального сигнала против одинакового интерфейса без сигнала.',
    prohibitedClaim: 'Нельзя продавать consumer EEG как доказанное управление мозгом.',
    identifiers: ['PMID 40246295'],
    sources: [
      { label: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/40246295/', kind: 'PubMed' },
      { label: 'JMIR', url: 'https://www.jmir.org/2025/1/e68204', kind: 'Полный текст' },
    ],
  },
  {
    slug: 'active-long-term-dementia-incidence',
    year: 2026,
    title: 'Impact of cognitive training on claims-based diagnosed dementia after 20 years of follow-up in the ACTIVE study',
    citation: "Alzheimer's & Dementia: Translational Research & Clinical Interventions",
    status: 'Узкий результат',
    area: 'Долгосрочный outcome',
    design: 'Связанный с claims-data долгосрочный анализ конкретных режимов исследования ACTIVE у взрослых 65+.',
    finding: 'Для конкретного speed-of-processing режима с booster-сессиями была выявлена связь с более низкой claims-based incidence деменции.',
    limitation: 'Результат специфичен для протокола, популяции, booster-дизайна и claims-based исхода; это не доказательство для обычных brain games.',
    productImplication: 'Хранить как важный научный frontier, но не использовать в обещании или acquisition-креативах Kognitika.',
    prohibitedClaim: 'Нельзя заявлять профилактику деменции или переносить результат ACTIVE на «Когнитивный ритм».',
    identifiers: ['DOI 10.1002/trc2.70197'],
    sources: [{ label: 'DOI', url: 'https://doi.org/10.1002/trc2.70197', kind: 'DOI' }],
  },
];

export function findCompetitor(slug: string) {
  return competitors.find((competitor) => competitor.slug === slug);
}

export function findPublication(slug: string) {
  return publications.find((publication) => publication.slug === slug);
}
