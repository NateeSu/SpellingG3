export const canSpeak = () => "speechSynthesis" in window;

export const speakWord = (word: string, slow = false) => {
  if (!canSpeak()) return false;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(word);
  const voices = window.speechSynthesis.getVoices();
  utterance.voice =
    voices.find((voice) => voice.lang === "en-US") ??
    voices.find((voice) => voice.lang.startsWith("en")) ??
    null;
  utterance.lang = "en-US";
  utterance.rate = slow ? 0.62 : 0.88;
  utterance.pitch = 1.05;
  window.speechSynthesis.speak(utterance);
  return true;
};
