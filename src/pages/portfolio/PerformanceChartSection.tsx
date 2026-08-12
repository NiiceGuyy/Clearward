import { useMemo, useState } from 'react';
import { Card, GrowthAreaChart, Tabs, TabsList, TabsTrigger } from '@/components/ui';
import { formatCurrency, formatSignedPercent } from '@/lib/finance';
import { generatePortfolioPerformance } from '@/lib/portfolio/performanceTrend';
import type { PerformanceRange } from '@/lib/portfolio/performanceTrend';

const RANGES: PerformanceRange[] = ['1M', '3M', '6M', '1Y', '5Y', 'Max'];

export function PerformanceChartSection({ totalValue }: { totalValue: number }) {
  const [range, setRange] = useState<PerformanceRange>('6M');

  const data = useMemo(() => generatePortfolioPerformance(totalValue, range), [totalValue, range]);
  const start = data[0]?.value ?? totalValue;
  const changePct = start > 0 ? ((totalValue - start) / start) * 100 : 0;

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-medium text-harbor">Portfolio Performance</h2>
          <p className="mt-1.5 text-sm text-slate">Illustrative mock history — not your real trading data yet.</p>
        </div>
        <Tabs value={range} onValueChange={(v) => setRange(v as PerformanceRange)}>
          <TabsList>
            {RANGES.map((r) => (
              <TabsTrigger key={r} value={r}>
                {r}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <Card className="p-6 md:p-8">
        <div className="mb-4 flex items-baseline gap-3">
          <p className="font-figures text-2xl font-medium text-harbor">{formatCurrency(totalValue)}</p>
          <span
            className={`font-figures text-sm font-medium ${changePct >= 0 ? 'text-sage-600' : 'text-brick'}`}
          >
            {formatSignedPercent(changePct)} over {range}
          </span>
        </div>
        <GrowthAreaChart data={data} height={260} />
      </Card>
    </div>
  );
}
