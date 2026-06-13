import { useState } from "preact/hooks";
import { Layout } from "./components/Layout";
import { words, getChapterWords } from "./data/words";
import { useAppData } from "./hooks/useAppData";
import { ChapterPage } from "./pages/ChapterPage";
import { DashboardPage } from "./pages/DashboardPage";
import { HomePage } from "./pages/HomePage";
import { LearnPage } from "./pages/LearnPage";
import { PracticePage } from "./pages/PracticePage";
import { TestPage } from "./pages/TestPage";
import { TrickyWordsPage } from "./pages/TrickyWordsPage";
import type { Page, PracticeMode, Word } from "./types";

export function App() {
  const [page, setPage] = useState<Page>("home");
  const [selectedChapter, setSelectedChapter] = useState(1);
  const [practiceWords, setPracticeWords] = useState<Word[]>(getChapterWords(1));
  const [practiceMode, setPracticeMode] = useState<PracticeMode>("build");
  const { data, recordPractice, saveTest, markDailyWord, dailyWords } = useAppData();

  const openChapter = (chapter: number) => {
    setSelectedChapter(chapter);
    setPracticeWords(getChapterWords(chapter));
    setPage("learn");
  };

  const openPractice = (items: Word[], mode: PracticeMode = "build") => {
    setPracticeWords(items.length ? items : words.slice(0, 10));
    setPracticeMode(mode);
    setPage("practice");
  };

  return (
    <Layout page={page} onNavigate={setPage}>
      {page === "home" && (
        <HomePage
          data={data}
          dailyWords={dailyWords}
          onStart={() => setPage("chapters")}
          onDaily={() => openPractice(dailyWords, "listen")}
          onTest={() => setPage("test")}
          onDashboard={() => setPage("dashboard")}
        />
      )}
      {page === "chapters" && (
        <ChapterPage progress={data.progress} onSelect={openChapter} />
      )}
      {page === "learn" && (
        <LearnPage
          chapter={selectedChapter}
          items={getChapterWords(selectedChapter)}
          progress={data.progress}
          onBack={() => setPage("chapters")}
          onPractice={(items) => openPractice(items, "build")}
        />
      )}
      {page === "practice" && (
        <PracticePage
          items={practiceWords}
          initialMode={practiceMode}
          progress={data.progress}
          dailyIds={new Set(dailyWords.map((item) => item.id))}
          onAnswer={(wordId, correct) => {
            recordPractice(wordId, correct);
            if (dailyWords.some((word) => word.id === wordId)) markDailyWord(wordId);
          }}
          onBack={() => setPage("chapters")}
        />
      )}
      {page === "test" && (
        <TestPage
          progress={data.progress}
          onAnswer={(wordId, correct) => recordPractice(wordId, correct, true)}
          onSaveTest={saveTest}
          onPracticeMissed={(items) => openPractice(items, "listen")}
          onBack={() => setPage("home")}
        />
      )}
      {page === "tricky" && (
        <TrickyWordsPage
          progress={data.progress}
          onPractice={(items) => openPractice(items, "listen")}
        />
      )}
      {page === "dashboard" && <DashboardPage data={data} dailyWords={dailyWords} />}
    </Layout>
  );
}
