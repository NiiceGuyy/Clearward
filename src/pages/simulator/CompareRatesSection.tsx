import { useMemo } from 'react';
import { Card, ComparisonLineChart, Disclaimer } from '@/components/ui';
import { buildRateComparisonData } from '@/lib/simulator/scenarios';
import { formatCurrency } from '@/lib/finance';
import type { SimulatorState } from './SimulatorInputs';

const COMPARISON_RATES = [0.04, 0.07, 0.1];
const RATE_COLORS: Record<number, string> = { 0.04: '#a7adb8', 0.07: '#3f93a6', 0.1: '#16805a' };

export function CompareRatesSection({ state }: { state: SimulatorState }) {
  const years = Math.max(0, state.targetAge - state.currentAge);

  const { data, seriesKeys } = useMemo(
    () =>
      buildRateComparisonData(
        {
          principal: state.startingInvestment,
          contributionPerPeriod: state.monthlyContribution,
          years,
        },
        COMPARISON_RATES,
      ),
    [state.startingInvestment, state.monthlyContribution, years],
  );

  if (years <= 0) return null;

  const finalPoint = data[data.length - 1];

  return (
    <div>
      <div className="mb-5">
        <h2 className="font-display text-2xl font-medium text-harbor">Compare Hypothetical Return Rates</h2>
        <p className="mt-1.5 text-sm text-slate">
          Same starting amount and monthly contribution as above ({formatCurrency(state.startingInvestment)} to
          start, {formatCurrency(state.monthlyContribution)}/month) — only the assumed return rate changes.
        </p>
      </div>

      <Card className="p-6 md:p-8">
        <ComparisonLineChart
          data={data}
          height={280}
          series={COMPARISON_RATES.map((rate, i) => ({
            key: seriesKeys[i],
            label: `${(rate * 100).toFixed(0)}% hypothetical`,
            color: RATE_COLORS[rate],
          }))}
        />

        <div className="mt-6 grid grid-cols-3 gap-4 border-t border-line pt-5 text-center">
          {COMPARISON_RATES.map((rate, i) => (
            <div key={rate}>
              <p className="text-xs font-medium text-slate">{(rate * 100).toFixed(0)}% hypothetical</p>
              <p className="mt-1 font-figures text-lg font-medium text-harbor">
                {formatCurrency(Number(finalPoint[seriesKeys[i]]))}
              </p>
            </div>
          ))}
        </div>
      </Card>

      <Disclaimer variant="historicalReturns" className="mt-4" />
    </div>
  );
}
