export const taskPerformance = (
  assignDate: string,
  estimateCompleteDate: string,
  completeDate?: string | null,
): number => {
  if (!completeDate) return 0;

  const DAY = 86_400_000;

  const assign = new Date(assignDate).getTime();
  const estimate = new Date(estimateCompleteDate).getTime();
  const actual = new Date(completeDate).getTime();

  const totalDays = (estimate - assign) / DAY;
  if (totalDays <= 0) return 0;

  const diffDays = (estimate - actual) / DAY;

  const performance = 100 + (diffDays / totalDays) * 100;

  return Math.round(performance);
};
