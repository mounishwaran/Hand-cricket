export const calculateRequiredRuns = (target, currentScore) => {
  return Math.max(0, target - currentScore);
};
