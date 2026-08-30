import ResearchLayout from './ResearchLayout';

export default function MetricsPage() {
  return (
    <ResearchLayout>
      <article className="research-article">
        <header className="research-header">
          <h1>Метрики и антифрод</h1>
          <p className="research-meta">
            <span>Конкурс</span>
            <span>•</span>
            <span>Измерение и честность</span>
          </p>
        </header>

        <section className="research-content">
          <h2>Раздельный учёт событий</h2>
          <p>
            Система ведёт два независимых журнала: пользовательские взаимодействия
            и техническую телеметрию. Это позволяет точно отвечать на вопрос
            организатора о том, что считается «обращением к Решению».
          </p>

          <h3>Product interactions (пользовательские обращения)</h3>
          <p>События, инициированные реальным действием пользователя:</p>
          <ul>
            <li><code>rhythm_session_start</code> — вход в сессию</li>
            <li><code>rhythm_briefing_complete</code> — завершение инструкции</li>
            <li><code>rhythm_task_start</code> — начало задания</li>
            <li><code>rhythm_task_submit</code> — отправка ответа</li>
            <li><code>rhythm_result_view</code> — просмотр результата</li>
            <li><code>rhythm_next_action</code> — выбор следующего шага</li>
            <li><code>rhythm_duel_create</code> — создание вызова</li>
            <li><code>rhythm_duel_accept</code> — принятие вызова</li>
          </ul>

          <h3>Technical calls (внутренняя телеметрия)</h3>
          <p>События инфраструктуры, невидимые пользователю:</p>
          <ul>
            <li><code>llm_generation_request</code> — запрос к LLM</li>
            <li><code>llm_generation_fallback</code> — переключение на fallback</li>
            <li><code>validation_check</code> — серверная проверка ответа</li>
            <li><code>db_query</code> — обращение к базе данных</li>
            <li><code>cache_hit</code> / <code>cache_miss</code> — кеш-статистика</li>
          </ul>

          <div className="callout warning">
            <p>
              <strong>Важно:</strong> До получения разъяснения организатора о
              том, что считается «обращением к Решению», подсчёт ведётся по обоим
              типам событий отдельно. Метрика <code>technicalCallsPerDau</code>{' '}
              не смешивается с <code>userInteractionsPerDau</code>.
            </p>
          </div>

          <h2>Основные метрики MVP</h2>

          <h3>Activation</h3>
          <ul>
            <li><strong>Session start rate:</strong> доля открывших briefing</li>
            <li><strong>First task completion:</strong> доля завершивших первое задание</li>
            <li><strong>Time to first result:</strong> медианное время до первого результата</li>
          </ul>

          <h3>Retention</h3>
          <ul>
            <li>
              <strong>Second pulse within 24h:</strong> доля пользователей,
              вернувшихся за вторым пульсом в течение 24 часов после первого
            </li>
            <li><strong>D1 retention:</strong> возврат на следующий день</li>
            <li><strong>D7 retention:</strong> возврат через неделю</li>
            <li><strong>D30 retention:</strong> возврат через месяц</li>
            <li>
              <strong>Active days:</strong> количество дней с активностью за
              измерительный период
            </li>
          </ul>

          <h3>Engagement</h3>
          <ul>
            <li><strong>Pulses per DAU:</strong> среднее число пульсов на активного пользователя в день</li>
            <li><strong>Tasks per pulse:</strong> среднее число заданий в одном пульсе</li>
            <li><strong>Completion rate:</strong> доля завершённых заданий от начатых</li>
            <li><strong>Result view rate:</strong> доля просмотренных результатов</li>
          </ul>

          <h3>Social loop</h3>
          <ul>
            <li><strong>Duel creation rate:</strong> доля создавших вызов</li>
            <li><strong>Duel acceptance rate:</strong> доля принявших вызов</li>
            <li><strong>Duel completion rate:</strong> доля завершивших принятый вызов</li>
            <li><strong>Invite conversion:</strong> доля новых пользователей через invite link</li>
          </ul>

          <h3>Technical health</h3>
          <ul>
            <li><strong>LLM latency (p50/p95):</strong> время ответа генеративного слоя</li>
            <li><strong>Fallback rate:</strong> доля запросов с fallback вместо LLM</li>
            <li><strong>Validation errors:</strong> доля ответов с ошибкой схемы</li>
            <li><strong>Error rate:</strong> доля запросов с 5xx/4xx</li>
          </ul>

          <h2>Конкурсные номинации</h2>

          <h3>Высокая частотность</h3>
          <p><strong>Целевые пороги (по Положению):</strong></p>
          <ul>
            <li>1 000 DAU в измерительный период</li>
            <li>25 обращений к Решению на 1 DAU</li>
          </ul>
          <p>
            <strong>Риск:</strong> При частоте 3–5 пульсов в день и ~3 заданиях
            на пульс получается 9–15 user interactions в день. Если считать только
            пользовательские действия, 25 обращений недостижимы без искусственного
            дробления. Если считать technical calls (LLM + validation + DB), порог
            может быть достижим, но это не соответствует духу пользовательского
            продукта.
          </p>
          <p>
            <strong>Стратегия:</strong> Измерять оба типа событий раздельно и
            запросить разъяснение у организатора до начала масштабирования.
          </p>

          <h3>Массовый охват</h3>
          <p><strong>Целевые пороги:</strong></p>
          <ul>
            <li>10 000 уникальных пользователей</li>
            <li>Устойчивая динамика роста</li>
          </ul>

          <h3>Пользовательский опыт</h3>
          <p><strong>Оценка:</strong></p>
          <ul>
            <li>Качество UX/UI</li>
            <li>Персонализация и адаптация</li>
            <li>Инновационность подхода</li>
          </ul>

          <h2>Антифрод политика</h2>

          <h3>Что НЕ считается реальным пользователем</h3>
          <ul>
            <li>Боты и автоматизированные скрипты</li>
            <li>Тестовые аккаунты разработчиков</li>
            <li>Массовые регистрации с одного IP/устройства</li>
            <li>Пользователи, стимулированные оплатой за участие</li>
            <li>Сессии без завершения хотя бы одного задания</li>
          </ul>

          <h3>Фильтры и проверки</h3>
          <ul>
            <li>
              <strong>IP clustering:</strong> флаг для аккаунтов с аномально
              высокой концентрацией на одном IP
            </li>
            <li>
              <strong>User-Agent analysis:</strong> детектирование headless
              браузеров и ботов
            </li>
            <li>
              <strong>Timing patterns:</strong> нереалистично быстрые или идеально
              равномерные интервалы
            </li>
            <li>
              <strong>Referrer validation:</strong> проверка источников трафика
            </li>
            <li>
              <strong>Completion quality:</strong> подозрительно высокая или
              низкая точность
            </li>
            <li>
              <strong>Session replay review:</strong> выборочная проверка сессий
              с аномалиями
            </li>
          </ul>

          <h3>Честная отчётность</h3>
          <p>
            Все конкурсные метрики рассчитываются после применения антифрод-фильтров.
            В отчёте указывается:
          </p>
          <ul>
            <li>Общее число зарегистрированных аккаунтов</li>
            <li>Число прошедших антифрод-проверку</li>
            <li>Процент отфильтрованных</li>
            <li>Описание применённых фильтров</li>
          </ul>

          <h2>Воспроизводимость</h2>
          <p>
            Все метрики экспортируются в версионируемый формат с агрегацией по
            дням. Экспорт включает:
          </p>
          <ul>
            <li>Дату измерения</li>
            <li>Тип события</li>
            <li>Агрегированное количество (без индивидуальных идентификаторов)</li>
            <li>Флаг антифрод-статуса</li>
            <li>Версию схемы данных</li>
          </ul>

          <div className="callout info">
            <p>
              <strong>Privacy-first:</strong> Экспорт не содержит Brain ID, email,
              IP-адреса или других персональных данных. Это позволяет делиться
              метриками с организатором и менторами без нарушения приватности.
            </p>
          </div>

          <h2>Ссылки</h2>
          <ul>
            <li>
              <a href="/gtm">Go-to-Market план →</a>
            </li>
            <li>
              <a href="/architecture">← Архитектура MVP</a>
            </li>
          </ul>

          <div className="research-actions">
            <a href="/architecture" className="action-link secondary">
              ← Архитектура MVP
            </a>
            <a href="/gtm" className="action-link primary">
              Go-to-Market план →
            </a>
          </div>
        </section>
      </article>
    </ResearchLayout>
  );
}
