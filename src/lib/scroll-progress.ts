export function boundedProgress(value: number) {
  return Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 0;
}
export function revealedWordCount(progress: number, count: number) {
  return Math.ceil(boundedProgress(progress) * Math.max(0, count));
}
