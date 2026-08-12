import { AllocationDonutChart, Badge, Card } from '@/components/ui';
import { calculatePortfolioAllocation } from '@/lib/finance';
import { MOCK_HOLDINGS } from '@/lib/userData/mockUserData';

export function PortfolioPreview() {
  const allocation = calculatePortfolioAllocation(
    MOCK_HOLDINGS.map((h) => ({
      symbol: h.symbol,
      marketValue: h.shares * h.currentPrice,
      assetClass: h.assetClass,
    })),
  );
  const donutData = allocation.map((a) => ({ label: a.symbol, value: a.weightPct }));

  return (
    <Card className="p-6">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-xs font-medium uppercase tracking-[0.1em] text-slate">Your mix</p>
        <Badge tone="sage">5 holdings</Badge>
      </div>
      <div className="grid grid-cols-[170px_1fr] items-center gap-5">
        <div className="w-full max-w-[170px]">
          <AllocationDonutChart data={donutData} height={170} />
        </div>
        <ul className="space-y-2.5 text-sm">
          {allocation.map((a, i) => (
            <li key={a.symbol} className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2 text-harbor">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ background: ['#16805a', '#3f93a6', '#6fae8f', '#7fb8c4', '#a7adb8'][i % 5] }}
                  aria-hidden="true"
                />
                {a.symbol}
              </span>
              <span className="font-figures text-slate">{a.weightPct}%</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
