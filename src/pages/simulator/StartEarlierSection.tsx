import { useMemo } from 'react';
import { Card, ComparisonLineChart, Disclaimer } from '@/components/ui';
import { buildStartEarlierData } from '@/lib/simulator/scenarios';
import { formatCurrency } from '@/lib/finance';
import type { SimulatorState } from './SimulatorInputs';

const START_AGES = [25, 35];

export function StartEarlierSection({ state }: { state: SimulatorState }) {
  // Uses a fixed target age (65) so the comparison stays meaningful
  // even if the person's own target age above is set younger than 35.
  const targetAge = Math.max(65, state.targetAge);

  const { data, seriesKeys, finalBalances } = useMemo(
    () =>
      buildStartEarlierData(
        { contributionPerPeriod: state.monthlyContribution, annualRatePct: state.annualReturnPct, targetAge },
        START_AGES,
      ),
    [state.monthlyContribution, state.annualReturnPct, targetAge],
  );

  const difference = finalBalances[25] - finalBalances[35];

  return (
    <div>
      <div className="mb-5">
        <h2 className="font-display text-2xl font-medium text-harbor">Start Earlier</h2>
        <p className="mt-1.5 text-sm text-slate">
          Same {formatCurrency(state.monthlyContribution)}/month contribution and{' '}
          {(state.annualReturnPct * 100).toFixed(1)}% hypothetical return, both reaching age {targetAge} —
          only the starting age changes.
        </p>
      </div>

      <Card className="p-6 md:p-8">
        <ComparisonLineChart
          data={data}
          height={260}
          series={[
            { key: seriesKeys[0], label: 'Start at 25', color: '#16805a' },
            { key: seriesKeys[1], label: 'Start at 35', color: '#3f93a6' },
          ]}
        />

        <div className="mt-6 grid gap-4 border-t border-line pt-5 sm:grid-cols-2">
          <div>
            <p className="text-xs font-medium text-slate">Starting at 25</p>
            <p className="mt-1 font-figures text-xl font-medium text-sage-600">
              {formatCurrency(finalBalances[25])}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate">Starting at 35</p>
            <p className="mt-1 font-figures text-xl font-medium text-teal-600">
              {formatCurrency(finalBalances[35])}
            </p>
          </div>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-harbor">
          In this hypothetical example, those 10 extra years of contributions and compounding add up to
          roughly{' '}
          <span className="font-figures font-medium text-harbor">{formatCurrency(difference)}</span>{' '}
          more by age {targetAge} — without changing the monthly amount at all.
        </p>
      </Card>

      <Disclaimer variant="projection" className="mt-4" />
    </div>
  );
}
