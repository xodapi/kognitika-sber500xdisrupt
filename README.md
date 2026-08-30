# Когнитика, Sber500xDisrupt 2026

Открытый конкурсный контур MVP **«Когнитивный ритм»** для гипотезы
«Привычка как игра».

[Презентация проекта](https://p.kognitika.ru) ·
[Исследовательский радар](https://p.kognitika.ru/research) ·
[Карта конкурентов](https://p.kognitika.ru/competitors) ·
[Научные публикации](https://p.kognitika.ru/publications) ·
[Пакет заявки](docs/sber500xdisrupt/application.md) ·
[Архитектура MVP](docs/sber500xdisrupt/architecture.md) ·
[План роста](docs/sber500xdisrupt/gtm-90-days.md)

## Что проверяет MVP

«Когнитивный ритм» предлагает короткий мобильный микрораунд из трёх заданий
на внимание, рабочую память или переключение. Пользователь выбирает тип
нагрузки, получает результат задачи и следующий шаг без медицинских или
интеллектуальных оценок.

- mobile-first веб-маршрут `/rhythm`; нативная упаковка того же сценария —
  отдельный следующий шаг;
- Brain ID-first анонимная идентификация;
- серверная проверка ответов и идемпотентное сохранение сессии;
- schema-validated LLM-генерация с детерминированным fallback;
- минимизированный технический ledger реальных component calls и
  агрегированные метрики задач и пользовательского пути.

Сервис описывает только выполнение конкретной задачи в конкретных условиях.
Это wellness-тренировка, а не медицинская диагностика. Результат зависит от
сна, стресса, устройства и знакомства с задачей.

## Статус

MVP реализован и проходит локальные contract/UI-проверки. Цели номинаций,
30 интервью и 70 реальных пользователей не являются достигнутыми метриками.
Рабочая матрица критериев находится в
[`docs/sber500xdisrupt/competition-rules.md`](docs/sber500xdisrupt/competition-rules.md),
а правила измерений и антифрода описаны в
[`metrics-and-antifraud.md`](docs/sber500xdisrupt/metrics-and-antifraud.md).

Публичная витрина показывает концепцию и план проверки. Живой backend нового
конкурсного контура не подключён к `kognitika.ru` и не использует production
базу старого продукта.

Исследовательский раздел витрины устроен как публичная evidence-wiki. У каждого
конкурента и научной работы есть отдельный маршрут с первичными ссылками,
границами вывода и безопасной продуктовой импликацией. Канонический набор
карточек хранится в
[`apps/investor/src/research-data.ts`](apps/investor/src/research-data.ts), а
методология публикации описана на маршруте `/methodology`.

## Локальный запуск

Требуются Node.js 22+, pnpm 10 и отдельная PostgreSQL-база для этого проекта.
Не используйте базу данных действующего `kognitika.ru`.

```bash
git clone https://github.com/xodapi/kognitika-sber500xdisrupt.git
cd kognitika-sber500xdisrupt
pnpm install --frozen-lockfile
cp .env.example .env
# Укажите отдельные DATABASE_URL и JWT_SECRET в .env
pnpm exec prisma migrate deploy
pnpm dev
```

Откройте `http://localhost:3006/rhythm`. При выключенном или недоступном LLM
используется безопасный детерминированный fallback, он не выдаётся за
генеративный результат.

```dotenv
LLM_ENABLED=true
LLM_BASE_URL=https://<openai-compatible-endpoint>
LLM_MODEL=<model>
LLM_API_KEY=<secret-outside-repository>
```

## Проверки

```bash
pnpm lint
pnpm test
pnpm typecheck:investor
pnpm build:investor
```

Для конкурсного сценария также полезны:

```bash
pnpm test src/tests/rhythm-service.test.ts src/tests/rhythm-route.test.ts src/tests/rhythm-ui.test.tsx
pnpm test src/tests/knowledge-base-contract.test.ts
```

## Границы публикации

- В репозитории нет production `.env`, ключей, токенов, raw Brain ID и
  реальных пользовательских записей.
- Унаследованные workflow’ы полного приложения и production-DB намеренно
  отключены. Они относятся к старому продукту и не являются инфраструктурой
  конкурсного контура.
- Витрина `p.kognitika.ru` публикуется отдельным атомарным workflow
  [`.github/workflows/deploy-investor.yml`](.github/workflows/deploy-investor.yml).
- Поля с персональными данными в заявке остаются плейсхолдерами до заполнения
  владельцем и не должны публиковаться.

## Лицензия

Proprietary, см. [LICENSE](LICENSE). Исходный код опубликован для оценки
конкурсного MVP и технического обзора, а не для передачи прав на продукт.
