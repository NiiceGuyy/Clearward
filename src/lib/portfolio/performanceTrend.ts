export type PerformanceRange = '1M' | '3M' | '6M' | '1Y' | '5Y' | 'Max';

const RANGE_CONFIG: Record<PerformanceRange, { days: number; points: number }> = {
  '1M': { days: 30, points: 30 },
  '3M': { days: 90, points: 45 },
  '6M': { days: 180, points: 52 },
  '1Y': { days: 365, points: 52 },
  '5Y': { days: 365 * 5, points: 60 },
  Max: { days: 365 * 7, points: 70 },
};

function seededRandom(seed: number): () => number {
  let value = seed % 2147483647;
  if (value <= 0) value += 2147483646;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

export interface PerformancePoint {
  label: string;
  value: number;
}

/**
 * Generates an illustrative portfolio value history ending exactly at
 * the current real portfolio total. Mock historical data, as noted in
 * the brief — a real brokerage/market-data integration would replace
 * this with actual daily balances.
 */
export function generatePortfolioPerformance(currentValue: number, range: PerformanceRange): PerformancePoint[] {
  const { days, points } = RANGE_CONFIG[range];
  const rand = seededRandom(Math.round(currentValue) + days);

  // Random walk in reverse from today, in log-space so it stays positive.
  const dailyVol = 0.012;
  const stepDays = days / points;
  const logValues: number[] = [Math.log(Math.max(1, currentValue))];
  for (let i = 1; i < points; i++) {
    const shock = (rand() - 0.5) * 2 * dailyVol * Math.sqrt(stepDays);
    // Slight overall downward drift going backward in time, so the
    // series generally trends up to "today" like a real portfolio.
    logValues.push(logValues[i - 1] - shock - 0.0006 * stepDays);
  }
  logValues.reverse();

  const today = new Date();
  return logValues.map((logV, i) => {
    const daysAgo = Math.round((points - 1 - i) * stepDays);
    const date = new Date(today);
    date.setDate(today.getDate() - daysAgo);
    const label =
      range === '1M' || range === '3M'
        ? date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
        : date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
    return { label, value: Math.round(Math.exp(logV)) };
  });
}
