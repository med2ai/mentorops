export type StudentSignal = {
  attendance: number;
  progress: number;
  homework: number;
  consecutiveAbsences?: number;
};

export function calculateReadinessScore(signal: StudentSignal) {
  const absencePenalty = (signal.consecutiveAbsences ?? 0) * 6;
  return Math.max(0, Math.min(100, Math.round(signal.attendance * 0.25 + signal.progress * 0.45 + signal.homework * 0.3 - absencePenalty)));
}
