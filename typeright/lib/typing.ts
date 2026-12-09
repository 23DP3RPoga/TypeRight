export type Difficulty = "Easy" | "Medium" | "Hard";
export type TextMode = "Words" | "Quotes";
export type Duration = 15 | 30 | 60 | 120;

export interface TestSummary {
  wpm: number;
  accuracy: number;
  errors: number;
  correctChars: number;
  correctWords: number;
  durationSeconds: Duration;
  difficulty: Difficulty;
  textMode: TextMode;
  completedAt: string;
}

const SAMPLE_TEXTS: Record<TextMode, Record<Difficulty, string[]>> = {
  Words: {
    Easy: [
      "Learning a new skill takes time, patience, and consistent practice. Start slowly and build your rhythm.",
      "The best way to improve is to practice a little every day. Steady practice beats speed without accuracy.",
    ],
    Medium: [
      "Developing reliable keyboard fluency requires deliberate focus on posture, finger placement, and minimizing avoidable errors during longer sessions.",
      "Modern software engineering blends structured problem solving with clear communication, thoughtful design, and continuous iteration.",
    ],
    Hard: [
      "Synchronizing muscle memory with cognitive anticipation enables proficient typists to maintain 98.5% accuracy while navigating punctuation, capitalization, and complex syntax.",
      "Asynchronous architectures distribute computational workloads efficiently; however, maintaining observability across microservices demands disciplined telemetry.",
    ],
  },
  Quotes: {
    Easy: [
      "Small steps every day lead to big results over time. Focus on progress rather than perfection.",
      "Simplicity is about subtracting the obvious and adding the meaningful to everything you create.",
    ],
    Medium: [
      "Success is the sum of small efforts, repeated day in and day out. Excellence is not an act, but a habit.",
      "Quality means doing it right when no one is looking, paying attention to every detail that shapes the whole.",
    ],
    Hard: [
      "We are what we repeatedly do; excellence, therefore, is not an act, but a refined discipline cultivated through patience and precision.",
      "Perfection is achieved not when there is nothing more to add, but rather when there is nothing left to take away.",
    ],
  },
};

export function getSampleText(mode: TextMode, difficulty: Difficulty): string {
  const list = SAMPLE_TEXTS[mode][difficulty];
  return list[Math.floor(Math.random() * list.length)];
}

/**
 * WPM = pareizi ievadīto rakstzīmju skaits / 5 / laiks minūtēs
 */
export function calculateWpm(correctChars: number, elapsedSeconds: number): number {
  if (elapsedSeconds <= 0 || correctChars <= 0) return 0;
  const minutes = elapsedSeconds / 60;
  return Math.round(correctChars / 5 / minutes);
}

/**
 * Precizitāte = (pareizās rakstzīmes / kopējās pārbaudītās rakstzīmes) * 100
 */
export function calculateAccuracy(correctChars: number, totalTypedChars: number): number {
  if (totalTypedChars <= 0) return 100;
  return Number(((correctChars / totalTypedChars) * 100).toFixed(1));
}