import { X } from 'lucide-react';
import { Card, CHART_PALETTE, Stat, StackedBar } from '@/components/ui';
import { calculatePortfolioAllocation, formatCurrency } from '@/lib/finance';
import { getHoldingSubtitle, getHoldingValue } from '@/lib/portfolio/holdingValue';
import type { PortfolioHolding } from '@/types/domain';
import { usePortfolioStore } from '@/store/usePortfolioStore';

const ASSET_CLASS_LABELS: Record<string, string> = {
  stocks: 'Stocks',
  etf: 'ETFs',
  bonds: 'Bonds',
  cash: 'Cash',
  crypto: 'Crypto',
  other: 'Other',
};

export function PortfolioOverviewSection({ holdings }: { holdings: PortfolioHolding[] }) {
  const removeHolding = usePortfolioStore((s) => s.removeHolding);
  const total = holdings.reduce((sum, h) => sum + getHoldingValue(h), 0);
  const allocation = calculatePortfolioAllocation(
    holdings.map((h) => ({ symbol: h.symbol, marketValue: getHoldingValue(h), assetClass: h.assetClass })),
  );

  const byAssetClass = new Map<string, number>();
  holdings.forEach((h) => byAssetClass.set(h.assetClass, (byAssetClass.get(h.assetClass) ?? 0) + getHoldingValue(h)));
  const assetClassBars = Array.from(byAssetClass.entries())
    .map(([assetClass, value]) => ({ label: ASSET_CLASS_LABELS[assetClass] ?? assetClass, value }))
    .sort((a, b) => b.value - a.value);

  const bySector = new Map<string, number>();
  holdings.forEach((h) => {
    if (h.sector) bySector.set(h.sector, (bySector.get(h.sector) ?? 0) + getHoldingValue(h));
  });
  const sectorRows = Array.from(bySector.entries())
    .map(([sector, value]) => ({ sector, value, pct: total > 0 ? Math.round((value / total) * 100) : 0 }))
    .sort((a, b) => b.value - a.value);

  return (
    <div id="portfolio-overview">
      <div className="mb-5">
        <h2 className="font-display text-2xl font-medium text-harbor">Portfolio Overview</h2>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_1.3fr]">
        <Card>
          <Stat label="Total portfolio value" value={formatCurrency(total)} />

          <div className="mt-6 border-t border-line pt-5">
            <p className="mb-3 text-sm font-medium text-harbor">Mix by asset class</p>
            <StackedBar data={assetClassBars} />
            <ul className="mt-3 space-y-1.5 text-xs text-slate">
              {assetClassBars.map((a, i) => (
                <li key={a.label} className="flex items-center gap-1.5">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ background: CHART_PALETTE[i % CHART_PALETTE.length] }}
                    aria-hidden="true"
                  />
                  {a.label} · {total > 0 ? Math.round((a.value / total) * 100) : 0}%
                </li>
              ))}
            </ul>
          </div>

          {sectorRows.length > 0 && (
            <div className="mt-6 border-t border-line pt-5">
              <p className="mb-3 text-sm font-medium text-harbor">Sector exposure</p>
              <p className="mb-3 text-xs text-slate-300">Where available — cash and unrecognized tickers aren't sector-classified.</p>
              <ul className="space-y-2 text-sm">
                {sectorRows.map((s) => (
                  <li key={s.sector} className="flex items-center justify-between">
                    <span className="text-harbor">{s.sector}</span>
                    <span className="font-figures text-slate">{s.pct}%</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Card>

        <Card className="p-0">
          <ul className="divide-y divide-line">
            {allocation.map((a) => {
              const holding = holdings.find((h) => h.symbol === a.symbol);
              return (
                <li key={a.symbol} className="flex items-center justify-between gap-3 px-5 py-4">
                  <div className="min-w-0">
                    <p className="font-medium text-harbor">{a.symbol}</p>
                    <p className="truncate text-xs text-slate-300">
                      {holding ? getHoldingSubtitle(holding) ?? holding.name : ''}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-4">
                    <div className="text-right">
                      <p className="font-figures font-medium text-harbor">{formatCurrency(a.marketValue)}</p>
                      <p className="font-figures text-xs text-slate">{a.weightPct}%</p>
                    </div>
                    {holding && (
                      <button
                        type="button"
                        onClick={() => removeHolding(holding.id)}
                        aria-label={`Remove ${a.symbol}`}
                        className="rounded-full p-1.5 text-slate-300 transition-colors hover:bg-brick-100 hover:text-brick"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>
    </div>
  );
}
