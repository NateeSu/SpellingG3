import { useState } from "preact/hooks";
import { AudioButton } from "../components/AudioButton";
import { PageHeader } from "../components/PageHeader";
import { getChapterWords, words } from "../data/words";
import type { ProgressMap, TestAnswer, TestResult, Word } from "../types";
import { normalized, shuffle } from "../utils/game";

interface TestPageProps {
  progress: ProgressMap;
  onAnswer: (wordId: string, correct: boolean) => void;
  onSaveTest: (result: TestResult) => void;
  onPracticeMissed: (items: Word[]) => void;
  onBack: () => void;
}

type TestKind = "chapter" | "all" | "tricky";

export function TestPage({
  progress,
  onAnswer,
  onSaveTest,
  onPracticeMissed,
  onBack
}: TestPageProps) {
  const [kind, setKind] = useState<TestKind>("chapter");
  const [chapter, setChapter] = useState(1);
  const [testWords, setTestWords] = useState<Word[]>([]);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [answers, setAnswers] = useState<TestAnswer[]>([]);
  const [result, setResult] = useState<TestResult | null>(null);

  const trickyWords = words
    .filter((word) => (progress[word.id]?.mistakes ?? 0) > 0)
    .sort(
      (a, b) => (progress[b.id]?.mistakes ?? 0) - (progress[a.id]?.mistakes ?? 0)
    );

  const start = () => {
    const selected =
      kind === "chapter"
        ? getChapterWords(chapter)
        : kind === "tricky"
          ? trickyWords
          : words;
    setTestWords(shuffle(selected));
    setIndex(0);
    setAnswer("");
    setAnswers([]);
    setResult(null);
  };

  const submit = () => {
    const current = testWords[index];
    const correct = normalized(answer) === normalized(current.word);
    const nextAnswers = [...answers, { wordId: current.id, answer, correct }];
    onAnswer(current.id, correct);

    if (index === testWords.length - 1) {
      const finalResult: TestResult = {
        date: new Date().toISOString(),
        score: nextAnswers.filter((item) => item.correct).length,
        total: testWords.length,
        answers: nextAnswers
      };
      setAnswers(nextAnswers);
      setResult(finalResult);
      onSaveTest(finalResult);
    } else {
      setAnswers(nextAnswers);
      setIndex((value) => value + 1);
      setAnswer("");
    }
  };

  if (result) {
    const missed = result.answers
      .filter((item) => !item.correct)
      .map((item) => words.find((word) => word.id === item.wordId)!)
      .filter(Boolean);
    const percent = Math.round((result.score / result.total) * 100);
    return (
      <div class="page-wrap narrow">
        <PageHeader eyebrow="สอบเสร็จแล้ว" title="คะแนนของหนู" onBack={onBack} />
        <section class="result-card">
          <div class="score-ring" style={{ "--score": `${percent * 3.6}deg` }}>
            <div><strong>{result.score}/{result.total}</strong><small>{percent}%</small></div>
          </div>
          <h2>{percent >= 80 ? "พร้อมสอบแล้ว! ⭐" : "ทำได้ดีขึ้นแล้ว 🌱"}</h2>
          <p>
            {missed.length
              ? `เหลืออีก ${missed.length} คำที่ฝึกเพิ่มแล้วจะเก่งขึ้นแน่นอน`
              : "ยอดเยี่ยมมาก หนูสะกดถูกทุกคำเลย"}
          </p>
          <div class="result-summary">
            <div class="correct-list">
              <strong>คำที่สะกดถูก</strong>
              <p>{result.answers.filter((item) => item.correct).map((item) =>
                words.find((word) => word.id === item.wordId)?.word
              ).join(", ") || "—"}</p>
            </div>
            <div class="missed-list">
              <strong>คำที่ต้องฝึกเพิ่ม</strong>
              <p>{missed.map((word) => word.word).join(", ") || "ไม่มี เก่งมาก!"}</p>
            </div>
          </div>
          <div class="game-actions centered">
            {missed.length > 0 && (
              <button class="button yellow" type="button" onClick={() => onPracticeMissed(missed)}>
                ฝึกคำที่ยังไม่ถูกอีกครั้ง
              </button>
            )}
            <button
              class="button secondary"
              type="button"
              onClick={() => {
                setTestWords([]);
                setResult(null);
              }}
            >
              เลือกข้อสอบใหม่
            </button>
          </div>
        </section>
      </div>
    );
  }

  if (testWords.length) {
    const current = testWords[index];
    return (
      <div class="page-wrap narrow">
        <PageHeader
          eyebrow={`ข้อ ${index + 1} จาก ${testWords.length}`}
          title="สอบจำลอง"
          description="ตั้งใจฟัง แล้วพิมพ์คำที่ได้ยิน"
          onBack={() => setTestWords([])}
        />
        <div class="test-progress"><span style={{ width: `${(index / testWords.length) * 100}%` }} /></div>
        <section class="test-card-main">
          <div class="test-speaker" aria-hidden="true">🔊</div>
          <h2>ฟังคำศัพท์</h2>
          <p>ไม่มีคำใบ้ เหมือนการเขียนตามคำบอกจริง</p>
          <AudioButton word={current.word} />
          <label class="spell-input">
            <span>คำตอบของหนู</span>
            <input
              autofocus
              type="text"
              lang="en"
              autocomplete="off"
              spellcheck={false}
              value={answer}
              onInput={(event) => setAnswer(event.currentTarget.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && answer.trim()) submit();
              }}
            />
          </label>
          <div class="game-actions centered">
            <AudioButton word={current.word} replay compact />
            <button class="button primary" type="button" disabled={!answer.trim()} onClick={submit}>
              {index === testWords.length - 1 ? "ส่งข้อสุดท้าย" : "ส่งคำตอบ"}
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div class="page-wrap narrow">
      <PageHeader
        eyebrow="เตรียมตัวให้พร้อม"
        title="สอบจำลอง"
        description="เลือกรูปแบบข้อสอบ แล้วฟังคำศัพท์ทีละคำ"
        onBack={onBack}
      />
      <section class="test-setup">
        <div class="test-note">
          <span aria-hidden="true">🎧</span>
          <p><strong>ก่อนเริ่มสอบ</strong><br />เปิดเสียงอุปกรณ์และหาที่เงียบ ๆ หนูสามารถกดฟังซ้ำได้</p>
        </div>
        <h2>เลือกชุดคำศัพท์</h2>
        <div class="test-options">
          <button class={kind === "chapter" ? "active" : ""} type="button" onClick={() => setKind("chapter")}>
            <span>📗</span><strong>สอบหนึ่ง Chapter</strong><small>10 คำ ใช้เวลาประมาณ 5 นาที</small>
          </button>
          <button class={kind === "all" ? "active" : ""} type="button" onClick={() => setKind("all")}>
            <span>📚</span><strong>สอบทุก Chapter</strong><small>ครบทั้ง 90 คำ</small>
          </button>
          <button
            class={kind === "tricky" ? "active" : ""}
            type="button"
            disabled={!trickyWords.length}
            onClick={() => setKind("tricky")}
          >
            <span>🌱</span><strong>สอบคำที่ต้องฝึกเพิ่ม</strong>
            <small>{trickyWords.length ? `${trickyWords.length} คำ` : "ยังไม่มีคำในชุดนี้"}</small>
          </button>
        </div>
        {kind === "chapter" && (
          <label class="chapter-select">
            <span>เลือก Chapter</span>
            <select value={chapter} onChange={(event) => setChapter(Number(event.currentTarget.value))}>
              {Array.from({ length: 9 }, (_, index) => (
                <option value={index + 1}>Chapter {index + 1}</option>
              ))}
            </select>
          </label>
        )}
        <button class="button primary big full" type="button" onClick={start}>
          เริ่มสอบ ▶
        </button>
      </section>
    </div>
  );
}
