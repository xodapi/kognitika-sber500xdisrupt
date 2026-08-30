import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CognitiveRhythm } from '../components/CognitiveRhythm';

const fetchMock = vi.fn();

vi.mock('../hooks/useAuth', () => ({
  useAuth: () => ({ token: 'synthetic-token', refreshUser: vi.fn() }),
}));

vi.mock('../lib/game-attempt-client', () => ({
  requestGameAttemptAuthentication: vi.fn(),
}));

const challenge = {
  sessionId: 'rhythm-ui-1',
  mode: 'attention' as const,
  source: 'fallback' as const,
  items: [
    { id: 'one', prompt: 'Первое?', options: ['да', 'нет'] },
    { id: 'two', prompt: 'Второе?', options: ['да', 'нет'] },
    { id: 'three', prompt: 'Третье?', options: ['да', 'нет'] },
  ],
};

beforeEach(() => {
  vi.stubGlobal('fetch', fetchMock);
  fetchMock.mockReset();
  fetchMock
    .mockResolvedValueOnce({ ok: true, json: async () => challenge })
    .mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        sessionId: 'rhythm-ui-1',
        status: 'completed',
        correctAnswers: 2,
        totalItems: 3,
        accuracy: 2 / 3,
        durationMs: 8200,
        feedback: 'Раунд завершён.',
        source: 'fallback',
      }),
    });
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('CognitiveRhythm UI', () => {
  it('exposes the mobile journey from briefing to result', async () => {
    render(<MemoryRouter><CognitiveRhythm /></MemoryRouter>);

    expect(screen.getByTestId('start-button')).toBeEnabled();
    expect(screen.queryByText(/это wellness-тренировка/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /начать пульс/i }));
    expect(await screen.findByTestId('playfield')).toBeInTheDocument();
    expect(screen.getByTestId('stop-button')).toBeEnabled();

    const first = screen.getByText('Первое?').closest('fieldset');
    const second = screen.getByText('Второе?').closest('fieldset');
    const third = screen.getByText('Третье?').closest('fieldset');
    expect(first).not.toBeNull();
    expect(second).not.toBeNull();
    expect(third).not.toBeNull();

    fireEvent.click(within(first!).getByRole('button', { name: 'да' }));
    fireEvent.click(within(second!).getByRole('button', { name: 'нет' }));
    fireEvent.click(within(third!).getByRole('button', { name: 'нет' }));

    fireEvent.click(screen.getByRole('button', { name: /завершить пульс/i }));

    expect(await screen.findByText('2 из 3 точных ответов')).toBeInTheDocument();
    expect(screen.getByText(/это wellness-тренировка, а не медицинская диагностика/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Открыть таблицы Шульте' })).toBeEnabled();
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock.mock.calls[1][1].body).toContain('"answers"');
  });

  it('clears an active session when the user chooses to stop', async () => {
    fetchMock.mockReset();
    fetchMock
      .mockResolvedValueOnce({ ok: true, json: async () => challenge })
      .mockResolvedValueOnce({ ok: true });
    render(<MemoryRouter><CognitiveRhythm /></MemoryRouter>);

    fireEvent.click(screen.getByRole('button', { name: /начать пульс/i }));
    await screen.findByTestId('playfield');
    fireEvent.click(screen.getByTestId('stop-button'));

    await waitFor(() => expect(screen.getByTestId('start-button')).toBeInTheDocument());
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock.mock.calls[1][0]).toContain('/api/rhythm/rhythm-ui-1/abandon');
  });
});
