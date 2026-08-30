import { describe, expect, it, vi } from 'vitest';
import {
  generateRhythmChallenge,
  generateRhythmFeedback,
  publicRhythmItems,
} from '../server/services/rhythm';

describe('cognitive rhythm service', () => {
  it('returns a safe deterministic fallback when the provider is disabled', async () => {
    const result = await generateRhythmChallenge({ mode: 'attention', provider: null });

    expect(result.source).toBe('fallback');
    expect(result.challenge.items).toHaveLength(3);
    expect(result.challenge.items.every((item) => item.correctIndex < item.options.length)).toBe(true);
    expect(result.componentCalls.map((item) => item.componentId)).toEqual([
      'adaptive-policy-v1',
      'rhythm-generator-fallback-v1',
      'challenge-validator-v1',
    ]);
    expect(publicRhythmItems(result.challenge.items).every((item) => !('correctIndex' in item))).toBe(true);
  });

  it('accepts only schema-valid provider output', async () => {
    const provider = {
      generateJson: vi.fn().mockResolvedValue({
        mode: 'memory',
        items: [
          { id: 'a', prompt: 'Первое?', options: ['да', 'нет'], correctIndex: 0 },
          { id: 'b', prompt: 'Второе?', options: ['да', 'нет'], correctIndex: 1 },
          { id: 'c', prompt: 'Третье?', options: ['да', 'нет'], correctIndex: 0 },
        ],
      }),
    };

    const result = await generateRhythmChallenge({ mode: 'memory', provider });

    expect(result.source).toBe('llm');
    expect(provider.generateJson).toHaveBeenCalledOnce();
    expect(result.componentCalls.map((item) => item.kind)).toEqual(['skill', 'llm', 'tool']);
  });

  it('falls back when provider output is invalid', async () => {
    const provider = { generateJson: vi.fn().mockResolvedValue({ invalid: true }) };
    const result = await generateRhythmChallenge({ mode: 'switching', provider });

    expect(result.source).toBe('fallback');
    expect(result.challenge.mode).toBe('switching');
  });

  it('keeps feedback limited to supplied metrics', async () => {
    const provider = {
      generateJson: vi.fn().mockResolvedValue({ feedback: 'Точный короткий раунд. Можно попробовать соседний режим.' }),
    };

    const result = await generateRhythmFeedback({
      mode: 'attention',
      correctAnswers: 2,
      totalItems: 3,
      durationMs: 8400,
      provider,
    });

    expect(result.source).toBe('llm');
    expect(result.feedback).not.toMatch(/диагноз|IQ|лечит/i);
    expect(result.componentCalls.map((item) => item.componentId)).toEqual([
      'answer-validator-v1',
      'rhythm-feedback-llm-v1',
      'profile-signal-v1',
    ]);
  });
});
