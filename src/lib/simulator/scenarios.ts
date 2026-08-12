import { calculateCompoundGrowth } from '@/lib/finance';

export interface RateComparisonPoint {
  label: string;
  [seriesKey: string]: number | string;
}

/**
 * Builds chart-ready data comparing the same contribution schedule
 * under several different assumed annual return rates (e.g. the
 * fixed 4% / 7% / 10% comparison). All series share the same x-axis
 * (year), so they can be plotted as one multi-line chart.
 */
export function buildRateComparisonData(
  params: { principal: number; contributionPerPeriod: number; years: number },
  rates: number[],
): { data: RateComparisonPoint[]; seriesKeys: string[] } {
  const seriesKeys = rates.map((r) => `rate_${r}`);

  const seriesData = rates.map((rate) =>
    calculateCompoundGrowth({ ...params, annualRatePct: rate }).filter((_, i) => i % 12 === 0),
  );

  const length = seriesData[0]?.length ?? 0;
  const data: RateComparisonPoint[] = [];
  for (let i = 0; i < length; i++) {
    const point: RateComparisonPoint = { label: `Year ${seriesData[0][i].year}` };
    rates.forEach((rate, idx) => {
      point[`rate_${rate}`] = Math.round(seriesData[idx][i].balance);
    });
    data.push(point);
  }

  return { data, seriesKeys };
}

export interface StartEarlierPoint {
  label: string;
  [seriesKey: string]: number | string | null;
}

/**
 * Builds chart-ready data comparing starting to invest at different
 * ages, all reaching the same target age with the same contribution
 * and return assumptions. Each series only has values from its own
 * start age onward — earlier points are `null`, which the chart
 * renders as a gap rather than a misleading flat line.
 */
export function buildStartEarlierData(
  params: { contributionPerPeriod: number; annualRatePct: number; targetAge: number },
  startAges: number[],
): { data: StartEarlierPoint[]; seriesKeys: string[]; finalBalances: Record<number, number> } {
  const seriesKeys = startAges.map((age) => `start_${age}`);
  const minStartAge = Math.min(...startAges);

  const seriesByStart: Record<number, ReturnType<typeof calculateCompoundGrowth>> = {};
  const finalBalances: Record<number, number> = {};

  startAges.forEach((startAge) => {
    const years = Math.max(0, params.targetAge - startAge);
    const series = calculateCompoundGrowth({
      principal: 0,
      contributionPerPeriod: params.contributionPerPeriod,
      annualRatePct: params.annualRatePct,
      years,
    }).filter((_, i) => i % 12 === 0);
    seriesByStart[startAge] = series;
    finalBalances[startAge] = series[series.length - 1]?.balance ?? 0;
  });

  const data: StartEarlierPoint[] = [];
  for (let age = minStartAge; age <= params.targetAge; age++) {
    const point: StartEarlierPoint = { label: `Age ${age}` };
    startAges.forEach((startAge) => {
      if (age < startAge) {
        point[`start_${startAge}`] = null;
      } else {
        const idx = age - startAge;
        point[`start_${startAge}`] = Math.round(seriesByStart[startAge][idx]?.balance ?? 0);
      }
    });
    data.push(point);
  }

  return { data, seriesKeys, finalBalances };
}
