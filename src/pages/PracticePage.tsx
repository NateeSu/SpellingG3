import { useEffect, useMemo, useState } from "preact/hooks";
import { AudioButton } from "../components/AudioButton";
import { PageHeader } from "../components/PageHeader";
import { ResultComparison } from "../components/ResultComparison";
import type { PracticeMode, ProgressMap, Word } from "../types";
import { createMissingPattern, normalized, shuffle } from "../utils/game";

interface PracticePageProps {
  items: Word[];
  initialMode: PracticeMode;
  progress: ProgressMap;
  dailyIds: Set<string>;
  onAnswer: (wordId: string, correct: boolean) => void;
  onBack: () => void;
}

const modeInfo: Record<PracticeMode, { label: string; icon: string; hint: string }> = {
  build: { label: "ต่อคำให้ถูก", icon: "🧩", hint: "แตะตัวอักษรตามลำดับ" },
  missing: { label: "เติมตัวที่หาย", icon: "🔎", hint: "พิมพ์คำให้ครบทุกตัว" },
  listen: { label: "ฟังแล้วเขียน", icon: "🎧", hint: "ฟังเสียงแล้วพิมพ์โดยไม่ดูคำใบ้" }
};

export function PracticePage({
  items,
  initialMode,
  progress,
  dailyIds,
  onAnswer,
  onBack
}: PracticePageProps) {
  const [mode, setMode] = useState<PracticeMode>(initialMode);
  const [index, setIndex] = useState(0);
  const [round, setRound] = useState(0);
  const current = items[index];
  const mastered = items.filter((word) =>
    ["mastered", "testReady"].includes(progress[word.id]?.status)
  ).length;
  const dailySet = items.every((item) => dailyIds.has(item.id));

  useEffect(() => {
    setMode(initialMode);
    setIndex(0);
    setRound((value) => value + 1);
  }, [items, initialMode]);

  const next = () => {
    setIndex((value) => (value + 1) % items.length);
    setRound((value) => value + 1);
  };

  return (
    <div class="page-wrap narrow">
      <PageHeader
        eyebrow={dailySet ? "🎯 ภารกิจวันนี้" : `ฝึกคำชุดนี้ · ${index + 1}/${items.length}`}
        title="ฝึกสะกดคำ"
        description={`${modeInfo[mode].hint} · จำได้แล้ว ${mastered}/${items.length} คำ`}
        onBack={onBack}
      />
      <div class="mode-tabs" role="tablist" aria-label="เลือกแบบฝึก">
        {(Object.keys(modeInfo) as PracticeMode[]).map((key) => (
          <button
            type="button"
            role="tab"
            aria-selected={mode === key}
            class={mode === key ? "active" : ""}
            onClick={() => {
              setMode(key);
              setRound((value) => value + 1);
            }}
          >
            <span aria-hidden="true">{modeInfo[key].icon}</span>
            {modeInfo[key].label}
          </button>
        ))}
      </div>
      <div class="practice-progress">
        <span style={{ width: `${((index + 1) / items.length) * 100}%` }} />
      </div>

      {mode === "build" && (
        <BuildWord key={`${current.id}-${round}`} word={current} onAnswer={onAnswer} onNext={next} />
      )}
      {mode === "missing" && (
        <MissingLetters key={`${current.id}-${round}`} word={current} onAnswer={onAnswer} onNext={next} />
      )}
      {mode === "listen" && (
        <ListenSpell key={`${current.id}-${round}`} word={current} onAnswer={onAnswer} onNext={next} />
      )}
    </div>
  );
}

interface GameProps {
  word: Word;
  onAnswer: (wordId: string, correct: boolean) => void;
  onNext: () => void;
}

function BuildWord({ word, onAnswer, onNext }: GameProps) {
  const tiles = useMemo(
    () =>
      shuffle(
        [...word.word.replaceAll(" ", "")].map((letter, index) => ({
          id: `${index}-${letter}`,
          letter
        }))
      ),
    [word]
  );
  const [selected, setSelected] = useState<{ id: string; letter: string }[]>([]);
  const [result, setResult] = useState<"correct" | "retry" | null>(null);
  const answer = selected.map((item) => item.letter).join("");

  const check = () => {
    const correct = answer === word.word.replaceAll(" ", "");
    setResult(correct ? "correct" : "retry");
    onAnswer(word.id, correct);
  };

  return (
    <section class="game-card">
      <div class="game-prompt">
        <AudioButton word={word.word} />
        <p>ฟังแล้วต่อคำให้ถูกต้อง</p>
        <small>{word.thaiMeaning}</small>
      </div>
      <div class={`answer-slots ${result ?? ""}`}>
        {[...word.word.replaceAll(" ", "")].map((_, index) => (
          <span>{selected[index]?.letter ?? ""}</span>
        ))}
      </div>
      <div class="letter-bank">
        {tiles.map((tile) => {
          const used = selected.some((item) => item.id === tile.id);
          return (
            <button
              type="button"
              disabled={used || result === "correct"}
              onClick={() => setSelected((value) => [...value, tile])}
            >
              {tile.letter}
            </button>
          );
        })}
      </div>
      {result === "retry" && <p class="gentle-feedback">ใกล้แล้ว ลองจัดตัวอักษรอีกครั้งนะ</p>}
      {result === "correct" && <p class="success-feedback">⭐ เก่งมาก! ต่อคำได้ถูกต้องแล้ว</p>}
      <div class="game-actions">
        <button
          class="button secondary"
          type="button"
          onClick={() => {
            setSelected([]);
            setResult(null);
          }}
        >
          ↻ เริ่มใหม่
        </button>
        {result === "correct" ? (
          <button class="button primary" type="button" onClick={onNext}>คำต่อไป →</button>
        ) : (
          <button class="button primary" type="button" disabled={!selected.length} onClick={check}>
            ตรวจคำตอบ
          </button>
        )}
      </div>
    </section>
  );
}

function MissingLetters({ word, onAnswer, onNext }: GameProps) {
  const pattern = useMemo(() => createMissingPattern(word.word), [word]);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [result, setResult] = useState<"correct" | "retry" | null>(null);
  const letters = [...word.word];

  const check = () => {
    const complete = letters
      .map((letter, index) => (pattern.hidden.includes(index) ? answers[index] ?? "" : letter))
      .join("");
    const correct = normalized(complete) === normalized(word.word);
    setResult(correct ? "correct" : "retry");
    onAnswer(word.id, correct);
  };

  return (
    <section class="game-card">
      <div class="game-prompt">
        <AudioButton word={word.word} />
        <p>ตัวอักษรบางตัวซ่อนอยู่ เติมให้ครบเลย</p>
        <small>{word.thaiMeaning}</small>
      </div>
      <div class="missing-word" aria-label={`รูปแบบคำ ${pattern.display}`}>
        {letters.map((letter, index) =>
          pattern.hidden.includes(index) ? (
            <input
              aria-label={`ตัวอักษรที่หายตำแหน่ง ${index + 1}`}
              maxlength={1}
              value={answers[index] ?? ""}
              disabled={result === "correct"}
              onInput={(event) => {
                const input = event.currentTarget;
                const value = input.value.replace(/[^a-z]/gi, "").toLowerCase();
                setAnswers((current) => ({ ...current, [index]: value }));
                if (value) {
                  const inputs = [...input.parentElement!.querySelectorAll("input")];
                  const nextInput = inputs[inputs.indexOf(input) + 1];
                  nextInput?.focus();
                }
              }}
            />
          ) : letter === " " ? (
            <span class="word-space" />
          ) : (
            <span>{letter}</span>
          )
        )}
      </div>
      {result === "retry" && <p class="gentle-feedback">เกือบถูกแล้ว ลองฟังและดูตำแหน่งอีกครั้งนะ</p>}
      {result === "correct" && <p class="success-feedback">⭐ เยี่ยมมาก! เติมครบทุกตัวแล้ว</p>}
      <div class="game-actions">
        <AudioButton word={word.word} replay compact />
        {result === "correct" ? (
          <button class="button primary" type="button" onClick={onNext}>คำต่อไป →</button>
        ) : (
          <button
            class="button primary"
            type="button"
            disabled={Object.keys(answers).length < pattern.hidden.length}
            onClick={check}
          >
            ตรวจคำตอบ
          </button>
        )}
      </div>
    </section>
  );
}

function ListenSpell({ word, onAnswer, onNext }: GameProps) {
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState<"correct" | "retry" | null>(null);

  const check = () => {
    const correct = normalized(answer) === normalized(word.word);
    setResult(correct ? "correct" : "retry");
    onAnswer(word.id, correct);
  };

  return (
    <section class="game-card listen-card">
      <div class="headphones" aria-hidden="true">🎧</div>
      <h2>ฟังให้ดี แล้วเขียนคำที่ได้ยิน</h2>
      <p>ครั้งแรกจะไม่มีคำใบ้ เหมือนตอนสอบจริง</p>
      <AudioButton word={word.word} />
      <label class="spell-input">
        <span>พิมพ์คำตอบตรงนี้</span>
        <input
          type="text"
          lang="en"
          autocomplete="off"
          autocapitalize="off"
          spellcheck={false}
          value={answer}
          disabled={result === "correct"}
          onInput={(event) => setAnswer(event.currentTarget.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && answer.trim() && result !== "correct") check();
          }}
        />
      </label>
      {result === "retry" && <ResultComparison answer={answer} correct={word.word} />}
      {result === "correct" && <p class="success-feedback large">⭐ เก่งมาก! หนูฟังและสะกดได้ถูกต้อง</p>}
      <div class="game-actions centered">
        {result === "correct" ? (
          <button class="button primary" type="button" onClick={onNext}>คำต่อไป →</button>
        ) : (
          <>
            <AudioButton word={word.word} replay compact />
            <button class="button primary" type="button" disabled={!answer.trim()} onClick={check}>
              ส่งคำตอบ
            </button>
          </>
        )}
      </div>
    </section>
  );
}
