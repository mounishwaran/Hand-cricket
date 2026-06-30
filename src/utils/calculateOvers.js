export const calculateOvers = (balls) => {
  if (balls === 'unlimited') return 'Unlimited';
  const overs = Math.floor(balls / 6);
  const remainingBalls = balls % 6;
  if (remainingBalls === 0) return `${overs} overs`;
  return `${overs}.${remainingBalls} overs`;
};
