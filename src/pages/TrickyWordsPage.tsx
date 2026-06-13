import { PageHeader } from "../components/PageHeader";
import { words } from "../data/words";
import type { ProgressMap, Word } from "../types";

interface TrickyWordsPageProps {
  progress: ProgressMap;
  onPractice: (items: Word[]) => void;
}

export function TrickyWordsPage({ progress, onPractice }: TrickyWordsPageProps) {
  const tricky = words
    .filter((word) => (progress[word.id]?.mistakes ?? 0) > 0)
    .sort(
      (a, b) => (progress[b.id]?.mistakes ?? 0) - (progress[a.id]?.mistakes ?? 0)
    );

  return (
    <div class="page-wrap">
      <PageHeader
        eyebrow="ทบทวนแล้วจะเก่งขึ้น"
        title="คำที่ต้องฝึกเพิ่ม"
        description="คำที่เคยสะกดคลาดเคลื่อนจะมาอยู่ตรงนี้ เมื่อตอบถูกต่อเนื่อง 3 ครั้ง ใบไม้จะเติบโตเต็มที่"
      />
      {!tricky.length ? (
        <section class="empty-state">
          <span aria-hidden="true">🌻</span>
          <h2>ยังไม่มีคำที่ต้องฝึกเพิ่ม</h2>
          <p>เริ่มฝึกหรือสอบจำลอง แล้วคำที่ควรทบทวนจะมาอยู่ที่นี่</p>
        </section>
      ) : (
        <>
          <div class="tricky-list">
            {tricky.map((word) => {
              const item = progress[word.id];
              const recovered = Math.min(item.consecutiveCorrect, 3);
              return (
                <article class="tricky-card">
                  <div class="tricky-word">
                    <span aria-hidden="true">{recovered >= 3 ? "🌿" : recovered >= 1 ? "🌱" : "🪴"}</span>
                    <div><strong>{word.word}</strong><small>{word.thaiMeaning}</small></div>
                  </div>
                  <div class="tricky-meta">
                    <span>ควรทบทวน {item.mistakes} ครั้ง</span>
                    <span>ตอบถูกต่อเนื่อง {recovered}/3</span>
                  </div>
                  <button class="button secondary compact" type="button" onClick={() => onPractice([word])}>
                    ฝึกคำนี้
                  </button>
                </article>
              );
            })}
          </div>
          <button class="button primary big center-button" type="button" onClick={() => onPractice(tricky)}>
            ฝึกคำทั้งหมด ({tricky.length} คำ)
          </button>
        </>
      )}
    </div>
  );
}
