import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  abandonRhythmPulse,
  completeRhythmPulse,
  startRhythmPulse,
  type RhythmChallenge,
  type RhythmMode,
  type RhythmResult,
} from '../lib/api';
import { createSafeLogger, safeError } from '../lib/safe-logger';

const logger = createSafeLogger('mobile-rhythm');
const MODE_LABELS: Record<RhythmMode, string> = {
  attention: 'Внимание',
  memory: 'Память',
  switching: 'Переключение',
};

interface CognitiveRhythmScreenProps {
  onLogout: () => void;
  onOpenSchulte: () => void;
}

export default function CognitiveRhythmScreen({
  onLogout,
  onOpenSchulte,
}: CognitiveRhythmScreenProps) {
  const insets = useSafeAreaInsets();
  const [mode, setMode] = useState<RhythmMode>('attention');
  const [challenge, setChallenge] = useState<RhythmChallenge | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<RhythmResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const challengeRef = useRef<RhythmChallenge | null>(null);
  const resultRef = useRef<RhythmResult | null>(null);

  useEffect(() => {
    challengeRef.current = challenge;
    resultRef.current = result;
  }, [challenge, result]);

  useEffect(() => () => {
    const activeChallenge = challengeRef.current;
    if (activeChallenge && !resultRef.current) {
      void abandonRhythmPulse(activeChallenge.sessionId).catch(() => {});
    }
  }, []);

  const start = useCallback(async () => {
    setLoading(true);
    setError(null);
    setAnswers({});
    setResult(null);
    challengeRef.current = null;
    resultRef.current = null;
    try {
      setChallenge(await startRhythmPulse(mode));
    } catch (err) {
      logger.warn('Mobile rhythm start failed', { error: safeError(err) });
      setError('Не удалось загрузить пульс. Проверьте соединение.');
    } finally {
      setLoading(false);
    }
  }, [mode]);

  const stop = useCallback(async () => {
    const activeChallenge = challenge;
    challengeRef.current = null;
    if (activeChallenge) {
      await abandonRhythmPulse(activeChallenge.sessionId).catch(() => {});
    }
    setChallenge(null);
    setAnswers({});
  }, [challenge]);

  const complete = useCallback(async () => {
    if (!challenge || Object.keys(answers).length !== challenge.items.length) return;
    setLoading(true);
    setError(null);
    try {
      const next = await completeRhythmPulse(
        challenge.sessionId,
        Object.entries(answers).map(([itemId, optionIndex]) => ({ itemId, optionIndex })),
      );
      challengeRef.current = null;
      resultRef.current = next;
      setResult(next);
      setChallenge(null);
    } catch (err) {
      logger.warn('Mobile rhythm completion failed', { error: safeError(err) });
      setError('Не удалось сохранить результат. Попробуйте ещё раз.');
    } finally {
      setLoading(false);
    }
  }, [answers, challenge]);

  if (result) {
    return (
      <ScrollView contentContainerStyle={[styles.content, {
        paddingTop: 28 + insets.top,
        paddingBottom: 28 + insets.bottom,
      }]}>
        <View style={styles.card}>
          <Text style={styles.eyebrow}>Когнитивный ритм</Text>
          <Text style={styles.title}>Пульс завершён</Text>
          <Text style={styles.score}>
            {result.correctAnswers} из {result.totalItems}
          </Text>
          <View style={styles.stats}>
            <Stat label="Точность" value={`${Math.round(result.accuracy * 100)}%`} />
            <Stat label="Время" value={`${(result.durationMs / 1000).toFixed(1)} с`} />
          </View>
          <Text style={styles.feedback}>{result.feedback}</Text>
          <Text style={styles.note}>
            Wellness-тренировка, не медицинская диагностика. На результат влияют
            сон, стресс, устройство и знакомство с задачей.
          </Text>
          <Pressable accessibilityRole="button" style={styles.primaryButton} onPress={() => setResult(null)}>
            <Text style={styles.primaryButtonText}>Новый пульс</Text>
          </Pressable>
          <Pressable accessibilityRole="button" style={styles.secondaryButton} onPress={onOpenSchulte}>
            <Text style={styles.secondaryButtonText}>Открыть таблицы Шульте</Text>
          </Pressable>
        </View>
      </ScrollView>
    );
  }

  if (challenge) {
    const completeEnabled = Object.keys(answers).length === challenge.items.length;
    return (
      <ScrollView contentContainerStyle={[styles.content, {
        paddingTop: 28 + insets.top,
        paddingBottom: 28 + insets.bottom,
      }]}>
        <View style={styles.topRow}>
          <View>
            <Text style={styles.eyebrow}>Когнитивный ритм</Text>
            <Text style={styles.title}>Короткий пульс</Text>
          </View>
          <Pressable testID="stop-button" accessibilityRole="button" style={styles.stopButton} onPress={stop}>
            <Text style={styles.stopButtonText}>Остановиться</Text>
          </Pressable>
        </View>
        <Text style={styles.progress}>
          {MODE_LABELS[challenge.mode]} · {Object.keys(answers).length}/{challenge.items.length}
        </Text>
        <View testID="playfield" accessibilityLabel="Поле микрораунда">
          {challenge.items.map((item, index) => (
            <View style={styles.itemCard} key={item.id}>
              <Text style={styles.itemLabel}>Задание {index + 1}</Text>
              <Text style={styles.prompt}>{item.prompt}</Text>
              {item.options.map((option, optionIndex) => (
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ selected: answers[item.id] === optionIndex }}
                  key={`${item.id}-${optionIndex}`}
                  onPress={() => setAnswers((current) => ({ ...current, [item.id]: optionIndex }))}
                  style={[styles.option, answers[item.id] === optionIndex && styles.optionSelected]}
                >
                  <Text style={styles.optionText}>{option}</Text>
                </Pressable>
              ))}
            </View>
          ))}
        </View>
        {error && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}
        <Pressable
          testID="complete-button"
          accessibilityRole="button"
          accessibilityState={{ disabled: !completeEnabled || loading }}
          disabled={!completeEnabled || loading}
          style={[styles.primaryButton, (!completeEnabled || loading) && styles.disabledButton]}
          onPress={complete}
        >
          {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.primaryButtonText}>Завершить пульс</Text>}
        </Pressable>
      </ScrollView>
    );
  }

  return (
    <ScrollView contentContainerStyle={[styles.content, {
      paddingTop: 28 + insets.top,
      paddingBottom: 28 + insets.bottom,
    }]}>
      <View style={styles.card}>
        <View style={styles.topRow}>
          <View style={styles.logo}><Text style={styles.logoText}>К</Text></View>
          <Pressable accessibilityRole="button" onPress={onLogout}>
            <Text style={styles.logout}>Выйти</Text>
          </Pressable>
        </View>
        <Text style={styles.eyebrow}>Когнитивный ритм</Text>
        <Text style={styles.title}>Один короткий пульс</Text>
        <Text style={styles.description}>
          Три задания на 5–20 секунд. Выберите тип нагрузки и получите понятный
          следующий шаг.
        </Text>
        <View style={styles.modeRow}>
          {(Object.keys(MODE_LABELS) as RhythmMode[]).map((item) => (
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ selected: mode === item }}
              key={item}
              onPress={() => setMode(item)}
              style={[styles.modeButton, mode === item && styles.modeButtonSelected]}
            >
              <Text style={[styles.modeText, mode === item && styles.modeTextSelected]}>
                {MODE_LABELS[item]}
              </Text>
            </Pressable>
          ))}
        </View>
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            Формулировки могут меняться с помощью ИИ. Ответ проверяется сервером,
            а при недоступности ИИ используется локальный вариант.
          </Text>
        </View>
        {error && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}
        <Pressable
          testID="start-button"
          accessibilityRole="button"
          disabled={loading}
          style={[styles.primaryButton, loading && styles.disabledButton]}
          onPress={start}
        >
          {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.primaryButtonText}>Начать пульс</Text>}
        </Pressable>
      </View>
    </ScrollView>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    padding: 20,
    paddingTop: 28,
    backgroundColor: '#0A0E1A',
  },
  card: {
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#29324A',
    backgroundColor: '#121827',
    padding: 20,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 22,
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#7562F5',
  },
  logoText: { color: '#FFFFFF', fontSize: 22, fontWeight: '800' },
  logout: { color: '#AAB5CA', fontSize: 15, fontWeight: '700' },
  eyebrow: {
    color: '#A99CFF',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.4,
    textTransform: 'uppercase',
  },
  title: {
    color: '#F5F7FB',
    fontSize: 28,
    fontWeight: '800',
    marginTop: 8,
  },
  description: {
    color: '#AAB5CA',
    fontSize: 16,
    lineHeight: 24,
    marginTop: 12,
  },
  modeRow: { gap: 8, marginTop: 24 },
  modeButton: {
    minHeight: 48,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#29324A',
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  modeButtonSelected: { borderColor: '#A99CFF', backgroundColor: '#272344' },
  modeText: { color: '#AAB5CA', fontSize: 15, fontWeight: '700' },
  modeTextSelected: { color: '#F5F7FB' },
  infoBox: {
    borderRadius: 14,
    backgroundColor: '#0F1422',
    borderWidth: 1,
    borderColor: '#29324A',
    padding: 14,
    marginTop: 18,
  },
  infoText: { color: '#AAB5CA', fontSize: 13, lineHeight: 20 },
  primaryButton: {
    minHeight: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#7562F5',
    marginTop: 20,
    paddingHorizontal: 16,
  },
  primaryButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
  secondaryButton: {
    minHeight: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#29324A',
    marginTop: 10,
  },
  secondaryButtonText: { color: '#A99CFF', fontSize: 15, fontWeight: '700' },
  disabledButton: { opacity: 0.5 },
  stopButton: {
    minHeight: 44,
    justifyContent: 'center',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#7F3D51',
    paddingHorizontal: 12,
  },
  stopButtonText: { color: '#FF9CAE', fontSize: 13, fontWeight: '700' },
  progress: { color: '#AAB5CA', fontSize: 14, marginBottom: 14 },
  itemCard: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#29324A',
    backgroundColor: '#121827',
    padding: 16,
    marginBottom: 12,
  },
  itemLabel: { color: '#A99CFF', fontSize: 12, fontWeight: '800', textTransform: 'uppercase' },
  prompt: { color: '#F5F7FB', fontSize: 16, lineHeight: 24, fontWeight: '700', marginTop: 8, marginBottom: 12 },
  option: {
    minHeight: 48,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#29324A',
    justifyContent: 'center',
    paddingHorizontal: 14,
    marginTop: 8,
  },
  optionSelected: { borderColor: '#A99CFF', backgroundColor: '#272344' },
  optionText: { color: '#F5F7FB', fontSize: 15, fontWeight: '600' },
  error: {
    color: '#FF9CAE',
    backgroundColor: '#321D27',
    borderRadius: 12,
    padding: 12,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 12,
  },
  score: { color: '#A99CFF', fontSize: 44, fontWeight: '800', marginTop: 24 },
  stats: { flexDirection: 'row', gap: 10, marginTop: 18 },
  stat: { flex: 1, borderRadius: 14, backgroundColor: '#0F1422', padding: 14 },
  statLabel: { color: '#AAB5CA', fontSize: 12, textTransform: 'uppercase', fontWeight: '700' },
  statValue: { color: '#F5F7FB', fontSize: 20, fontWeight: '800', marginTop: 6 },
  feedback: { color: '#F5F7FB', fontSize: 16, lineHeight: 24, marginTop: 18 },
  note: { color: '#AAB5CA', fontSize: 13, lineHeight: 20, marginTop: 16 },
});
