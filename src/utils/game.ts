export const shuffle = <T,>(items: T[]): T[] => {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

export const normalized = (value: string) =>
  value.trim().toLocaleLowerCase().replace(/\s+/g, " ");

export const createMissingPattern = (word: string) => {
  const letters = [...word];
  const candidates = letters
    .map((letter, index) => ({ letter, index }))
    .filter(({ letter }) => letter !== " ");
  const hideCount = word.length <= 4 ? 1 : word.length <= 7 ? 2 : word.length <= 10 ? 3 : 4;
  const hidden = new Set(shuffle(candidates).slice(0, hideCount).map(({ index }) => index));
  return {
    hidden: [...hidden].sort((a, b) => a - b),
    display: letters.map((letter, index) => (hidden.has(index) ? "_" : letter)).join("")
  };
};

export const letterComparison = (answer: string, correct: string) => {
  const max = Math.max(answer.length, correct.length);
  return Array.from({ length: max }, (_, index) => ({
    letter: answer[index] ?? "·",
    correct: answer[index]?.toLowerCase() === correct[index]?.toLowerCase()
  }));
};
