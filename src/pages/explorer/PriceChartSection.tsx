import { useEffect, useState } from 'react';
import { Card, GrowthAreaChart, Tabs, TabsList, TabsTrigger } from '@/components/ui';
import { getHistoricalPrices } from '@/services/marketData';
import type { HistoricalPricePoint, TimeRange } from '@/services/marketData/types';
import { formatCurrency, formatSignedPercent } from '@/lib/finance';

const RANGES: TimeRange[] = ['1D', '1W', '1M', '6M', '1Y', '5Y', 'Max'];

export function PriceChartSection({ symbol, currentPrice }: { symbol: string; currentPrice: number }) {
  const [range, setRange] = useState<TimeRange>('6M');
  const [data, setData] = useState<HistoricalPricePoint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getHistoricalPrices(symbol, range).then((points) => {
      if (active) {
        setData(points);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [symbol, range]);

  const start = data[0]?.value ?? currentPrice;
  const changePct = start > 0 ? ((currentPrice - start) / start) * 100 : 0;

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-baseline gap-3">
          <p className="font-figures text-xl font-medium text-harbor">{formatCurrency(currentPrice, { precise: true })}</p>
          <span className={`font-figures text-sm font-medium ${changePct >= 0 ? 'text-sage-600' : 'text-brick'}`}>
            {formatSignedPercent(changePct)} over {range}
          </span>
        </div>
        <Tabs value={range} onValueChange={(v) => setRange(v as TimeRange)}>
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
        {loading ? (
          <div className="flex h-[260px] items-center justify-center text-sm text-slate-300">Loading chart…</div>
        ) : (
          <GrowthAreaChart data={data} height={260} />
        )}
        <p className="mt-3 text-xs text-slate-300">
          Mock historical data for this prototype — not a live market feed.
        </p>
      </Card>
    </div>
  );
}
