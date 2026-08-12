import { useMemo } from 'react';
import { Card, ComparisonLineChart, Disclaimer, Stat } from '@/components/ui';
import { calculateCompoundGrowth, calculateRealValue, formatCurrency } from '@/lib/finance';
import type { SimulatorState } from './SimulatorInputs';

export function SimulatorResults({ state }: { state: SimulatorState }) {
  const years = Math.max(0, state.targetAge - state.currentAge);

  const series = useMemo(
    () =>
      calculateCompoundGrowth({
        principal: state.startingInvestment,
        contributionPerPeriod: state.monthlyContribution,
        annualRatePct: state.annualReturnPct,
        years,
      }),
    [state.startingInvestment, state.monthlyContribution, state.annualReturnPct, years],
  );

  const final = series[series.length - 1];

  const chartData = useMemo(
    () =>
      series
        .filter((_, i) => i % 12 === 0)
        .map((p) => {
          const point: Record<string, number | string> = { label: `Year ${p.year}`, nominal: Math.round(p.balance) };
          if (state.inflationEnabled) {
            point.real = Math.round(calculateRealValue(p.balance, state.inflationPct, p.year));
          }
          return point;
        }),
    [series, state.inflationEnabled, state.inflationPct],
  );

  if (years <= 0) {
    return (
      <Card className="p-6 text-sm text-slate">
        Set a target age later than your current age to see a projection.
      </Card>
    );
  }

  return (
    <div>
      <Card className="p-6 md:p-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-4">
          <Stat label="Years invested" value={`${years}`} />
          <Stat label="Total contributions" value={formatCurrency(final.totalContributed)} />
          <Stat label="Potential growth" value={formatCurrency(final.totalGrowth)} />
          <Stat label="Potential final balance" value={formatCurrency(final.balance)} deltaTone="positive" />
        </div>

        {state.inflationEnabled && (
          <p className="mt-3 text-sm text-slate">
            In today's dollars, that's approximately{' '}
            <span className="font-figures font-medium text-teal-600">
              {formatCurrency(calculateRealValue(final.balance, state.inflationPct, years))}
            </span>{' '}
            after accounting for {(state.inflationPct * 100).toFixed(1)}% assumed annual inflation.
          </p>
        )}

        <div className="mt-6">
          <ComparisonLineChart
            data={chartData}
            height={280}
            showLegend={state.inflationEnabled}
            series={
              state.inflationEnabled
                ? [
                    { key: 'nominal', label: 'Hypothetical balance', color: '#16805a' },
                    { key: 'real', label: "Today's dollars", color: '#3f93a6', dashed: true },
                  ]
                : [{ key: 'nominal', label: 'Hypothetical balance', color: '#16805a' }]
            }
          />
        </div>
      </Card>

      <Disclaimer variant="projection" className="mt-4" />
    </div>
  );
}
