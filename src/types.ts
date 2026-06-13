export type ProgressStatus = "new" | "learning" | "almost" | "mastered" | "testReady";

export interface Word {
  id: string;
  chapter: number;
  word: string;
  thaiMeaning: string;
  chunks: string[];
  exampleSentence: string;
  exampleThaiMeaning: string;
}

export interface WordProgress {
  correctCount: number;
  consecutiveCorrect: number;
  mistakes: number;
  lastPracticed: string | null;
  status: ProgressStatus;
}

export type ProgressMap = Record<string, WordProgress>;
export type PracticeMode = "build" | "missing" | "listen";
export type Page =
  | "home"
  | "chapters"
  | "learn"
  | "practice"
  | "test"
  | "tricky"
  | "dashboard";

export interface TestAnswer {
  wordId: string;
  answer: string;
  correct: boolean;
}

export interface TestResult {
  date: string;
  score: number;
  total: number;
  answers: TestAnswer[];
}

export interface StoredAppData {
  progress: ProgressMap;
  latestTest: TestResult | null;
  practiceDates: string[];
  dailyCompleted: Record<string, string[]>;
}
