import ResearchLayout from './ResearchLayout';

export default function ArchitecturePage() {
  return (
    <ResearchLayout>
      <article className="research-article">
        <header className="research-header">
          <h1>Архитектура MVP «Когнитивный ритм»</h1>
          <p className="research-meta">
            <span>Конкурс</span>
            <span>•</span>
            <span>Техническая документация</span>
          </p>
        </header>

        <section className="research-content">
          <h2>Общая схема</h2>
          <p>
            MVP «Когнитивного ритма» — mobile-first PWA с серверной валидацией,
            типизированным AI-слоем и детерминированным fallback. Архитектура
            изолирует конкурсный контур от существующего production Kognitika.
          </p>

          <h2>Компоненты</h2>

          <h3>Frontend</h3>
          <ul>
            <li>
              <strong>Технологии:</strong> React + Vite + TypeScript
            </li>
            <li>
              <strong>Маршрут:</strong> <code>/rhythm</code> — анонимный вход,
              briefing, play, result, next step
            </li>
            <li>
              <strong>Идентичность:</strong> Brain ID (псевдонимная),
              без обязательной email/phone
            </li>
            <li>
              <strong>Offline-first:</strong> Service Worker кеширует статику;
              сеансы требуют online для LLM и серверной валидации
            </li>
          </ul>

          <h3>Backend</h3>
          <ul>
            <li>
              <strong>Runtime:</strong> Node.js + Express + Socket.io
            </li>
            <li>
              <strong>Database:</strong> PostgreSQL + Prisma (отдельная схема
              для конкурса)
            </li>
            <li>
              <strong>API endpoints:</strong>
              <ul>
                <li>
                  <code>POST /api/rhythm/start</code> — создать новый пульс
                </li>
                <li>
                  <code>POST /api/rhythm/submit</code> — проверить ответ
                  пользователя
                </li>
                <li>
                  <code>GET /api/rhythm/metrics</code> — анонимизированная
                  аналитика
                </li>
              </ul>
            </li>
          </ul>

          <h3>AI-слой</h3>
          <ul>
            <li>
              <strong>Роль:</strong> генерация вариантов содержания в пределах
              типизированной схемы
            </li>
            <li>
              <strong>Вход:</strong> тип задания, целевой уровень, контекст
              предыдущей попытки (без Brain ID и персональных данных)
            </li>
            <li>
              <strong>Выход:</strong> JSON-схема с полями задания или короткий
              feedback
            </li>
            <li>
              <strong>Валидация:</strong> Zod-схема на сервере проверяет формат
              и допустимость значений
            </li>
            <li>
              <strong>Fallback:</strong> при недоступности LLM используется
              детерминированный генератор с честной маркировкой источника
            </li>
            <li>
              <strong>Граница:</strong> LLM не получает email, телефон, сырые
              логи, переписки, wearable-данные или психологический профиль
            </li>
          </ul>

          <h2>Типы заданий</h2>
          <ol>
            <li>
              <strong>Attention task:</strong> найти целевой элемент среди
              дистракторов за ограниченное время
            </li>
            <li>
              <strong>Working memory:</strong> запомнить последовательность и
              воспроизвести
            </li>
            <li>
              <strong>Task switching:</strong> переключаться между двумя
              правилами
            </li>
          </ol>
          <p>
            Каждое задание имеет параметры сложности (размер сетки, количество
            элементов, время), которые адаптируются по результатам предыдущей
            попытки.
          </p>

          <h2>Серверная валидация</h2>
          <p>
            Все ответы пользователя проверяются на сервере. Клиент отправляет
            только действия и timestamp; сервер восстанавливает правильный ответ
            по seed и параметрам задания, рассчитывает точность, время реакции и
            ошибки.
          </p>
          <p>
            Это предотвращает манипуляции с результатами через devtools и
            защищает конкурсные метрики.
          </p>

          <h2>Метрики и логирование</h2>

          <h3>Product interactions (пользовательские обращения)</h3>
          <ul>
            <li>Вход в сессию</li>
            <li>Завершение briefing</li>
            <li>Старт задания</li>
            <li>Завершение задания</li>
            <li>Просмотр результата</li>
            <li>Выбор следующего действия</li>
          </ul>

          <h3>Technical calls (внутренняя телеметрия)</h3>
          <ul>
            <li>LLM API requests</li>
            <li>Fallback invocations</li>
            <li>Database queries</li>
            <li>Cache hits/misses</li>
          </ul>

          <div className="callout warning">
            <p>
              <strong>Важно:</strong> Product interactions и technical calls
              раздельны. Конкурсные «обращения к Решению» определяются
              официальным Положением; до получения разъяснения организатора
              подсчёт ведётся по обоим типам событий отдельно.
            </p>
          </div>

          <h2>Deployment</h2>
          <ul>
            <li>
              <strong>Статический контент:</strong> GitHub Actions →
              p.kognitika.ru (атомарный релиз)
            </li>
            <li>
              <strong>Backend:</strong> отдельный Docker-контейнер с
              изолированной базой данных
            </li>
            <li>
              <strong>CI/CD:</strong> typecheck → build → tests → deploy
            </li>
            <li>
              <strong>Monitoring:</strong> health checks, latency, error rate,
              LLM availability
            </li>
          </ul>

          <h2>Privacy и безопасность</h2>
          <ul>
            <li>
              <strong>Идентификация:</strong> псевдонимный Brain ID, опциональный
              nickname
            </li>
            <li>
              <strong>Персональные данные:</strong> email/phone только для
              opt-in уведомлений
            </li>
            <li>
              <strong>Аналитика:</strong> агрегированная, без раскрытия
              индивидуальных сырых результатов
            </li>
            <li>
              <strong>LLM-граница:</strong> запрос не содержит Brain ID и
              контактов
            </li>
            <li>
              <strong>Логи:</strong> ротация, retention policy, доступ только у
              владельца проекта
            </li>
          </ul>

          <h2>Границы конкурсного MVP</h2>

          <h3>Включено</h3>
          <ul>
            <li>3 типа коротких когнитивных заданий</li>
            <li>Анонимный вход через Brain ID</li>
            <li>Адаптация сложности по результатам</li>
            <li>Bounded AI generation с fallback</li>
            <li>Серверная валидация ответов</li>
            <li>Task-level feedback</li>
            <li>Opt-in асинхронный дуэль (deep link)</li>
            <li>Раздельная метрика product/technical events</li>
          </ul>

          <h3>Отложено</h3>
          <ul>
            <li>Wearable-интеграция</li>
            <li>Эмоциональный компаньон</li>
            <li>NLP-анализ свободного текста</li>
            <li>Психологический профиль</li>
            <li>Публичные рейтинги и кланы</li>
            <li>Платёжная подписка</li>
            <li>Принудительные уведомления</li>
          </ul>

          <h2>Технический стек</h2>
          <table>
            <thead>
              <tr>
                <th>Слой</th>
                <th>Технология</th>
                <th>Роль</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Frontend</td>
                <td>React 19 + Vite + TypeScript</td>
                <td>UI, client routing, offline cache</td>
              </tr>
              <tr>
                <td>Backend</td>
                <td>Node.js + Express</td>
                <td>API, validation, session management</td>
              </tr>
              <tr>
                <td>Database</td>
                <td>PostgreSQL + Prisma</td>
                <td>User sessions, results, analytics</td>
              </tr>
              <tr>
                <td>AI</td>
                <td>OpenAI-compatible API + Zod</td>
                <td>Bounded generation, schema validation</td>
              </tr>
              <tr>
                <td>Deployment</td>
                <td>GitHub Actions + Docker + Nginx</td>
                <td>Atomic releases, monitoring</td>
              </tr>
              <tr>
                <td>Testing</td>
                <td>Vitest + Playwright</td>
                <td>Unit, integration, E2E smoke</td>
              </tr>
            </tbody>
          </table>

          <h2>Ссылки</h2>
          <ul>
            <li>
              <a
                href="https://github.com/xodapi/kognitika-sber500xdisrupt"
                target="_blank"
                rel="noopener noreferrer"
              >
                Исходный код
              </a>
            </li>
            <li>
              <a href="/metrics">Метрики и антифрод →</a>
            </li>
            <li>
              <a href="/gtm">Go-to-Market план →</a>
            </li>
          </ul>

          <div className="research-actions">
            <a href="/hypothesis" className="action-link secondary">
              ← Гипотеза
            </a>
            <a href="/metrics" className="action-link primary">
              Метрики и антифрод →
            </a>
          </div>
        </section>
      </article>
    </ResearchLayout>
  );
}
