import { words } from "../data/words";
import type { StoredAppData, Word } from "../types";
import { calculateStreak, localDateKey } from "../utils/progress";

interface HomePageProps {
  data: StoredAppData;
  dailyWords: Word[];
  onStart: () => void;
  onDaily: () => void;
  onTest: () => void;
  onDashboard: () => void;
}

export function HomePage({
  data,
  dailyWords,
  onStart,
  onDaily,
  onTest,
  onDashboard
}: HomePageProps) {
  const practiced = Object.keys(data.progress).length;
  const mastered = Object.values(data.progress).filter((item) =>
    ["mastered", "testReady"].includes(item.status)
  ).length;
  const dailyDone = (data.dailyCompleted[localDateKey()] ?? []).filter((id) =>
    dailyWords.some((word) => word.id === id)
  ).length;
  const streak = calculateStreak(data.practiceDates);

  return (
    <div class="home-page">
      <section class="hero-card">
        <div class="hero-copy">
          <p class="eyebrow">สำหรับนักเรียน ป.3</p>
          <h1>มาปลูกคำศัพท์<br /><span>ให้จำแม่นกัน!</span></h1>
          <p class="hero-description">
            ฟังเสียง เรียนความหมาย แล้วฝึกสะกดทีละคำ
            พร้อมรับดาวเมื่อหนูเก่งขึ้น
          </p>
          <button class="button primary big" type="button" onClick={onStart}>
            <span aria-hidden="true">▶</span> เริ่มฝึกคำศัพท์
          </button>
        </div>
        <div class="hero-scene" aria-hidden="true">
          <span class="sun">☀</span>
          <span class="cloud cloud-one">☁</span>
          <span class="cloud cloud-two">☁</span>
          <div class="mascot">
            <span class="mascot-leaf">🌿</span>
            <span class="mascot-face">•ᴗ•</span>
          </div>
          <span class="flower flower-one">🌼</span>
          <span class="flower flower-two">🌷</span>
          <div class="soil"></div>
        </div>
      </section>

      <section class="daily-card">
        <div class="daily-icon" aria-hidden="true">🎯</div>
        <div class="daily-copy">
          <p class="eyebrow">ภารกิจวันนี้</p>
          <h2>ฝึกสั้น ๆ วันละ 10 คำ</h2>
          <div class="progress-line">
            <span style={{ width: `${(dailyDone / 10) * 100}%` }} />
          </div>
          <p>วันนี้ฝึกแล้ว <strong>{dailyDone}/10 คำ</strong></p>
        </div>
        <button class="button yellow" type="button" onClick={onDaily}>
          {dailyDone ? "ฝึกต่อ" : "เริ่มภารกิจ"}
        </button>
      </section>

      <section class="quick-grid" aria-label="เมนูด่วน">
        <button class="quick-card test-card" type="button" onClick={onTest}>
          <span class="quick-icon" aria-hidden="true">✏️</span>
          <span><strong>สอบจำลอง</strong><small>ลองเหมือนสอบจริง</small></span>
          <span aria-hidden="true">›</span>
        </button>
        <button class="quick-card dashboard-card" type="button" onClick={onDashboard}>
          <span class="quick-icon" aria-hidden="true">📈</span>
          <span><strong>สรุปผลการฝึก</strong><small>ดูว่าหนูเก่งขึ้นแค่ไหน</small></span>
          <span aria-hidden="true">›</span>
        </button>
      </section>

      <section class="mini-stats">
        <article><span>🌱</span><strong>{practiced}</strong><small>ฝึกแล้ว จาก {words.length} คำ</small></article>
        <article><span>⭐</span><strong>{mastered}</strong><small>คำที่จำได้แล้ว</small></article>
        <article><span>🔥</span><strong>{streak}</strong><small>วันฝึกต่อเนื่อง</small></article>
      </section>
    </div>
  );
}
