import { AllocationDonutChart, CHART_PALETTE, Card } from '@/components/ui';
import { calculatePortfolioAllocation, formatCurrency } from '@/lib/finance';
import { getHoldingValue } from '@/lib/portfolio/holdingValue';
import type { PortfolioHolding } from '@/types/domain';

export function AllocationChartSection({ holdings }: { holdings: PortfolioHolding[] }) {
  const allocation = calculatePortfolioAllocation(
    holdings.map((h) => ({ symbol: h.symbol, marketValue: getHoldingValue(h), assetClass: h.assetClass })),
  );
  const donutData = allocation.map((a) => ({
    label: a.symbol,
    value: a.weightPct,
    detail: formatCurrency(a.marketValue),
  }));

  return (
    <div>
      <div className="mb-5">
        <h2 className="font-display text-2xl font-medium text-harbor">Allocation Chart</h2>
        <p className="mt-1.5 text-sm text-slate">Hover any slice for the dollar value behind it.</p>
      </div>

      <Card className="p-6 md:p-8">
        <div className="grid gap-8 sm:grid-cols-[220px_1fr] sm:items-center">
          <div className="w-full max-w-[220px]">
            <AllocationDonutChart data={donutData} height={220} />
          </div>
          <ul className="space-y-2.5">
            {allocation.map((a, i) => (
              <li key={a.symbol} className="flex items-center justify-between gap-3 text-sm">
                <span className="flex items-center gap-2 text-harbor">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ background: CHART_PALETTE[i % CHART_PALETTE.length] }}
                    aria-hidden="true"
                  />
                  {a.symbol}
                </span>
                <span className="flex items-center gap-3">
                  <span className="font-figures text-slate">{formatCurrency(a.marketValue)}</span>
                  <span className="font-figures w-12 text-right font-medium text-harbor">{a.weightPct}%</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Card>
    </div>
  );
}
