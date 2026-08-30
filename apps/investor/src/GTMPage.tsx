import ResearchLayout from './ResearchLayout';

export default function GTMPage() {
  return (
    <ResearchLayout>
      <article className="research-article">
        <header className="research-header">
          <h1>Go-to-Market: 90 дней</h1>
          <p className="research-meta">
            <span>Конкурс</span>
            <span>•</span>
            <span>План привлечения и удержания</span>
          </p>
        </header>

        <section className="research-content">
          <h2>Привязка к этапам конкурса</h2>
          <p>
            План ниже синхронизирован с официальными этапами Sber500xDisrupt.
            Перед подачей необходимо сверить даты с актуальным Положением.
          </p>

          <h3>Этап 1: до 15 октября</h3>
          <p><strong>Цель:</strong> Подтвердить problem-solution fit и собрать первую когорту.</p>

          <h4>Недели 1-2: Problem discovery (10 интервью)</h4>
          <ul>
            <li>
              <strong>Рекрутинг:</strong> личные контакты, профессиональные
              сообщества, Telegram-каналы о продуктивности
            </li>
            <li>
              <strong>Профиль:</strong> 18-35 лет, совмещают учёбу/работу, часто
              переключаются между задачами
            </li>
            <li>
              <strong>Вопросы:</strong> Как проводите паузы? Пробовали ли
              когнитивные тренажёры? Что мешало продолжать?
            </li>
            <li>
              <strong>Критерий успеха:</strong> 7+ из 10 подтверждают проблему
              монотонности и высокого порога входа
            </li>
          </ul>

          <h4>Недели 3-4: Prototype validation (10 интервью)</h4>
          <ul>
            <li>
              <strong>Формат:</strong> интерактивный прототип + Loom-запись или
              личная демонстрация
            </li>
            <li>
              <strong>Задачи:</strong> Пройти один пульс, посмотреть результат,
              выбрать следующий шаг
            </li>
            <li>
              <strong>Вопросы:</strong> Понятна ли цель? Захотели бы повторить?
              Что смутило?
            </li>
            <li>
              <strong>Критерий успеха:</strong> 6+ из 10 завершают пульс и
              выбирают «Ещё раз» или «Дуэль»
            </li>
          </ul>

          <h4>Недели 5-8: Early access + retention test (10 интервью)</h4>
          <ul>
            <li>
              <strong>Канал:</strong> прямое приглашение по результатам первых 20
              интервью + их друзья
            </li>
            <li>
              <strong>Цель:</strong> 70 реальных пользователей с хотя бы одним
              завершённым пульсом
            </li>
            <li>
              <strong>Инструменты:</strong> персональный invite link,
              onboarding-email, Telegram-чат поддержки
            </li>
            <li>
              <strong>Retention interview:</strong> через 7 дней после первого
              пульса спросить, что вернуло или остановило
            </li>
            <li>
              <strong>Критерий успеха:</strong> 25%+ завершили второй пульс в
              течение 24 часов, D7 retention &gt; 15%
            </li>
          </ul>

          <h3>Между этапами: Optimization (октябрь-ноябрь)</h3>

          <h4>Неделя 9: UX-итерация</h4>
          <ul>
            <li>Устранить top-3 отказа из интервью</li>
            <li>A/B-тест onboarding: краткий vs детальный briefing</li>
            <li>Добавить opt-in напоминания (max 2/день)</li>
          </ul>

          <h4>Неделя 10: Проверка LLM vs fallback</h4>
          <ul>
            <li>
              Сравнить completion rate, second pulse rate, latency и стоимость
            </li>
            <li>
              Если разница &lt;5% и стоимость LLM превышает лимит, оставить
              fallback
            </li>
          </ul>

          <h4>Неделя 11: Выбор каналов</h4>
          <ul>
            <li>
              <strong>Тестовые каналы:</strong> Telegram Mini App, Instagram
              Stories (если есть бюджет), Product Hunt (для early adopters)
            </li>
            <li>
              <strong>Метрика:</strong> CPA &lt; 100₽ и D7 retention &gt; 12%
            </li>
            <li>
              <strong>Решение:</strong> масштабировать только подтверждённые
              каналы
            </li>
          </ul>

          <h3>Этап 2: Четыре недели до 30 ноября (измерение)</h3>

          <h4>Неделя 1 (нач. ноября): Ramp-up</h4>
          <ul>
            <li>Открыть публичный доступ через подтверждённые каналы</li>
            <li>Цель: 100 DAU к концу недели</li>
            <li>Мониторинг: completion rate, error rate, LLM latency</li>
          </ul>

          <h4>Неделя 2: Scale</h4>
          <ul>
            <li>Цель: 300 DAU</li>
            <li>Включить дуэли для opt-in пользователей</li>
            <li>Первый публичный referral experiment</li>
          </ul>

          <h4>Неделя 3: Target</h4>
          <ul>
            <li>
              Цель: 1 000 DAU (если целевая номинация «Высокая частотность»)
            </li>
            <li>Ежедневная проверка антифрод-фильтров</li>
            <li>
              Собрать первичные данные по обращениям к Решению (product + technical
              events)
            </li>
          </ul>

          <h4>Неделя 4: Freeze & report</h4>
          <ul>
            <li>Остановить изменения в продукте</li>
            <li>Экспортировать финальные метрики</li>
            <li>Подготовить воспроизводимый отчёт для организатора</li>
            <li>
              Выбрать номинацию по фактическим данным: «Высокая частотность» /
              «Массовый охват» / «Пользовательский опыт»
            </li>
          </ul>

          <h2>Каналы привлечения</h2>

          <h3>Приоритет 1: Organic + referral</h3>
          <ul>
            <li>
              <strong>Персональные приглашения:</strong> по результатам интервью
            </li>
            <li>
              <strong>Invite link:</strong> после завершения пульса предложить
              пригласить друга
            </li>
            <li>
              <strong>Telegram-каналы:</strong> о продуктивности, когнитивных
              практиках, learning
            </li>
            <li>
              <strong>Product Hunt:</strong> если MVP готов к публичному запуску
            </li>
          </ul>

          <h3>Приоритет 2: Paid (если budget available)</h3>
          <ul>
            <li>
              <strong>Instagram Stories:</strong> таргетинг 18-35, интересы:
              productivity, learning, wellness
            </li>
            <li>
              <strong>VK Реклама:</strong> таргетинг студентов и молодых
              специалистов
            </li>
            <li>
              <strong>Telegram Ads:</strong> если бюджет позволяет и ЦА активна в
              Telegram
            </li>
          </ul>

          <h3>Приоритет 3: Community</h3>
          <ul>
            <li>
              <strong>Reddit:</strong> r/productivity, r/cognitivepsychology (с
              осторожностью, чтобы не выглядеть спамом)
            </li>
            <li>
              <strong>Habr:</strong> пост о том, как построен MVP и что показали
              интервью
            </li>
            <li>
              <strong>vc.ru:</strong> кейс о проверке гипотезы через конкурс
            </li>
          </ul>

          <h2>Удержание</h2>

          <h3>Onboarding</h3>
          <ul>
            <li>
              <strong>Цель:</strong> довести до первого завершённого пульса за
              &lt;2 минуты
            </li>
            <li>
              <strong>A/B-тест:</strong> краткий briefing (3 экрана) vs полный (5
              экранов)
            </li>
            <li>
              <strong>Метрика:</strong> completion rate первого пульса
            </li>
          </ul>

          <h3>Retention triggers</h3>
          <ul>
            <li>
              <strong>Task-level feedback:</strong> понятный результат сразу
              после задания
            </li>
            <li>
              <strong>Next step CTA:</strong> «Ещё раз» / «Другое задание» /
              «Вызвать друга»
            </li>
            <li>
              <strong>Opt-in notifications:</strong> напоминание через 8 часов,
              если не вернулся
            </li>
            <li>
              <strong>Weekly summary:</strong> email с прогрессом за неделю (opt-in)
            </li>
          </ul>

          <h3>Social loop</h3>
          <ul>
            <li>
              <strong>Async duel:</strong> создать deep link на тот же challenge
            </li>
            <li>
              <strong>Result comparison:</strong> нейтральное сравнение без
              публичного рейтинга
            </li>
            <li>
              <strong>Invite incentive:</strong> бонус XP за приглашённого друга,
              который завершил хотя бы один пульс
            </li>
          </ul>

          <h2>Антипаттерны (чего НЕ делать)</h2>
          <ul>
            <li>
              <strong>Не покупать ботов</strong> для накрутки DAU
            </li>
            <li>
              <strong>Не дробить сессии</strong> искусственно для достижения 25
              обращений
            </li>
            <li>
              <strong>Не использовать тёмные паттерны:</strong> скрытые подписки,
              сложный opt-out, guilt-tripping
            </li>
            <li>
              <strong>Не масштабировать</strong> до подтверждения retention в
              первой когорте
            </li>
            <li>
              <strong>Не обещать</strong> улучшение IQ, лечение или
              профилактику заболеваний
            </li>
          </ul>

          <h2>Метрики успеха плана</h2>
          <table>
            <thead>
              <tr>
                <th>Этап</th>
                <th>Метрика</th>
                <th>Цель</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Problem discovery</td>
                <td>Подтверждение проблемы</td>
                <td>7+ из 10</td>
              </tr>
              <tr>
                <td>Prototype validation</td>
                <td>Completion + intent to return</td>
                <td>6+ из 10</td>
              </tr>
              <tr>
                <td>Early access</td>
                <td>Реальные пользователи</td>
                <td>70+</td>
              </tr>
              <tr>
                <td>Early access</td>
                <td>Second pulse within 24h</td>
                <td>25%+</td>
              </tr>
              <tr>
                <td>Early access</td>
                <td>D7 retention</td>
                <td>15%+</td>
              </tr>
              <tr>
                <td>Measurement (4 weeks)</td>
                <td>DAU</td>
                <td>1 000 (если «Высокая частотность»)</td>
              </tr>
              <tr>
                <td>Measurement</td>
                <td>User interactions per DAU</td>
                <td>9-15</td>
              </tr>
              <tr>
                <td>Measurement</td>
                <td>D7 retention</td>
                <td>12%+</td>
              </tr>
            </tbody>
          </table>

          <h2>Бюджет (ориентировочный)</h2>
          <ul>
            <li>
              <strong>LLM API:</strong> $50-200/месяц (зависит от объёма и модели)
            </li>
            <li>
              <strong>Hosting:</strong> $20-50/месяц (VPS + DB)
            </li>
            <li>
              <strong>Paid ads (optional):</strong> 10 000-30 000₽ на тесты
            </li>
            <li>
              <strong>Tools:</strong> Telegram бот, email service (free tiers)
            </li>
          </ul>
          <p>
            <strong>Total:</strong> $100-300/месяц + опциональный маркетинговый
            бюджет
          </p>

          <div className="research-actions">
            <a href="/metrics" className="action-link secondary">
              ← Метрики и антифрод
            </a>
            <a href="/application" className="action-link primary">
              Заявка →
            </a>
          </div>
        </section>
      </article>
    </ResearchLayout>
  );
}
