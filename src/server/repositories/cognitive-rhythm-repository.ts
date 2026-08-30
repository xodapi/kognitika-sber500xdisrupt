export type CognitiveRhythmSession = {
  id: string;
  userId: string;
  mode: string;
  items: unknown;
  componentCalls: unknown;
  generationSource: string;
  status: string;
  startedAt: Date;
  completedAt: Date | null;
  durationMs: number | null;
  correctAnswers: number | null;
  totalItems: number | null;
  accuracy: number | null;
  feedback: string | null;
  feedbackSource: string | null;
};

export type CreateCognitiveRhythmSessionInput = {
  userId: string;
  mode: string;
  items: unknown;
  componentCalls: unknown;
  generationSource: string;
};

export type CompleteCognitiveRhythmSessionInput = {
  id: string;
  userId: string;
  completedAt: Date;
  durationMs: number;
  correctAnswers: number;
  totalItems: number;
  accuracy: number;
  feedback: string;
  feedbackSource: string;
  componentCalls: unknown;
};

export type CognitiveRhythmMetricsSession = Pick<
  CognitiveRhythmSession,
  'userId' | 'startedAt' | 'componentCalls'
>;

export interface CognitiveRhythmRepository {
  create(input: CreateCognitiveRhythmSessionInput): Promise<CognitiveRhythmSession>;
  findByIdForUser(id: string, userId: string): Promise<CognitiveRhythmSession | null>;
  findById(id: string): Promise<CognitiveRhythmSession | null>;
  completeStarted(input: CompleteCognitiveRhythmSessionInput): Promise<boolean>;
  abandonStarted(id: string, userId: string, completedAt: Date): Promise<boolean>;
  findMetrics(from: Date, to: Date): Promise<CognitiveRhythmMetricsSession[]>;
}
