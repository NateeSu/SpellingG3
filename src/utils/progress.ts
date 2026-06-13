import type { ProgressMap, StoredAppData, TestResult, WordProgress } from "../types";

const STORAGE_KEY = "spelling-garden-progress-v1";

export const emptyProgress = (): WordProgress => ({
  correctCount: 0,
  consecutiveCorrect: 0,
  mistakes: 0,
  lastPracticed: null,
  status: "new"
});

export const defaultData = (): StoredAppData => ({
  progress: {},
  latestTest: null,
  practiceDates: [],
  dailyCompleted: {}
});

export const loadData = (): StoredAppData => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultData();
    return { ...defaultData(), ...JSON.parse(raw) } as StoredAppData;
  } catch {
    return defaultData();
  }
};

export const saveData = (data: StoredAppData) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const localDateKey = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export const recordAnswer = (
  progress: ProgressMap,
  wordId: string,
  correct: boolean,
  fromTest = false
): ProgressMap => {
  const current = progress[wordId] ?? emptyProgress();
  const nextCorrect = current.correctCount + (correct ? 1 : 0);
  const nextStreak = correct ? current.consecutiveCorrect + 1 : 0;
  let status = current.status;

  if (correct && fromTest) status = "testReady";
  else if (correct && nextStreak >= 3) status = "mastered";
  else if (correct && nextStreak >= 2) status = "almost";
  else if (correct) status = "learning";
  else if (status === "new") status = "learning";

  return {
    ...progress,
    [wordId]: {
      correctCount: nextCorrect,
      consecutiveCorrect: nextStreak,
      mistakes: current.mistakes + (correct ? 0 : 1),
      lastPracticed: new Date().toISOString(),
      status
    }
  };
};

export const calculateStreak = (practiceDates: string[]) => {
  const unique = new Set(practiceDates);
  let streak = 0;
  const cursor = new Date();
  if (!unique.has(localDateKey(cursor))) cursor.setDate(cursor.getDate() - 1);

  while (unique.has(localDateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
};

export const latestScoreText = (result: TestResult | null) =>
  result ? `${result.score}/${result.total}` : "ยังไม่มีผลสอบ";
