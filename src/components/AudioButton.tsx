import { useState } from "preact/hooks";
import { canSpeak, speakWord } from "../utils/speech";

interface AudioButtonProps {
  word: string;
  slow?: boolean;
  replay?: boolean;
  compact?: boolean;
}

export function AudioButton({ word, slow = false, replay = false, compact = false }: AudioButtonProps) {
  const [unsupported, setUnsupported] = useState(false);

  const play = () => {
    if (!canSpeak()) {
      setUnsupported(true);
      return;
    }
    speakWord(word, slow);
  };

  return (
    <span class="audio-wrap">
      <button class={`button audio-button ${compact ? "compact" : ""}`} type="button" onClick={play}>
        <span aria-hidden="true">{slow ? "🐢" : "🔊"}</span>
        {replay ? "ฟังอีกครั้ง" : slow ? "ฟังช้า ๆ" : "ฟังเสียง"}
      </button>
      {unsupported && (
        <small class="audio-error" role="status">
          อุปกรณ์นี้ไม่รองรับเสียงอ่านอัตโนมัติ
        </small>
      )}
    </span>
  );
}
