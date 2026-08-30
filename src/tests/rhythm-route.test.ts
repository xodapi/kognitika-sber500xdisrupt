/**
 * @vitest-environment node
 */
import express, { type Router } from 'express';
import { createServer, type Server as HttpServer } from 'http';
import type { AddressInfo } from 'net';
import jwt from 'jsonwebtoken';
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  resetGameRepositories,
  setAdminAuthorizationRepository,
  setCognitiveRhythmRepository,
} from '../server/infrastructure/container.ts';
import type {
  CognitiveRhythmRepository,
  CognitiveRhythmSession,
} from '../server/repositories/cognitive-rhythm-repository.ts';

const JWT_SECRET = 'synthetic-rhythm-route-secret';

const rhythmServiceMock = vi.hoisted(() => ({
  generateRhythmChallenge: vi.fn(),
  generateRhythmFeedback: vi.fn(),
}));

vi.mock('../server/services/rhythm.ts', () => ({
  ...rhythmServiceMock,
  publicRhythmItems: (items: Array<{ correctIndex: number; [key: string]: unknown }>) => (
    items.map(({ correctIndex: _correctIndex, ...item }) => item)
  ),
}));

let routes: Router;
const servers: HttpServer[] = [];

const challenge = {
  mode: 'attention' as const,
  items: [
    { id: 'one', prompt: 'Первое?', options: ['да', 'нет'], correctIndex: 0 },
    { id: 'two', prompt: 'Второе?', options: ['да', 'нет'], correctIndex: 1 },
    { id: 'three', prompt: 'Третье?', options: ['да', 'нет'], correctIndex: 0 },
  ],
};

function startedSession(overrides: Partial<CognitiveRhythmSession> = {}): CognitiveRhythmSession {
  return {
    id: 'rhythm-1',
    userId: 'user-1',
    mode: 'attention',
    items: challenge,
    componentCalls: [{ componentId: 'generator', kind: 'tool', status: 'success', occurredAt: new Date().toISOString() }],
    generationSource: 'fallback',
    status: 'started',
    startedAt: new Date(Date.now() - 1_000),
    completedAt: null,
    durationMs: null,
    correctAnswers: null,
    totalItems: null,
    accuracy: null,
    feedback: null,
    feedbackSource: null,
    ...overrides,
  };
}

const repositoryMocks = {
  create: vi.fn<CognitiveRhythmRepository['create']>(),
  findByIdForUser: vi.fn<CognitiveRhythmRepository['findByIdForUser']>(),
  findById: vi.fn<CognitiveRhythmRepository['findById']>(),
  completeStarted: vi.fn<CognitiveRhythmRepository['completeStarted']>(),
  abandonStarted: vi.fn<CognitiveRhythmRepository['abandonStarted']>(),
  findMetrics: vi.fn<CognitiveRhythmRepository['findMetrics']>(),
};

beforeAll(async () => {
  process.env.JWT_SECRET = JWT_SECRET;
  routes = (await import('../server/routes/rhythm.ts')).default;
});

beforeEach(() => {
  vi.clearAllMocks();
  setCognitiveRhythmRepository(repositoryMocks);
  setAdminAuthorizationRepository({
    findRole: vi.fn().mockResolvedValue('ADMIN'),
  });

  rhythmServiceMock.generateRhythmChallenge.mockResolvedValue({
    challenge,
    source: 'fallback',
    componentCalls: [{ componentId: 'generator', kind: 'tool', status: 'success', occurredAt: new Date().toISOString() }],
  });
  rhythmServiceMock.generateRhythmFeedback.mockResolvedValue({
    feedback: 'Раунд завершён в спокойном темпе.',
    source: 'fallback',
    componentCalls: [{ componentId: 'feedback', kind: 'tool', status: 'success', occurredAt: new Date().toISOString() }],
  });
  repositoryMocks.create.mockImplementation(async (input) => ({
    ...startedSession(),
    userId: input.userId,
    mode: input.mode,
    items: input.items,
    componentCalls: input.componentCalls,
    generationSource: input.generationSource,
  }));
  repositoryMocks.findByIdForUser.mockResolvedValue(startedSession());
  repositoryMocks.findById.mockResolvedValue(startedSession({ status: 'completed', feedback: 'Повтор результата.' }));
  repositoryMocks.completeStarted.mockResolvedValue(true);
  repositoryMocks.abandonStarted.mockResolvedValue(true);
  repositoryMocks.findMetrics.mockResolvedValue([]);
});

afterAll(async () => {
  resetGameRepositories();
  await Promise.all(servers.splice(0).map((server) => (
    new Promise<void>((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    })
  )));
});

async function createHarness() {
  const app = express();
  app.use(express.json());
  app.use('/api/rhythm', routes);
  const server = createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  servers.push(server);
  const { port } = server.address() as AddressInfo;
  return `http://127.0.0.1:${port}`;
}

function authorization(userId = 'user-1') {
  return `Bearer ${jwt.sign({ id: userId }, JWT_SECRET)}`;
}

async function requestJson(
  baseUrl: string,
  path: string,
  init: { method: string; body?: unknown; token?: string },
) {
  const response = await fetch(`${baseUrl}${path}`, {
    method: init.method,
    headers: {
      'Content-Type': 'application/json',
      ...(init.token ? { Authorization: init.token } : {}),
    },
    ...(init.body === undefined ? {} : { body: JSON.stringify(init.body) }),
  });
  const body = response.status === 204 ? null : await response.json();
  return { status: response.status, body };
}

describe('rhythm route', () => {
  it('requires authentication and returns challenge items without answers', async () => {
    const baseUrl = await createHarness();
    const unauthenticated = await requestJson(baseUrl, '/api/rhythm/start', {
      method: 'POST',
      body: { mode: 'attention' },
    });
    expect(unauthenticated.status).toBe(401);

    const response = await requestJson(baseUrl, '/api/rhythm/start', {
      method: 'POST',
      body: { mode: 'attention' },
      token: authorization(),
    });

    expect(response.status).toBe(201);
    expect(response.body).toMatchObject({
      sessionId: 'rhythm-1',
      mode: 'attention',
      source: 'fallback',
    });
    expect(response.body.items).toHaveLength(3);
    expect(JSON.stringify(response.body)).not.toContain('correctIndex');
    expect(repositoryMocks.create).toHaveBeenCalledWith(expect.objectContaining({
      userId: 'user-1',
      mode: 'attention',
    }));
  });

  it('scores answers on the server and persists the complete lifecycle', async () => {
    const baseUrl = await createHarness();
    const response = await requestJson(baseUrl, '/api/rhythm/rhythm-1/complete', {
      method: 'POST',
      body: {
        answers: [
          { itemId: 'one', optionIndex: 0 },
          { itemId: 'two', optionIndex: 0 },
          { itemId: 'unexpected', optionIndex: 1 },
        ],
      },
      token: authorization(),
    });

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({
      sessionId: 'rhythm-1',
      status: 'completed',
      correctAnswers: 1,
      totalItems: 3,
      accuracy: 1 / 3,
      feedback: 'Раунд завершён в спокойном темпе.',
    });
    expect(repositoryMocks.completeStarted).toHaveBeenCalledWith(expect.objectContaining({
      id: 'rhythm-1',
      userId: 'user-1',
      correctAnswers: 1,
      totalItems: 3,
      accuracy: 1 / 3,
    }));
    expect(repositoryMocks.completeStarted.mock.calls[0][0].componentCalls).toHaveLength(2);
  });

  it('marks an active session abandoned and aggregates admin metrics', async () => {
    const baseUrl = await createHarness();
    const abandoned = await requestJson(baseUrl, '/api/rhythm/rhythm-1/abandon', {
      method: 'POST',
      token: authorization(),
    });
    expect(abandoned.status).toBe(204);
    expect(repositoryMocks.abandonStarted).toHaveBeenCalledWith(
      'rhythm-1',
      'user-1',
      expect.any(Date),
    );

    const day = new Date('2026-08-30T12:00:00.000Z');
    repositoryMocks.findMetrics.mockResolvedValue([
      {
        userId: 'user-1',
        startedAt: day,
        componentCalls: [{}, {}, {}],
      },
      {
        userId: 'user-2',
        startedAt: new Date('2026-08-30T13:00:00.000Z'),
        componentCalls: [{}, {}],
      },
    ]);
    const metrics = await requestJson(
      baseUrl,
      '/api/rhythm/metrics?from=2026-08-30T00:00:00.000Z&to=2026-08-30T23:59:59.000Z',
      { method: 'GET', token: authorization() },
    );

    expect(metrics.status).toBe(200);
    expect(metrics.body.daily).toEqual([{
      date: '2026-08-30',
      dau: 2,
      technicalCalls: 5,
      technicalCallsPerDau: 2.5,
    }]);
    expect(metrics.body.totals).toMatchObject({ dau: 2, technicalCalls: 5 });
    expect(metrics.body.metricKind).toBe('technical_component_calls');
    expect(metrics.body.nominationMetric).toContain('not_available');
    expect(metrics.body.daily[0]).not.toHaveProperty('callsPerDau');
    expect(metrics.body).not.toHaveProperty('userIds');
    expect(repositoryMocks.findMetrics).toHaveBeenCalledWith(
      new Date('2026-08-30T00:00:00.000Z'),
      new Date('2026-08-30T23:59:59.000Z'),
    );
  });
});
