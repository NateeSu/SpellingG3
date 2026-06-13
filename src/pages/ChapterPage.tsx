import { PageHeader } from "../components/PageHeader";
import { getChapterWords } from "../data/words";
import type { ProgressMap } from "../types";

interface ChapterPageProps {
  progress: ProgressMap;
  onSelect: (chapter: number) => void;
}

const chapterThemes = [
  ["ท่องเที่ยวแสนสนุก", "🐠", "sky"],
  ["แซนด์วิชของฉัน", "🥪", "yellow"],
  ["ความรู้สึกของเรา", "😊", "pink"],
  ["ของใช้ในบ้าน", "🏠", "mint"],
  ["อียิปต์โบราณ", "🏺", "orange"],
  ["ธรรมชาติรอบโลก", "🌋", "blue"],
  ["กีฬาแสนแข็งแรง", "🏅", "lime"],
  ["แรงและการเคลื่อนที่", "🚀", "purple"],
  ["วันหยุดผจญภัย", "🏕️", "peach"]
];

export function ChapterPage({ progress, onSelect }: ChapterPageProps) {
  return (
    <div class="page-wrap">
      <PageHeader
        eyebrow="เลือกเส้นทางของหนู"
        title="เลือก Chapter"
        description="แต่ละบทมีคำศัพท์ 10 คำ เริ่มจากบทที่ชอบได้เลย"
      />
      <div class="chapter-grid">
        {chapterThemes.map(([title, icon, color], index) => {
          const chapter = index + 1;
          const chapterWords = getChapterWords(chapter);
          const mastered = chapterWords.filter((word) =>
            ["mastered", "testReady"].includes(progress[word.id]?.status)
          ).length;
          const ready = chapterWords.filter(
            (word) => progress[word.id]?.status === "testReady"
          ).length;
          return (
            <button
              class={`chapter-card ${color}`}
              type="button"
              onClick={() => onSelect(chapter)}
            >
              <span class="chapter-number">Chapter {chapter}</span>
              <span class="chapter-icon" aria-hidden="true">{icon}</span>
              <strong>{title}</strong>
              <div class="chapter-progress">
                <div><span style={{ width: `${mastered * 10}%` }} /></div>
                <small>จำได้แล้ว {mastered}/10 คำ</small>
              </div>
              <span class="ready-label">
                {mastered === 10 ? "⭐⭐⭐ บทนี้สำเร็จแล้ว" : `พร้อมสอบ ${ready}/10 คำ`}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
