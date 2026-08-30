# Kognitika, Sber500xDisrupt 2026

Public competition repository for the **Cognitive Rhythm** MVP, which tests
the published “Habit as a game” hypothesis.

[Project presentation](https://p.kognitika.ru) ·
[Application package](docs/sber500xdisrupt/application.md) ·
[MVP architecture](docs/sber500xdisrupt/architecture.md) ·
[Growth plan](docs/sber500xdisrupt/gtm-90-days.md) ·
[Competition rules matrix](docs/sber500xdisrupt/competition-rules.md)

## MVP

Cognitive Rhythm is a mobile-first micro-round of three attention, working
memory, or task-switching challenges. The canonical MVP surface is the
mobile-first web `/rhythm` route; native packaging is an optional later
delivery step. It includes Brain ID-first anonymous identity, server-side
scoring, schema-validated LLM generation with a deterministic fallback, and a
technical component-call ledger kept separate from product interactions.

It reports task performance in particular conditions, not a diagnosis,
intelligence measure, or promised cognitive improvement.

## Status

The MVP is implemented and locally verified. Nomination targets, 30 interviews,
and 70 real users are plans or internal gates, not achieved metrics. The public
presentation is not connected to a new live backend and does not use the
production database of the existing Kognitika product. See the rules matrix
for the separate nomination thresholds and unresolved definition of eligible
solution interactions.

## Local setup

Use Node.js 22+, pnpm 10, and a **separate** PostgreSQL database.

```bash
git clone https://github.com/xodapi/kognitika-sber500xdisrupt.git
cd kognitika-sber500xdisrupt
pnpm install --frozen-lockfile
cp .env.example .env
# Configure a separate DATABASE_URL and JWT_SECRET
pnpm exec prisma migrate deploy
pnpm dev
```

Open `http://localhost:3006/rhythm`. LLM credentials remain outside the
repository; an unavailable provider uses a clearly labelled deterministic
fallback.

## Verification

```bash
pnpm lint
pnpm test
pnpm typecheck:investor
pnpm build:investor
```

## Publication boundaries

- No production `.env`, keys, tokens, raw Brain ID, or real user records are
  committed.
- Inherited full-app and production-database workflows are disabled because
  they target the existing product, not this competition environment.
- The presentation deployment is isolated in
  [`.github/workflows/deploy-investor.yml`](.github/workflows/deploy-investor.yml).

## License

Proprietary. See [LICENSE](LICENSE).
