import { MOCK_TICKERS } from '@/lib/marketData/mockMarketData';
import { COMPANY_PROFILES } from './companyProfiles';
import { deriveFundamentals } from './fundamentals';
import { FUND_DETAILS } from './fundDetails';
import type {
  CompanyProfile,
  FinancialMetrics,
  FundDetails,
  HistoricalPricePoint,
  StockQuote,
  TickerSearchResult,
  TimeRange,
} from './types';

/**
 * services/marketData — the app's single market-data abstraction.
 *
 * Every function here is implemented against `MOCK_TICKERS` today.
 * That's a deliberate seam: nothing outside this file (or its sibling
 * `companyProfiles.ts` / `fundamentals.ts`) knows the data is mock.
 * To go live later, replace the bodies of these five functions with
 * real API calls — the return types and function signatures are
 * already what a real integration would need to match.
 *
 * IMPORTANT: this is mock data, not a live feed. Prices are frozen at
 * a point-in-time snapshot (see `lib/marketData/mockMarketData.ts` for
 * the sourcing note) and will not move on their own. Every place in
 * the UI that displays this data should make that clear rather than
 * implying it's real-time.
 */

const MOCK_LATENCY_MS = 150;
function delay<T>(value: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), MOCK_LATENCY_MS));
}

/** Search by ticker symbol or company/fund name. */
export async function searchTicker(query: string): Promise<TickerSearchResult[]> {
  const q = query.trim().toLowerCase();
  const results = !q
    ? MOCK_TICKERS
    : MOCK_TICKERS.filter((t) => t.symbol.toLowerCase().includes(q) || t.name.toLowerCase().includes(q));

  return delay(
    results.slice(0, 12).map((t) => ({ symbol: t.symbol, name: t.name, assetClass: t.assetClass })),
  );
}

/** Current (mock) quote for a single symbol. */
export async function getStockQuote(symbol: string): Promise<StockQuote | null> {
  const ticker = MOCK_TICKERS.find((t) => t.symbol === symbol.toUpperCase());
  if (!ticker) return delay(null);

  return delay({
    symbol: ticker.symbol,
    name: ticker.name,
    assetClass: ticker.assetClass,
    price: ticker.price,
    changeAbs: ticker.changeAbs,
    changePct: ticker.changePct,
    asOf: new Date().toISOString(),
  });
}

const RANGE_CONFIG: Record<TimeRange, { days: number; points: number; intraday?: boolean }> = {
  '1D': { days: 1, points: 14, intraday: true },
  '1W': { days: 7, points: 7 },
  '1M': { days: 30, points: 22 },
  '6M': { days: 182, points: 26 },
  '1Y': { days: 365, points: 52 },
  '5Y': { days: 365 * 5, points: 60 },
  Max: { days: 365 * 8, points: 72 },
};

function seededRandom(seed: number): () => number {
  let value = seed % 2147483647;
  if (value <= 0) value += 2147483646;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

/** Illustrative historical price series for a symbol over a given range. Mock data — see module note above. */
export async function getHistoricalPrices(symbol: string, range: TimeRange): Promise<HistoricalPricePoint[]> {
  const ticker = MOCK_TICKERS.find((t) => t.symbol === symbol.toUpperCase());
  if (!ticker) return delay([]);

  const { days, points, intraday } = RANGE_CONFIG[range];
  const seed = symbol.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0) + days;
  const rand = seededRandom(seed);
  const dailyVol = 0.012 + (ticker.riskScore / 100) * 0.02;
  const stepDays = days / points;

  const logValues: number[] = [Math.log(Math.max(0.01, ticker.price))];
  for (let i = 1; i < points; i++) {
    const shock = (rand() - 0.5) * 2 * dailyVol * Math.sqrt(Math.max(stepDays, 0.05));
    logValues.push(logValues[i - 1] - shock);
  }
  logValues.reverse();

  const now = new Date();
  return delay(
    logValues.map((logV, i) => {
      let label: string;
      if (intraday) {
        const minutesAgo = Math.round((points - 1 - i) * ((6.5 * 60) / points));
        const t = new Date(now);
        t.setHours(9, 30, 0, 0);
        t.setMinutes(t.getMinutes() + (6.5 * 60 - minutesAgo));
        label = t.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
      } else {
        const daysAgo = Math.round((points - 1 - i) * stepDays);
        const d = new Date(now);
        d.setDate(now.getDate() - daysAgo);
        label =
          days <= 30
            ? d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
            : d.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
      }
      return { label, value: Math.round(Math.exp(logV) * 100) / 100 };
    }),
  );
}

/** Beginner-friendly profile: what the company/fund/asset actually is. */
export async function getCompanyProfile(symbol: string): Promise<CompanyProfile | null> {
  const ticker = MOCK_TICKERS.find((t) => t.symbol === symbol.toUpperCase());
  if (!ticker) return delay(null);

  const profile = COMPANY_PROFILES[ticker.symbol];
  return delay({
    symbol: ticker.symbol,
    name: ticker.name,
    assetClass: ticker.assetClass,
    sector: ticker.sector,
    industry: profile?.industry,
    overview: profile?.overview ?? `${ticker.name} — overview not yet available.`,
  });
}

/** Financial metrics: market cap, P/E, dividend yield, expense ratio, 52-week range, volume, volatility. */
export async function getFinancialMetrics(symbol: string): Promise<FinancialMetrics | null> {
  const ticker = MOCK_TICKERS.find((t) => t.symbol === symbol.toUpperCase());
  if (!ticker) return delay(null);

  const derived = deriveFundamentals(ticker);
  const profile = COMPANY_PROFILES[ticker.symbol];

  return delay({
    symbol: ticker.symbol,
    marketCapB: profile?.marketCapB,
    peRatio: derived.peRatio,
    dividendYieldPct: derived.dividendYieldPct,
    expenseRatioPct: ticker.expenseRatioPct ? ticker.expenseRatioPct * 100 : undefined,
    week52High: derived.week52High,
    week52Low: derived.week52Low,
    avgVolume: derived.avgVolume,
    volatilityScore: derived.volatilityScore,
  });
}

/**
 * Fund composition (holding count + top sector exposure) — used by
 * Investment Comparison. For individual stocks, which aren't in
 * `FUND_DETAILS`, this derives the equivalent automatically: a stock
 * "holds" just itself, 100% exposed to its own sector.
 */
export async function getFundDetails(symbol: string): Promise<FundDetails | null> {
  const ticker = MOCK_TICKERS.find((t) => t.symbol === symbol.toUpperCase());
  if (!ticker) return delay(null);

  const known = FUND_DETAILS[ticker.symbol];
  if (known) {
    return delay({ symbol: ticker.symbol, ...known });
  }

  return delay({
    symbol: ticker.symbol,
    numberOfHoldings: 1,
    topSectors: ticker.sector ? [{ sector: ticker.sector, pct: 100 }] : [],
  });
}
