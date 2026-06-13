import { useEffect, useState } from "preact/hooks";
import { AudioButton } from "../components/AudioButton";
import { PageHeader } from "../components/PageHeader";
import type { ProgressMap, Word } from "../types";

interface LearnPageProps {
  chapter: number;
  items: Word[];
  progress: ProgressMap;
  onBack: () => void;
  onPractice: (items: Word[]) => void;
}

export function LearnPage({ chapter, items, progress, onBack, onPractice }: LearnPageProps) {
  const [index, setIndex] = useState(0);
  const current = items[index];

  useEffect(() => setIndex(0), [chapter]);

  const next = () => {
    if (index === items.length - 1) onPractice(items);
    else setIndex((value) => value + 1);
  };

  return (
    <div class="page-wrap narrow">
      <PageHeader
        eyebrow={`Chapter ${chapter} · คำที่ ${index + 1} จาก ${items.length}`}
        title="เรียนคำใหม่"
        description="ดูคำ ฟังเสียง และอ่านตัวอย่างก่อนเริ่มฝึก"
        onBack={onBack}
      />
      <div class="step-dots" aria-label={`คำที่ ${index + 1} จาก ${items.length}`}>
        {items.map((item, itemIndex) => (
          <span
            class={`${itemIndex === index ? "current" : ""} ${
              progress[item.id] ? "seen" : ""
            }`}
          />
        ))}
      </div>
      <section class="learn-card">
        <div class="leaf-corner" aria-hidden="true">🌿</div>
        <p class="word-label">คำศัพท์ภาษาอังกฤษ</p>
        <h2>{current.word}</h2>
        <p class="thai-meaning">{current.thaiMeaning}</p>
        <div class="chunks" aria-label={`แบ่งคำ ${current.chunks.join(" ")}`}>
          {current.chunks.map((chunk) => <span>{chunk}</span>)}
        </div>
        <div class="audio-row">
          <AudioButton word={current.word} />
          <AudioButton word={current.word} slow />
        </div>
        <div class="example-box">
          <span aria-hidden="true">💬</span>
          <div>
            <p>{current.exampleSentence}</p>
            <small>{current.exampleThaiMeaning}</small>
          </div>
        </div>
      </section>
      <div class="learn-actions">
        <button
          class="button secondary"
          type="button"
          disabled={index === 0}
          onClick={() => setIndex((value) => Math.max(0, value - 1))}
        >
          ย้อนคำก่อนหน้า
        </button>
        <button class="button primary" type="button" onClick={next}>
          {index === items.length - 1 ? "ไปฝึกสะกดคำ" : "จำแล้ว ไปต่อ"} →
        </button>
      </div>
    </div>
  );
}
