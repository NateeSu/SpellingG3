import { PageHeader } from "../components/PageHeader";
import { getChapterWords, words } from "../data/words";
import type { StoredAppData, Word } from "../types";
import { calculateStreak, latestScoreText, localDateKey } from "../utils/progress";

interface DashboardPageProps {
  data: StoredAppData;
  dailyWords: Word[];
}

export function DashboardPage({ data, dailyWords }: DashboardPageProps) {
  const values = Object.values(data.progress);
  const practiced = values.length;
  const mastered = values.filter((item) => ["mastered", "testReady"].includes(item.status)).length;
  const testReady = values.filter((item) => item.status === "testReady").length;
  const streak = calculateStreak(data.practiceDates);
  const difficult = words
    .filter((word) => (data.progress[word.id]?.mistakes ?? 0) > 0)
    .sort(
      (a, b) =>
        (data.progress[b.id]?.mistakes ?? 0) - (data.progress[a.id]?.mistakes ?? 0)
    )
    .slice(0, 5);
  const dailyDone = (data.dailyCompleted[localDateKey()] ?? []).filter((id) =>
    dailyWords.some((word) => word.id === id)
  ).length;
  const chapterStats = Array.from({ length: 9 }, (_, index) => {
    const chapter = index + 1;
    const items = getChapterWords(chapter);
    const masteredCount = items.filter((word) =>
      ["mastered", "testReady"].includes(data.progress[word.id]?.status)
    ).length;
    return { chapter, mastered: masteredCount };
  });

  return (
    <div class="page-wrap">
      <PageHeader
        eyebrow="สำหรับคุณพ่อคุณแม่"
        title="สรุปผลการฝึก"
        description="ข้อมูลทั้งหมดเก็บไว้ในอุปกรณ์นี้ และอัปเดตทุกครั้งที่เด็กฝึก"
      />
      <section class="dashboard-grid">
        <article class="stat-card green"><span>📚</span><small>คำศัพท์ทั้งหมด</small><strong>90</strong><p>คำ</p></article>
        <article class="stat-card blue"><span>🌱</span><small>ฝึกแล้ว</small><strong>{practiced}</strong><p>คำ</p></article>
        <article class="stat-card yellow"><span>⭐</span><small>จำได้แล้ว</small><strong>{mastered}</strong><p>คำ</p></article>
        <article class="stat-card orange"><span>🏅</span><small>พร้อมสอบ</small><strong>{testReady}</strong><p>คำ</p></article>
      </section>
      <div class="dashboard-columns">
        <section class="panel">
          <div class="panel-title"><div><p class="eyebrow">ภาพรวมแต่ละบท</p><h2>ความก้าวหน้า</h2></div><span>เฉลี่ย {Math.round((mastered / 90) * 100)}%</span></div>
          <div class="chapter-bars">
            {chapterStats.map((item) => (
              <div>
                <span>Chapter {item.chapter}</span>
                <div><i style={{ width: `${item.mastered * 10}%` }} /></div>
                <strong>{item.mastered}/10</strong>
              </div>
            ))}
          </div>
        </section>
        <section class="panel insights">
          <div class="insight-row"><span class="insight-icon">✏️</span><div><small>ผลสอบจำลองล่าสุด</small><strong>{latestScoreText(data.latestTest)}</strong></div></div>
          <div class="insight-row"><span class="insight-icon">🔥</span><div><small>ฝึกต่อเนื่อง</small><strong>{streak} วัน</strong></div></div>
          <div class="insight-row"><span class="insight-icon">🎯</span><div><small>ภารกิจวันนี้</small><strong>{dailyDone}/10 คำ</strong></div></div>
        </section>
      </div>
      <section class="panel difficult-panel">
        <div class="panel-title"><div><p class="eyebrow">ควรช่วยทบทวน</p><h2>คำที่สะกดคลาดเคลื่อนบ่อย</h2></div></div>
        {difficult.length ? (
          <div class="difficulty-table">
            {difficult.map((word, index) => (
              <div>
                <span class="rank">{index + 1}</span>
                <span><strong>{word.word}</strong><small>{word.thaiMeaning}</small></span>
                <span>{data.progress[word.id].mistakes} ครั้ง</span>
              </div>
            ))}
          </div>
        ) : (
          <p class="muted">ยังไม่มีคำที่สะกดคลาดเคลื่อน</p>
        )}
      </section>
    </div>
  );
}
