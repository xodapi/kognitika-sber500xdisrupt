CREATE TABLE "cognitive_rhythm_sessions" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "mode" TEXT NOT NULL,
    "items" JSONB NOT NULL,
    "componentCalls" JSONB NOT NULL,
    "generationSource" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'started',
    "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "completedAt" TIMESTAMP(3),
    "durationMs" INTEGER,
    "correctAnswers" INTEGER,
    "totalItems" INTEGER,
    "accuracy" DOUBLE PRECISION,
    "feedback" TEXT,
    "feedbackSource" TEXT,

    CONSTRAINT "cognitive_rhythm_sessions_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "cognitive_rhythm_sessions_userId_startedAt_idx"
ON "cognitive_rhythm_sessions"("userId", "startedAt");

CREATE INDEX "cognitive_rhythm_sessions_status_startedAt_idx"
ON "cognitive_rhythm_sessions"("status", "startedAt");

ALTER TABLE "cognitive_rhythm_sessions"
ADD CONSTRAINT "cognitive_rhythm_sessions_userId_fkey"
FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
