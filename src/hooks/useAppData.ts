import { useEffect, useMemo, useState } from "preact/hooks";
import { words } from "../data/words";
import type { StoredAppData, TestResult } from "../types";
import { loadData, localDateKey, recordAnswer, saveData } from "../utils/progress";
import { shuffle } from "../utils/game";

export const useAppData = () => {
  const [data, setData] = useState<StoredAppData>(loadData);

  useEffect(() => {
    saveData(data);
  }, [data]);

  const recordPractice = (wordId: string, correct: boolean, fromTest = false) => {
    setData((current) => {
      const today = localDateKey();
      return {
        ...current,
        progress: recordAnswer(current.progress, wordId, correct, fromTest),
        practiceDates: current.practiceDates.includes(today)
          ? current.practiceDates
          : [...current.practiceDates, today]
      };
    });
  };

  const saveTest = (result: TestResult) => {
    setData((current) => ({ ...current, latestTest: result }));
  };

  const markDailyWord = (wordId: string) => {
    setData((current) => {
      const today = localDateKey();
      const completed = current.dailyCompleted[today] ?? [];
      if (completed.includes(wordId)) return current;
      return {
        ...current,
        dailyCompleted: {
          ...current.dailyCompleted,
          [today]: [...completed, wordId]
        }
      };
    });
  };

  const dailyWords = useMemo(() => {
    const today = localDateKey();
    const tricky = words
      .filter((word) => (data.progress[word.id]?.mistakes ?? 0) > 0)
      .sort(
        (a, b) =>
          (data.progress[b.id]?.mistakes ?? 0) - (data.progress[a.id]?.mistakes ?? 0)
      )
      .slice(0, 4);
    const old = words
      .filter((word) => data.progress[word.id]?.lastPracticed)
      .sort((a, b) =>
        (data.progress[a.id]?.lastPracticed ?? "").localeCompare(
          data.progress[b.id]?.lastPracticed ?? ""
        )
      )
      .slice(0, 3);
    const fresh = shuffle(words.filter((word) => !data.progress[word.id])).slice(0, 10);
    const selected = [...tricky, ...old, ...fresh].filter(
      (word, index, list) => list.findIndex((item) => item.id === word.id) === index
    );

    // Rotate the fallback order by date while keeping today's mission stable.
    const offset = Number(today.replaceAll("-", "")) % words.length;
    const rotated = [...words.slice(offset), ...words.slice(0, offset)];
    return [...selected, ...rotated]
      .filter((word, index, list) => list.findIndex((item) => item.id === word.id) === index)
      .slice(0, 10);
  }, [data.progress]);

  return { data, recordPractice, saveTest, markDailyWord, dailyWords };
};
