import { useMemo } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { AllocationDonutChart, GrowthAreaChart, Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui';
import { calculateCompoundGrowth, calculatePortfolioAllocation, formatCompactCurrency, formatSignedPercent } from '@/lib/finance';
import { MOCK_HOLDINGS } from '@/lib/userData/mockUserData';

/**
 * The hero's "interactive dashboard preview." It's a real, working
 * mini-widget — not a static screenshot — built on the same
 * calculation utilities the real dashboard (Phase 2) will use, so the
 * numbers shown here are consistent with the rest of the product.
 */
export function DashboardPreview() {
  const growthSeries = useMemo(
    () =>
      calculateCompoundGrowth({
        principal: 4000,
        contributionPerPeriod: 350,
        annualRatePct: 0.08,
        years: 6,
        periodsPerYear: 12,
      }).filter((_, i) => i % 12 === 0),
    [],
  );

  const chartData = growthSeries.map((p) => ({ label: `Year ${p.year}`, value: Math.round(p.balance) }));
  const latest = growthSeries[growthSeries.length - 1];
  const first = growthSeries[0];
  const changePct = ((latest.balance - first.balance) / first.balance) * 100;

  const allocation = calculatePortfolioAllocation(
    MOCK_HOLDINGS.map((h) => ({ symbol: h.symbol, marketValue: h.shares * h.currentPrice, assetClass: h.assetClass })),
  );
  const donutData = allocation.map((a) => ({ label: a.symbol, value: a.weightPct }));

  return (
    <div className="rounded-[var(--radius-xl)] border border-line bg-paper-100 p-5 shadow-[var(--shadow-lift)] sm:p-6">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.1em] text-slate">Your projected balance</p>
          <p className="mt-1 font-figures text-2xl font-medium text-harbor sm:text-3xl">
            {formatCompactCurrency(latest.balance)}
          </p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-sage-100 px-2.5 py-1 text-xs font-medium text-sage-600">
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          {formatSignedPercent(changePct)}
        </span>
      </div>

      <Tabs defaultValue="growth">
        <TabsList className="mb-4">
          <TabsTrigger value="growth">Growth</TabsTrigger>
          <TabsTrigger value="allocation">Allocation</TabsTrigger>
        </TabsList>

        <TabsContent value="growth">
          <GrowthAreaChart data={chartData} height={180} />
          <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-300">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            Hypothetical example: $4,000 start, $350/month, 8% estimated annual return
          </p>
        </TabsContent>

        <TabsContent value="allocation">
          <div className="grid grid-cols-[160px_1fr] items-center gap-4">
            <div className="w-full max-w-[160px]">
              <AllocationDonutChart data={donutData} height={160} />
            </div>
            <ul className="space-y-2 text-sm">
              {allocation.slice(0, 4).map((a, i) => (
                <li key={a.symbol} className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2 text-harbor">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ background: ['#16805a', '#3f93a6', '#6fae8f', '#7fb8c4'][i % 4] }}
                      aria-hidden="true"
                    />
                    {a.symbol}
                  </span>
                  <span className="font-figures text-slate">{a.weightPct}%</span>
                </li>
              ))}
            </ul>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
