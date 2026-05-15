export function estimateReadingTime(text: string): number {
  const marathiWordsPerMinute = 200;
  const englishWordsPerMinute = 200;

  const marathiChars = (text.match(/[\u0900-\u097F]+/g) || []).join('');
  const englishText = text.replace(/[\u0900-\u097F]+/g, '');

  const marathiWordCount = marathiChars.length / 6;
  const englishWordCount = englishText.split(/\s+/).filter(Boolean).length;

  const totalMinutes =
    marathiWordCount / marathiWordsPerMinute +
    englishWordCount / englishWordsPerMinute;

  return Math.max(1, Math.ceil(totalMinutes));
}

export function formatReadingTime(minutes: number): string {
  if (minutes < 1) return '१ मिनिट वाचन';
  if (minutes === 1) return '१ मिनिट वाचन';
  return `${minutes} मिनिट वाचन`;
}
