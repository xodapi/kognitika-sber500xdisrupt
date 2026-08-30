import { useCallback, useEffect, useRef, useState } from 'react';
import { BrainCircuit, CheckCircle2, Clock3, Pause, Play, RotateCcw, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { requestGameAttemptAuthentication } from '../lib/game-attempt-client';

type Mode = 'attention' | 'memory' | 'switching';
type Item = { id: string; prompt: string; options: string[] };
type Challenge = { sessionId: string; mode: Mode; items: Item[]; source: 'llm' | 'fallback' };
type Result = {
  correctAnswers: number;
  totalItems: number;
  accuracy: number;
  durationMs: number;
  feedback: string;
  source: 'llm' | 'fallback';
};

const MODE_LABELS: Record<Mode, string> = {
  attention: 'Внимание',
  memory: 'Память',
  switching: 'Переключение',
};

export function CognitiveRhythm() {
  const navigate = useNavigate();
  const { token } = useAuth();
  const [mode, setMode] = useState<Mode>('attention');
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<Result | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const activeChallengeRef = useRef<Challenge | null>(null);
  const resultRef = useRef<Result | null>(null);
  const abandonedSessionRef = useRef<string | null>(null);

  useEffect(() => {
    activeChallengeRef.current = challenge;
    resultRef.current = result;
  }, [challenge, result]);

  useEffect(() => {
    return () => {
      const activeChallenge = activeChallengeRef.current;
      if (
        activeChallenge
        && !resultRef.current
        && abandonedSessionRef.current !== activeChallenge.sessionId
        && token
      ) {
        void fetch(`/api/rhythm/${activeChallenge.sessionId}/abandon`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
          keepalive: true,
        }).catch(() => {});
      }
    };
  }, [challenge, result, token]);

  const start = useCallback(async () => {
    if (!token) {
      requestGameAttemptAuthentication();
      return;
    }
    setIsLoading(true);
    setError(null);
    setAnswers({});
    setResult(null);
    activeChallengeRef.current = null;
    resultRef.current = null;
    abandonedSessionRef.current = null;
    try {
      const response = await fetch('/api/rhythm/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ mode }),
      });
      if (!response.ok) throw new Error('start_failed');
      setChallenge(await response.json() as Challenge);
    } catch {
      setError('Пульс не загрузился. Проверьте соединение и попробуйте ещё раз.');
    } finally {
      setIsLoading(false);
    }
  }, [mode, token]);

  const stop = useCallback(async () => {
    const activeChallenge = challenge;
    if (activeChallenge) abandonedSessionRef.current = activeChallenge.sessionId;
    activeChallengeRef.current = null;
    if (activeChallenge && token) {
      await fetch(`/api/rhythm/${activeChallenge.sessionId}/abandon`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => {});
    }
    setChallenge(null);
    setAnswers({});
  }, [challenge, token]);

  const complete = useCallback(async () => {
    if (!challenge || !token || Object.keys(answers).length !== challenge.items.length) return;
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/rhythm/${challenge.sessionId}/complete`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          answers: Object.entries(answers).map(([itemId, optionIndex]) => ({ itemId, optionIndex })),
        }),
      });
      if (!response.ok) throw new Error('complete_failed');
      const next = await response.json() as Result;
      activeChallengeRef.current = null;
      resultRef.current = next;
      abandonedSessionRef.current = null;
      setResult(next);
      setChallenge(null);
    } catch {
      setError('Результат не сохранился. Попробуйте отправить его ещё раз.');
    } finally {
      setIsLoading(false);
    }
  }, [answers, challenge, token]);

  if (result) {
    return (
      <section className="mx-auto flex w-full max-w-2xl flex-col gap-6 py-2 sm:py-8" aria-live="polite">
        <div className="rounded-3xl border border-primary/20 bg-card/70 p-6 shadow-xl sm:p-10">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/15 text-primary">
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-primary">Пульс завершён</p>
              <h1 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
                {result.correctAnswers} из {result.totalItems} точных ответов
              </h1>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <Metric label="Точность" value={`${Math.round(result.accuracy * 100)}%`} />
            <Metric label="Время" value={`${(result.durationMs / 1000).toFixed(1)} с`} />
            <Metric label="Источник" value={result.source === 'llm' ? 'ИИ' : 'Локальный вариант'} />
          </div>
          <p className="mt-6 rounded-2xl border border-border bg-background/50 p-4 text-sm leading-6 text-muted-foreground">
            {result.feedback}
          </p>
          <p className="mt-5 text-xs leading-5 text-muted-foreground">
            Это wellness-тренировка, а не медицинская диагностика. На результат влияют сон, стресс,
            устройство и знакомство с задачей.
          </p>
          <button type="button" onClick={() => setResult(null)} className="mt-7 flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-3 text-sm font-black text-primary-foreground">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Новый пульс
          </button>
          <button type="button" onClick={() => navigate('/schulte')} className="mt-3 flex min-h-12 w-full items-center justify-center rounded-2xl border border-border px-5 py-3 text-sm font-bold text-primary hover:bg-secondary">
            Открыть таблицы Шульте
          </button>
        </div>
      </section>
    );
  }

  if (challenge) {
    const allAnswered = Object.keys(answers).length === challenge.items.length;
    return (
      <section className="mx-auto flex w-full max-w-2xl flex-col gap-5 py-2 sm:py-8" aria-labelledby="rhythm-play-title">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-primary">Когнитивный ритм</p>
            <h1 id="rhythm-play-title" className="mt-1 text-2xl font-black">Короткий пульс</h1>
          </div>
          <button type="button" onClick={stop} data-testid="stop-button" className="flex min-h-11 items-center gap-2 rounded-xl border border-destructive/30 px-3 py-2 text-sm font-bold text-destructive hover:bg-destructive/10">
            <Pause className="h-4 w-4" aria-hidden="true" />
            Остановиться
          </button>
        </div>
        <div data-testid="playfield" className="space-y-4" aria-label="Поле микрораунда">
          <div className="flex items-center justify-between text-xs font-bold text-muted-foreground">
            <span>{MODE_LABELS[challenge.mode]}</span>
            <span>{Object.keys(answers).length}/{challenge.items.length} ответов</span>
          </div>
          {challenge.items.map((item, index) => (
            <fieldset key={item.id} className="rounded-3xl border border-border bg-card/60 p-5">
              <legend className="sr-only">Задание {index + 1}</legend>
              <p className="text-sm font-bold leading-6">{item.prompt}</p>
              <div className="mt-4 grid gap-2">
                {item.options.map((option, optionIndex) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setAnswers((current) => ({ ...current, [item.id]: optionIndex }))}
                    aria-pressed={answers[item.id] === optionIndex}
                    className={`min-h-12 rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition-colors ${
                      answers[item.id] === optionIndex
                        ? 'border-primary bg-primary/15 text-foreground'
                        : 'border-border bg-background/40 text-muted-foreground hover:bg-secondary hover:text-foreground'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </fieldset>
          ))}
        </div>
        {error && <p role="alert" className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
        <button type="button" onClick={complete} disabled={!allAnswered || isLoading} className="min-h-12 rounded-2xl bg-primary px-5 py-3 text-sm font-black text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50">
          {isLoading ? 'Сохраняем…' : 'Завершить пульс'}
        </button>
      </section>
    );
  }

  return (
    <section className="mx-auto flex w-full max-w-2xl flex-col gap-6 py-2 sm:py-8" aria-labelledby="rhythm-title">
      <div className="rounded-3xl border border-primary/20 bg-card/70 p-6 shadow-xl sm:p-10">
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/25">
            <BrainCircuit className="h-7 w-7" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-primary">Когнитивный ритм</p>
            <h1 id="rhythm-title" className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">Один короткий пульс</h1>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Три задания на 5–20 секунд. Выберите тип нагрузки, ответьте в своём темпе и получите следующий шаг.
            </p>
          </div>
        </div>
        <div className="mt-7 grid gap-3 sm:grid-cols-3">
          {(Object.keys(MODE_LABELS) as Mode[]).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setMode(item)}
              aria-pressed={mode === item}
              className={`min-h-12 rounded-2xl border px-3 py-3 text-sm font-bold transition-colors ${mode === item ? 'border-primary bg-primary/15 text-foreground' : 'border-border text-muted-foreground hover:bg-secondary hover:text-foreground'}`}
            >
              {MODE_LABELS[item]}
            </button>
          ))}
        </div>
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-border bg-background/50 p-4 text-xs leading-5 text-muted-foreground">
          <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>Модель может менять формулировки. Каждый ответ проверяется сервером; при недоступности ИИ работает честный локальный вариант.</span>
        </div>
        {error && <p role="alert" className="mt-4 rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
        <button type="button" onClick={start} disabled={isLoading} data-testid="start-button" className="mt-7 flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-3 text-sm font-black text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50">
          {isLoading ? 'Готовим пульс…' : <><Play className="h-4 w-4" aria-hidden="true" /> Начать пульс</>}
        </button>
        <p className="mt-5 flex items-start gap-2 text-xs leading-5 text-muted-foreground">
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          Вход выполняется через Brain ID. Данные о личности не нужны.
        </p>
      </div>
    </section>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-background/50 p-4">
      <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{label}</p>
      <p className="mt-2 text-lg font-black">{value}</p>
    </div>
  );
}
