import { useMemo } from 'react';
import { Card, GrowthAreaChart } from '@/components/ui';
import { calculateCompoundGrowth, formatCurrency } from '@/lib/finance';

export function CompoundGrowthPreview() {
  const series = useMemo(
    () =>
      calculateCompoundGrowth({
        principal: 1000,
        contributionPerPeriod: 200,
        annualRatePct: 0.07,
        years: 10,
      }).filter((_, i) => i % 12 === 0),
    [],
  );
  const data = series.map((p) => ({ label: `Year ${p.year}`, value: Math.round(p.balance) }));
  const end = series[series.length - 1];

  return (
    <Card className="p-6">
      <p className="text-xs font-medium uppercase tracking-[0.1em] text-slate">
        Hypothetical example
      </p>
      <p className="mt-1 font-figures text-2xl font-medium text-harbor">
        {formatCurrency(end.balance)}
      </p>
      <p className="mt-1 text-sm text-slate">
        $1,000 to start, $200/month, 10 years, 7% estimated annual return
      </p>
      <GrowthAreaChart data={data} height={150} />
      <div className="mt-2 flex justify-between text-[13px] text-slate">
        <span>Contributed: {formatCurrency(end.totalContributed)}</span>
        <span className="text-sage-600">Growth: {formatCurrency(end.totalGrowth)}</span>
      </div>
    </Card>
  );
}
