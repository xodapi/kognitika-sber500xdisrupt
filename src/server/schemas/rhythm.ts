import { z } from 'zod';

export const RhythmModeSchema = z.enum(['attention', 'memory', 'switching']);

const itemIdSchema = z.string().min(1).max(40).regex(/^[a-z0-9-]+$/);
const optionSchema = z.string().min(1).max(160);

export const RhythmStartRequestSchema = z.object({
  mode: RhythmModeSchema.optional().default('attention'),
}).strict();

const RhythmItemShape = {
  id: itemIdSchema,
  prompt: z.string().min(1).max(360),
  options: z.array(optionSchema).min(2).max(4),
  correctIndex: z.number().int().min(0).max(3),
} as const;

export const RhythmItemSchema = z.object(RhythmItemShape).strict().superRefine((item, context) => {
  if (item.correctIndex >= item.options.length) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['correctIndex'],
      message: 'correctIndex must point to an option',
    });
  }
});

export const RhythmPublicItemSchema = z.object({
  id: itemIdSchema,
  prompt: z.string().min(1).max(360),
  options: z.array(optionSchema).min(2).max(4),
}).strict();

export const RhythmAnswerSchema = z.object({
  itemId: itemIdSchema,
  optionIndex: z.number().int().min(0).max(3),
}).strict();

export const RhythmCompleteRequestSchema = z.object({
  answers: z.array(RhythmAnswerSchema).max(5),
}).strict();

export const RhythmChallengeSchema = z.object({
  mode: RhythmModeSchema,
  items: z.array(RhythmItemSchema).length(3),
}).strict();

export const RhythmPublicChallengeSchema = z.object({
  sessionId: z.string().min(1).max(120),
  mode: RhythmModeSchema,
  items: z.array(RhythmPublicItemSchema).length(3),
  source: z.enum(['llm', 'fallback']),
}).strict();

export const RhythmFeedbackSchema = z.object({
  feedback: z.string().min(1).max(280),
}).strict();

export type RhythmMode = z.infer<typeof RhythmModeSchema>;
export type RhythmItem = z.infer<typeof RhythmItemSchema>;
export type RhythmAnswer = z.infer<typeof RhythmAnswerSchema>;
export type RhythmChallenge = z.infer<typeof RhythmChallengeSchema>;
