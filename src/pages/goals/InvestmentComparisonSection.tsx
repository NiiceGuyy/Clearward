import { useEffect, useState } from 'react';
import { Card } from '@/components/ui';
import {
  getCompanyProfile,
  getFinancialMetrics,
  getFundDetails,
  getHistoricalPrices,
  getStockQuote,
  searchTicker,
} from '@/services/marketData';
import type { TickerSearchResult } from '@/services/marketData/types';
import { formatPercent, formatSignedPercent } from '@/lib/finance';

interface ComparisonData {
  symbol: string;
  name: string;
  investmentType: string;
  expenseRatioPct: number | null;
  numberOfHoldings: number;
  dividendYieldPct: number;
  oneYearChangePct: number;
  volatilityLabel: string;
  topSectors: { sector: string; pct: number }[];
}

function volatilityLabel(score: number): string {
  if (score <= 30) return 'Low';
  if (score <= 55) return 'Moderate';
  if (score <= 75) return 'Moderately High';
  return 'High';
}

const ASSET_CLASS_LABELS: Record<string, string> = {
  stocks: 'Individual Stock',
  etf: 'ETF',
  bonds: 'Bond Fund',
  crypto: 'Cryptocurrency',
  cash: 'Cash',
  other: 'Other',
};

async function loadComparisonData(symbol: string): Promise<ComparisonData | null> {
  const [quote, profile, metrics, fund, history] = await Promise.all([
    getStockQuote(symbol),
    getCompanyProfile(symbol),
    getFinancialMetrics(symbol),
    getFundDetails(symbol),
    getHistoricalPrices(symbol, '1Y'),
  ]);
  if (!quote || !profile || !metrics || !fund) return null;

  const start = history[0]?.value ?? quote.price;
  const oneYearChangePct = start > 0 ? ((quote.price - start) / start) * 100 : 0;

  return {
    symbol: quote.symbol,
    name: quote.name,
    investmentType: ASSET_CLASS_LABELS[quote.assetClass] ?? quote.assetClass,
    expenseRatioPct: metrics.expenseRatioPct ?? null,
    numberOfHoldings: fund.numberOfHoldings,
    dividendYieldPct: metrics.dividendYieldPct ?? 0,
    oneYearChangePct,
    volatilityLabel: volatilityLabel(metrics.volatilityScore),
    topSectors: fund.topSectors,
  };
}

export function InvestmentComparisonSection() {
  const [symbolA, setSymbolA] = useState('VOO');
  const [symbolB, setSymbolB] = useState('VTI');
  const [dataA, setDataA] = useState<ComparisonData | null>(null);
  const [dataB, setDataB] = useState<ComparisonData | null>(null);
  const [options, setOptions] = useState<TickerSearchResult[]>([]);

  useEffect(() => {
    searchTicker('').then(setOptions);
  }, []);

  useEffect(() => {
    let active = true;
    loadComparisonData(symbolA).then((d) => active && setDataA(d));
    return () => {
      active = false;
    };
  }, [symbolA]);

  useEffect(() => {
    let active = true;
    loadComparisonData(symbolB).then((d) => active && setDataB(d));
    return () => {
      active = false;
    };
  }, [symbolB]);

  const rows: { label: string; render: (d: ComparisonData) => string }[] = [
    { label: 'Investment Type', render: (d) => d.investmentType },
    {
      label: 'Expense Ratio',
      render: (d) => (d.expenseRatioPct !== null ? formatPercent(d.expenseRatioPct, { digits: 2 }) : 'Not applicable'),
    },
    { label: 'Number of Holdings', render: (d) => d.numberOfHoldings.toLocaleString('en-US') },
    { label: 'Dividend Yield', render: (d) => (d.dividendYieldPct > 0 ? formatPercent(d.dividendYieldPct) : '—') },
    { label: '1-Year Historical Performance', render: (d) => formatSignedPercent(d.oneYearChangePct) },
    { label: 'Volatility', render: (d) => d.volatilityLabel },
  ];

  return (
    <div>
      <div className="mb-5">
        <h2 className="font-display text-2xl font-medium text-harbor">Investment Comparison</h2>
        <p className="mt-1.5 text-sm text-slate">
          Compare two investments side by side. This shows differences, not a recommendation —
          there's no "winner" here.
        </p>
      </div>

      <div className="mb-5 grid gap-4 sm:grid-cols-2">
        <TickerSelect value={symbolA} onChange={setSymbolA} options={options} />
        <TickerSelect value={symbolB} onChange={setSymbolB} options={options} />
      </div>

      {dataA && dataB ? (
        <>
          <Card className="overflow-hidden p-0">
            <div className="grid grid-cols-[1fr_1fr_1fr] border-b border-line bg-paper-200 text-sm font-medium">
              <div className="px-5 py-3 text-slate">Metric</div>
              <div className="px-5 py-3 text-harbor">{dataA.symbol}</div>
              <div className="px-5 py-3 text-harbor">{dataB.symbol}</div>
            </div>
            {rows.map((row) => (
              <div key={row.label} className="grid grid-cols-[1fr_1fr_1fr] border-b border-line text-sm last:border-b-0">
                <div className="px-5 py-3.5 text-slate">{row.label}</div>
                <div className="px-5 py-3.5 font-figures font-medium text-harbor">{row.render(dataA)}</div>
                <div className="px-5 py-3.5 font-figures font-medium text-harbor">{row.render(dataB)}</div>
              </div>
            ))}
            <div className="grid grid-cols-[1fr_1fr_1fr] text-sm">
              <div className="px-5 py-3.5 text-slate">Sector Exposure</div>
              <div className="px-5 py-3.5">
                <SectorList sectors={dataA.topSectors} />
              </div>
              <div className="px-5 py-3.5">
                <SectorList sectors={dataB.topSectors} />
              </div>
            </div>
          </Card>

          <Card className="mt-4 bg-paper-200">
            <p className="text-sm leading-relaxed text-harbor">
              {dataA.symbol} and {dataB.symbol} differ mainly in{' '}
              {dataA.numberOfHoldings !== dataB.numberOfHoldings
                ? 'how many underlying holdings they spread across, '
                : ''}
              {dataA.investmentType !== dataB.investmentType ? 'what type of investment they are, ' : ''}
              and how their sector exposure is weighted. Neither is inherently "better" — which fits
              someone's situation better depends on their own goals, time horizon, and comfort with
              risk.
            </p>
          </Card>
        </>
      ) : (
        <Card className="p-6 text-center text-sm text-slate-300">Loading comparison…</Card>
      )}
    </div>
  );
}

function SectorList({ sectors }: { sectors: { sector: string; pct: number }[] }) {
  if (sectors.length === 0) return <span className="text-slate-300">—</span>;
  return (
    <ul className="space-y-1">
      {sectors.slice(0, 4).map((s) => (
        <li key={s.sector} className="flex justify-between gap-3 font-figures text-xs">
          <span className="font-sans font-normal text-slate">{s.sector}</span>
          <span className="text-harbor">{s.pct}%</span>
        </li>
      ))}
    </ul>
  );
}

function TickerSelect({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  options: TickerSearchResult[];
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-[var(--radius-sm)] border border-line bg-paper-100 px-4 py-2.5 text-harbor transition-colors focus:border-sage focus:outline-none"
    >
      {options.map((o) => (
        <option key={o.symbol} value={o.symbol}>
          {o.symbol} — {o.name}
        </option>
      ))}
    </select>
  );
}
