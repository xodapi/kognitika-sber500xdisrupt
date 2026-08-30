import { Router } from 'express';
import { z } from 'zod';
import { authenticate } from '../middleware/auth.ts';
import { isAdmin } from '../middleware/auth.ts';
import { validateQuery } from '../middleware/validate.ts';
import { createSafeLogger, safeError } from '../../lib/safe-logger.ts';
import { getCognitiveRhythmRepository } from '../infrastructure/container.ts';
import {
  RhythmCompleteRequestSchema,
  RhythmStartRequestSchema,
  RhythmChallengeSchema,
  type RhythmAnswer,
} from '../schemas/rhythm.ts';
import {
  generateRhythmChallenge,
  generateRhythmFeedback,
  publicRhythmItems,
  type RhythmComponentCall,
} from '../services/rhythm.ts';

const router = Router();
const logger = createSafeLogger('rhythm-route');
const sessionParamsSchema = z.object({
  id: z.string().min(1).max(120).regex(/^[A-Za-z0-9_-]+$/),
}).strict();
const metricsQuerySchema = z.object({
  from: z.coerce.date().optional(),
  to: z.coerce.date().optional(),
}).strict().refine(
  (value) => !value.from || !value.to || value.from <= value.to,
  { message: 'from must be before or equal to to', path: ['from'] },
);

function asItems(value: unknown) {
  const parsed = RhythmChallengeSchema.safeParse(value);
  if (!parsed.success) throw new Error('Stored rhythm challenge is invalid');
  return parsed.data;
}

function serializeStartedSession(session: {
  id: string;
  mode: string;
  items: unknown;
  generationSource: string;
}) {
  const challenge = asItems(session.items);
  return {
    sessionId: session.id,
    mode: challenge.mode,
    items: publicRhythmItems(challenge.items),
    source: session.generationSource === 'llm' ? 'llm' : 'fallback',
  };
}

router.post('/start', authenticate, async (req: any, res) => {
  const parsed = RhythmStartRequestSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Invalid rhythm start request' });

  try {
    const generated = await generateRhythmChallenge({ mode: parsed.data.mode });
    const session = await getCognitiveRhythmRepository().create({
      userId: req.user.id,
      mode: generated.challenge.mode,
      items: generated.challenge,
      componentCalls: generated.componentCalls,
      generationSource: generated.source,
    });

    res.status(201).json(serializeStartedSession(session));
  } catch (error) {
    logger.error('Rhythm session start failed', { error: safeError(error) });
    res.status(500).json({ error: 'Не удалось запустить пульс' });
  }
});

router.post('/:id/complete', authenticate, async (req: any, res) => {
  const params = sessionParamsSchema.safeParse(req.params);
  const body = RhythmCompleteRequestSchema.safeParse(req.body);
  if (!params.success || !body.success) {
    return res.status(400).json({ error: 'Invalid rhythm completion request' });
  }

  try {
    const repository = getCognitiveRhythmRepository();
    const session = await repository.findByIdForUser(params.data.id, req.user.id);
    if (!session) return res.status(404).json({ error: 'Rhythm session not found' });

    if (session.status === 'completed') {
      return res.json({
        sessionId: session.id,
        status: session.status,
        correctAnswers: session.correctAnswers,
        totalItems: session.totalItems,
        accuracy: session.accuracy,
        durationMs: session.durationMs,
        feedback: session.feedback,
        source: session.feedbackSource === 'llm' ? 'llm' : 'fallback',
      });
    }
    if (session.status !== 'started') {
      return res.status(409).json({ error: 'Rhythm session is no longer active' });
    }

    const challenge = asItems(session.items);
    const answers = new Map<string, RhythmAnswer>();
    for (const answer of body.data.answers) answers.set(answer.itemId, answer);
    const correctAnswers = challenge.items.reduce((total, item) => (
      total + (answers.get(item.id)?.optionIndex === item.correctIndex ? 1 : 0)
    ), 0);
    const durationMs = Math.max(0, Date.now() - session.startedAt.getTime());
    const feedback = await generateRhythmFeedback({
      mode: challenge.mode,
      correctAnswers,
      totalItems: challenge.items.length,
      durationMs,
    });
    const componentCalls = [
      ...(Array.isArray(session.componentCalls) ? session.componentCalls as unknown as RhythmComponentCall[] : []),
      ...feedback.componentCalls,
    ];

    const updated = await repository.completeStarted({
      id: session.id,
      userId: req.user.id,
      completedAt: new Date(),
      durationMs,
      correctAnswers,
      totalItems: challenge.items.length,
      accuracy: correctAnswers / challenge.items.length,
      feedback: feedback.feedback,
      feedbackSource: feedback.source,
      componentCalls,
    });
    if (!updated) {
      const replay = await repository.findById(session.id);
      return res.json({
        sessionId: session.id,
        status: replay?.status || 'completed',
        correctAnswers: replay?.correctAnswers,
        totalItems: replay?.totalItems,
        accuracy: replay?.accuracy,
        durationMs: replay?.durationMs,
        feedback: replay?.feedback,
        source: replay?.feedbackSource === 'llm' ? 'llm' : 'fallback',
      });
    }

    return res.json({
      sessionId: session.id,
      status: 'completed',
      correctAnswers,
      totalItems: challenge.items.length,
      accuracy: correctAnswers / challenge.items.length,
      durationMs,
      feedback: feedback.feedback,
      source: feedback.source,
    });
  } catch (error) {
    logger.error('Rhythm session completion failed', { error: safeError(error) });
    return res.status(500).json({ error: 'Не удалось сохранить результат' });
  }
});

router.post('/:id/abandon', authenticate, async (req: any, res) => {
  const params = sessionParamsSchema.safeParse(req.params);
  if (!params.success) return res.status(400).json({ error: 'Invalid rhythm session id' });

  try {
    const updated = await getCognitiveRhythmRepository().abandonStarted(
      params.data.id,
      req.user.id,
      new Date(),
    );
    if (!updated) return res.status(404).json({ error: 'Rhythm session not found' });
    return res.status(204).end();
  } catch (error) {
    logger.error('Rhythm session abandon failed', { error: safeError(error) });
    return res.status(500).json({ error: 'Не удалось остановить пульс' });
  }
});

router.get('/metrics', authenticate, isAdmin, validateQuery(metricsQuerySchema), async (req: any, res) => {
  try {
    const to = req.validated.query.to || new Date();
    const from = req.validated.query.from || new Date(to.getTime() - 27 * 24 * 60 * 60 * 1000);
    const sessions = await getCognitiveRhythmRepository().findMetrics(from, to);

    const byDay = new Map<string, { users: Set<string>; technicalCalls: number }>();
    for (const session of sessions) {
      const day = session.startedAt.toISOString().slice(0, 10);
      const current = byDay.get(day) || { users: new Set<string>(), technicalCalls: 0 };
      current.users.add(session.userId);
      current.technicalCalls += Array.isArray(session.componentCalls) ? session.componentCalls.length : 0;
      byDay.set(day, current);
    }

    const daily = Array.from(byDay.entries()).sort(([left], [right]) => left.localeCompare(right)).map(([date, value]) => ({
      date,
      dau: value.users.size,
      technicalCalls: value.technicalCalls,
      technicalCallsPerDau: value.users.size > 0
        ? Number((value.technicalCalls / value.users.size).toFixed(2))
        : 0,
    }));

    res.json({
      from: from.toISOString(),
      to: to.toISOString(),
      daily,
      totals: {
        dau: daily.reduce((sum, day) => sum + day.dau, 0),
        technicalCalls: daily.reduce((sum, day) => sum + day.technicalCalls, 0),
      },
      metricKind: 'technical_component_calls',
      nominationMetric: 'not_available_until_organizer_confirms_eligible_solution_interactions',
      privacy: 'Aggregated response; user identifiers and raw challenge content are omitted.',
    });
  } catch (error) {
    logger.error('Rhythm metrics query failed', { error: safeError(error) });
    res.status(500).json({ error: 'Не удалось загрузить метрики' });
  }
});

export default router;
