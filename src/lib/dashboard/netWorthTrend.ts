/**
 * We don't have historical net-worth snapshots yet (this prototype
 * only tracks the current numbers a user enters), so the net-worth
 * chart shows an illustrative trend that ends exactly at today's
 * calculated net worth — clearly captioned as illustrative in the UI,
 * never presented as the user's real history.
 */
function seededRandom(seed: number): () => number {
  let value = seed % 2147483647;
  if (value <= 0) value += 2147483646;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

export interface NetWorthTrendPoint {
  label: string;
  value: number;
}

export function generateIllustrativeNetWorthTrend(
  currentNetWorth: number,
  months = 12,
): NetWorthTrendPoint[] {
  const rand = seededRandom(Math.round(currentNetWorth) + months);
  const startValue = currentNetWorth * 0.8;

  const points: number[] = [];
  for (let i = 0; i < months; i++) {
    const progress = i / (months - 1);
    const trend = startValue + (currentNetWorth - startValue) * progress;
    const noise = (rand() - 0.5) * Math.abs(currentNetWorth) * 0.04;
    points.push(trend + noise);
  }
  // Anchor the final point exactly on the real, current net worth.
  points[points.length - 1] = currentNetWorth;

  const today = new Date();
  return points.map((value, i) => {
    const date = new Date(today);
    date.setMonth(today.getMonth() - (months - 1 - i));
    return {
      // Includes the year so the axis/tooltip is unambiguous even
      // when the 12-month window crosses a year boundary.
      label: date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
      value: Math.round(value),
    };
  });
}
