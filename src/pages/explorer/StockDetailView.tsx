import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Badge, Card } from '@/components/ui';
import { getCompanyProfile, getFinancialMetrics, getStockQuote } from '@/services/marketData';
import type { CompanyProfile, FinancialMetrics, StockQuote } from '@/services/marketData/types';
import { formatCompactNumber, formatCurrency, formatPercent, formatSignedPercent } from '@/lib/finance';
import { useUserStore } from '@/store/useUserStore';
import { getExperienceTier, shouldShowAdvancedMetrics } from '@/lib/onboarding/personalization';
import { MetricTile } from './MetricTile';
import { PriceChartSection } from './PriceChartSection';

function formatMarketCap(marketCapB: number): string {
  if (marketCapB >= 1000) return `$${(marketCapB / 1000).toFixed(2)}T`;
  return `$${marketCapB.toFixed(0)}B`;
}

function volatilityLabel(score: number): string {
  if (score <= 30) return 'Low';
  if (score <= 55) return 'Moderate';
  if (score <= 75) return 'Moderately High';
  return 'High';
}

interface StockDetailViewProps {
  symbol: string;
  onBack: () => void;
}

export function StockDetailView({ symbol, onBack }: StockDetailViewProps) {
  const [quote, setQuote] = useState<StockQuote | null>(null);
  const [profile, setProfile] = useState<CompanyProfile | null>(null);
  const [metrics, setMetrics] = useState<FinancialMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const { profile: userProfile } = useUserStore();
  const showAdvanced = shouldShowAdvancedMetrics(getExperienceTier(userProfile));

  useEffect(() => {
    let active = true;
    setLoading(true);
    setNotFound(false);
    Promise.all([getStockQuote(symbol), getCompanyProfile(symbol), getFinancialMetrics(symbol)]).then(
      ([q, p, m]) => {
        if (!active) return;
        if (!q || !p || !m) {
          setNotFound(true);
          setLoading(false);
          return;
        }
        setQuote(q);
        setProfile(p);
        setMetrics(m);
        setLoading(false);
      },
    );
    return () => {
      active = false;
    };
  }, [symbol]);

  if (loading) {
    return <div className="py-24 text-center text-sm text-slate-300">Loading {symbol}…</div>;
  }

  if (notFound || !quote || !profile || !metrics) {
    return (
      <div className="py-24 text-center">
        <p className="text-sm text-slate">We don't have data for "{symbol}" in this prototype's ticker universe.</p>
        <button type="button" onClick={onBack} className="mt-4 text-sm font-medium text-sage-600 hover:text-sage-600/80">
          ← Back to search
        </button>
      </div>
    );
  }

  const isPositive = quote.changeAbs >= 0;
  const isFund = quote.assetClass === 'etf' || quote.assetClass === 'bonds';
  const isCrypto = quote.assetClass === 'crypto';

  return (
    <div>
      <button
        type="button"
        onClick={onBack}
        className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-slate transition-colors hover:text-harbor"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to search
      </button>

      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="font-display text-2xl font-medium text-harbor sm:text-3xl">{quote.name}</h1>
            <Badge tone="slate">{quote.symbol}</Badge>
          </div>
          <div className="mt-2 flex items-center gap-3">
            <p className="font-figures text-3xl font-medium text-harbor">
              {formatCurrency(quote.price, { precise: true })}
            </p>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-sm font-medium ${
                isPositive ? 'bg-sage-100 text-sage-600' : 'bg-brick-100 text-brick'
              }`}
            >
              {isPositive ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
              {formatCurrency(Math.abs(quote.changeAbs), { precise: true })} ({formatSignedPercent(quote.changePct)})
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          {profile.sector && <Badge tone="sage">{profile.sector}</Badge>}
          {profile.industry && <Badge tone="teal">{profile.industry}</Badge>}
        </div>
      </div>

      <p className="mb-6 text-xs text-slate-300">
        Mock quote generated for this prototype — not a live or real-time price.
      </p>

      <div className="mb-8">
        <PriceChartSection symbol={quote.symbol} currentPrice={quote.price} />
      </div>

      <Card className="mb-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
        {!isCrypto && metrics.marketCapB !== undefined && (
          <MetricTile label="Market Cap" value={formatMarketCap(metrics.marketCapB)} />
        )}
        {metrics.peRatio !== undefined && <MetricTile label="P/E Ratio" value={metrics.peRatio.toFixed(1)} />}
        {!isFund && metrics.dividendYieldPct !== undefined && metrics.dividendYieldPct > 0 && (
          <MetricTile label="Dividend Yield" value={formatPercent(metrics.dividendYieldPct)} />
        )}
        {metrics.expenseRatioPct !== undefined && (
          <MetricTile label="Expense Ratio" value={formatPercent(metrics.expenseRatioPct, { digits: 2 })} />
        )}
        <MetricTile label="52-Week High" value={formatCurrency(metrics.week52High, { precise: true })} />
        <MetricTile label="52-Week Low" value={formatCurrency(metrics.week52Low, { precise: true })} />
        {!isCrypto && <MetricTile label="Volume" value={formatCompactNumber(metrics.avgVolume)} explain={false} />}
        <MetricTile
          label="Volatility"
          value={showAdvanced ? `${volatilityLabel(metrics.volatilityScore)} (${metrics.volatilityScore}/100)` : volatilityLabel(metrics.volatilityScore)}
        />
      </Card>

      <Card>
        <p className="mb-2 font-display text-lg font-medium text-harbor">
          {isFund ? 'About this fund' : isCrypto ? 'About this asset' : 'Company overview'}
        </p>
        <p className="text-[15px] leading-relaxed text-slate">{profile.overview}</p>
      </Card>
    </div>
  );
}
