import { Prisma, type PrismaClient } from '@prisma/client';
import type {
  CognitiveRhythmMetricsSession,
  CognitiveRhythmRepository,
  CognitiveRhythmSession,
  CompleteCognitiveRhythmSessionInput,
  CreateCognitiveRhythmSessionInput,
} from '../../repositories/cognitive-rhythm-repository.ts';

const cognitiveRhythmSessionSelect = {
  id: true,
  userId: true,
  mode: true,
  items: true,
  componentCalls: true,
  generationSource: true,
  status: true,
  startedAt: true,
  completedAt: true,
  durationMs: true,
  correctAnswers: true,
  totalItems: true,
  accuracy: true,
  feedback: true,
  feedbackSource: true,
} as const;

export class PrismaCognitiveRhythmRepository implements CognitiveRhythmRepository {
  constructor(private readonly prisma: PrismaClient) {}

  create(input: CreateCognitiveRhythmSessionInput): Promise<CognitiveRhythmSession> {
    return this.prisma.cognitiveRhythmSession.create({
      data: {
        userId: input.userId,
        mode: input.mode,
        items: input.items as Prisma.InputJsonValue,
        componentCalls: input.componentCalls as Prisma.InputJsonValue,
        generationSource: input.generationSource,
      },
      select: cognitiveRhythmSessionSelect,
    });
  }

  findByIdForUser(id: string, userId: string): Promise<CognitiveRhythmSession | null> {
    return this.prisma.cognitiveRhythmSession.findFirst({
      where: { id, userId },
      select: cognitiveRhythmSessionSelect,
    });
  }

  findById(id: string): Promise<CognitiveRhythmSession | null> {
    return this.prisma.cognitiveRhythmSession.findUnique({
      where: { id },
      select: cognitiveRhythmSessionSelect,
    });
  }

  async completeStarted(input: CompleteCognitiveRhythmSessionInput): Promise<boolean> {
    const updated = await this.prisma.cognitiveRhythmSession.updateMany({
      where: {
        id: input.id,
        userId: input.userId,
        status: 'started',
      },
      data: {
        status: 'completed',
        completedAt: input.completedAt,
        durationMs: input.durationMs,
        correctAnswers: input.correctAnswers,
        totalItems: input.totalItems,
        accuracy: input.accuracy,
        feedback: input.feedback,
        feedbackSource: input.feedbackSource,
        componentCalls: input.componentCalls as Prisma.InputJsonValue,
      },
    });

    return updated.count === 1;
  }

  async abandonStarted(id: string, userId: string, completedAt: Date): Promise<boolean> {
    const updated = await this.prisma.cognitiveRhythmSession.updateMany({
      where: { id, userId, status: 'started' },
      data: {
        status: 'abandoned',
        completedAt,
      },
    });

    return updated.count === 1;
  }

  findMetrics(from: Date, to: Date): Promise<CognitiveRhythmMetricsSession[]> {
    return this.prisma.cognitiveRhythmSession.findMany({
      where: {
        startedAt: { gte: from, lte: to },
      },
      select: {
        userId: true,
        startedAt: true,
        componentCalls: true,
      },
    });
  }
}
