import {
  RhythmChallengeSchema,
  RhythmFeedbackSchema,
  type RhythmChallenge,
  type RhythmItem,
  type RhythmMode,
} from '../schemas/rhythm.ts';
import {
  createConfiguredLlmProvider,
  type LlmJsonProvider,
} from './llm-provider.ts';

export type RhythmSource = 'llm' | 'fallback';
export type RhythmComponentKind = 'skill' | 'llm' | 'tool' | 'background';

export interface RhythmComponentCall {
  componentId: string;
  kind: RhythmComponentKind;
  status: 'success';
  occurredAt: string;
}

interface RhythmGenerationResult {
  challenge: RhythmChallenge;
  source: RhythmSource;
  componentCalls: RhythmComponentCall[];
}

function call(componentId: string, kind: RhythmComponentKind): RhythmComponentCall {
  return {
    componentId,
    kind,
    status: 'success',
    occurredAt: new Date().toISOString(),
  };
}

const FALLBACK_ITEMS: Record<RhythmMode, RhythmItem[]> = {
  attention: [
    {
      id: 'attention-signal',
      prompt: 'Выберите слово, которое обозначает действие.',
      options: ['синий', 'прыгать', 'окно'],
      correctIndex: 1,
    },
    {
      id: 'attention-rule',
      prompt: 'Какое число нарушает правило: 2, 4, 6, 9?',
      options: ['2', '6', '9'],
      correctIndex: 2,
    },
    {
      id: 'attention-focus',
      prompt: 'Что нужно сделать первым, если условие задачи непонятно?',
      options: ['Угадать', 'Уточнить условие', 'Ускориться'],
      correctIndex: 1,
    },
  ],
  memory: [
    {
      id: 'memory-sequence',
      prompt: 'Запомните 4–7–2. Какое число было вторым?',
      options: ['4', '7', '2'],
      correctIndex: 1,
    },
    {
      id: 'memory-order',
      prompt: 'Какой элемент был в начале последовательности «луна — мост — сад»?',
      options: ['сад', 'мост', 'луна'],
      correctIndex: 2,
    },
    {
      id: 'memory-update',
      prompt: 'Было «круг, квадрат». Какой объект добавили последним: «круг, квадрат, треугольник»?',
      options: ['круг', 'квадрат', 'треугольник'],
      correctIndex: 2,
    },
  ],
  switching: [
    {
      id: 'switching-rule',
      prompt: 'По правилу «гласная — нажмите 1, согласная — 2»: что выбрать для «О»?',
      options: ['1', '2', 'Ничего'],
      correctIndex: 0,
    },
    {
      id: 'switching-context',
      prompt: 'Сначала считайте предметы, затем назовите их цвет. Что важнее после смены правила?',
      options: ['Предыдущее правило', 'Новое правило', 'Скорость любой ценой'],
      correctIndex: 1,
    },
    {
      id: 'switching-pause',
      prompt: 'При смене инструкции безопаснее всего:',
      options: ['Сделать короткую паузу и перечитать её', 'Игнорировать смену', 'Нажать случайно'],
      correctIndex: 0,
    },
  ],
};

function fallbackChallenge(mode: RhythmMode): RhythmChallenge {
  return RhythmChallengeSchema.parse({
    mode,
    items: FALLBACK_ITEMS[mode],
  });
}

function challengePrompt(mode: RhythmMode) {
  return JSON.stringify({
    task: 'generate_three_second_micro_round',
    mode,
    constraints: [
      'Return exactly one JSON object with exactly three items.',
      'Each item must have id, prompt, options, correctIndex.',
      'Each item must have 2 to 4 short options; correctIndex must be valid.',
      'The full round must be answerable in 5 to 20 seconds.',
      'Use neutral Russian language and avoid diagnosis, IQ, health claims, and personal inferences.',
      'Do not request personal data, free-form stories, or sensitive content.',
    ],
    response_shape: {
      mode,
      items: [{ id: 'short-id', prompt: 'string', options: ['string'], correctIndex: 0 }],
    },
  });
}

export async function generateRhythmChallenge(input: {
  mode: RhythmMode;
  provider?: LlmJsonProvider | null;
}): Promise<RhythmGenerationResult> {
  const fallback = () => ({
    challenge: fallbackChallenge(input.mode),
    source: 'fallback' as const,
    componentCalls: [
      call('adaptive-policy-v1', 'skill'),
      call('rhythm-generator-fallback-v1', 'tool'),
      call('challenge-validator-v1', 'tool'),
    ],
  });

  let provider: LlmJsonProvider | null;
  try {
    provider = input.provider === undefined ? createConfiguredLlmProvider() : input.provider;
  } catch {
    return fallback();
  }
  if (!provider) return fallback();

  try {
    const raw = await provider.generateJson({
      system: [
        'You generate short, safe Russian cognitive practice rounds.',
        'Never diagnose, infer personal traits, or make health claims.',
        'Return JSON only and follow every constraint.',
      ].join(' '),
      user: challengePrompt(input.mode),
      temperature: 0.7,
    });
    const parsed = RhythmChallengeSchema.safeParse(raw);
    if (!parsed.success || parsed.data.mode !== input.mode) return fallback();

    return {
      challenge: parsed.data,
      source: 'llm',
      componentCalls: [
        call('adaptive-policy-v1', 'skill'),
        call('rhythm-generator-llm-v1', 'llm'),
        call('challenge-validator-v1', 'tool'),
      ],
    };
  } catch {
    return fallback();
  }
}

function fallbackFeedback(correctAnswers: number, totalItems: number) {
  const accuracy = totalItems > 0 ? correctAnswers / totalItems : 0;
  if (accuracy >= 0.8) return 'Хороший точный пульс. Следующий раунд можно пройти в другом режиме.';
  if (accuracy >= 0.5) return 'Раунд завершён. Сохраните спокойный темп и попробуйте ещё один короткий пульс.';
  return 'Раунд завершён. Сделайте паузу, затем попробуйте снова без гонки за скоростью.';
}

export async function generateRhythmFeedback(input: {
  mode: RhythmMode;
  correctAnswers: number;
  totalItems: number;
  durationMs: number;
  provider?: LlmJsonProvider | null;
}): Promise<{
  feedback: string;
  source: RhythmSource;
  componentCalls: RhythmComponentCall[];
}> {
  const fallback = () => ({
    feedback: fallbackFeedback(input.correctAnswers, input.totalItems),
    source: 'fallback' as const,
    componentCalls: [
      call('answer-validator-v1', 'tool'),
      call('rhythm-feedback-fallback-v1', 'tool'),
      call('profile-signal-v1', 'background'),
    ],
  });

  let provider: LlmJsonProvider | null;
  try {
    provider = input.provider === undefined ? createConfiguredLlmProvider() : input.provider;
  } catch {
    return fallback();
  }
  if (!provider) return fallback();

  try {
    const raw = await provider.generateJson({
      system: [
        'You are a calm practice coach.',
        'Comment only on the supplied task metrics.',
        'Do not diagnose, infer intelligence, or make health claims.',
        'Return one short Russian JSON feedback string.',
      ].join(' '),
      user: JSON.stringify({
        task: 'summarize_micro_round',
        mode: input.mode,
        correctAnswers: input.correctAnswers,
        totalItems: input.totalItems,
        durationMs: input.durationMs,
        response_shape: { feedback: 'string, maximum 280 characters' },
      }),
      temperature: 0.3,
    });
    const parsed = RhythmFeedbackSchema.safeParse(raw);
    if (!parsed.success) return fallback();

    return {
      feedback: parsed.data.feedback,
      source: 'llm' as const,
      componentCalls: [
        call('answer-validator-v1', 'tool'),
        call('rhythm-feedback-llm-v1', 'llm'),
        call('profile-signal-v1', 'background'),
      ],
    };
  } catch {
    return fallback();
  }
}

export function publicRhythmItems(items: RhythmItem[]) {
  return items.map(({ correctIndex: _correctIndex, ...item }) => item);
}
