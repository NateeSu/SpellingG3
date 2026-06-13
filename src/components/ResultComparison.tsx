import { letterComparison } from "../utils/game";

interface ResultComparisonProps {
  answer: string;
  correct: string;
}

export function ResultComparison({ answer, correct }: ResultComparisonProps) {
  return (
    <div class="comparison">
      <p>คำตอบของหนู</p>
      <div class="letter-result" aria-label={`คำตอบ ${answer}`}>
        {letterComparison(answer, correct).map((item, index) => (
          <span class={item.correct ? "right" : "needs-work"} key={`${item.letter}-${index}`}>
            {item.letter}
          </span>
        ))}
      </div>
      <p>คำที่ถูกต้อง: <strong>{correct}</strong></p>
      <small>เกือบถูกแล้ว ลองสังเกตตัวอักษรสีส้มนะ</small>
    </div>
  );
}
