import type { TickerQuote } from '@/types/domain';

/** Same small seeded-PRNG pattern used by the other mock data generators in this app. */
function seededRandom(seed: number): () => number {
  let value = seed % 2147483647;
  if (value <= 0) value += 2147483646;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function hashSymbol(symbol: string): number {
  return symbol.split('').reduce((acc, ch) => acc + ch.charCodeAt(0) * 31, 7);
}

/** Sector-aware P/E range — growth sectors trade at higher multiples than staples/utilities in this mock model. */
const PE_RANGE_BY_SECTOR: Record<string, [number, number]> = {
  Technology: [28, 45],
  'Internet & Digital Advertising': [22, 32],
  Semiconductors: [30, 55],
  'Consumer Discretionary': [20, 40],
  'Consumer Staples': [18, 26],
  'Communication Services': [15, 28],
  Financials: [10, 16],
  Healthcare: [14, 26],
  Energy: [9, 15],
  Industrials: [16, 24],
  Materials: [18, 26],
  Utilities: [17, 22],
  'Real Estate': [15, 24],
};

/** Sector-aware dividend yield range, as a percentage. */
const DIVIDEND_RANGE_BY_SECTOR: Record<string, [number, number]> = {
  Technology: [0, 1],
  'Internet & Digital Advertising': [0, 0.5],
  Semiconductors: [0, 1.5],
  'Consumer Discretionary': [0, 1.5],
  'Consumer Staples': [2, 3.2],
  'Communication Services': [0.5, 5.5],
  Financials: [1.5, 3],
  Healthcare: [0.5, 3.5],
  Energy: [3, 4.5],
  Industrials: [1.5, 2.5],
  Materials: [1, 2],
  Utilities: [2.8, 3.8],
  'Real Estate': [3, 4.5],
};

export interface DerivedFundamentals {
  peRatio: number | undefined;
  dividendYieldPct: number;
  week52High: number;
  week52Low: number;
  avgVolume: number;
  volatilityScore: number;
}

/**
 * Derives plausible P/E, dividend yield, 52-week range, and average
 * volume for a ticker from its current price, sector, and asset
 * class. Deterministic per symbol (stable across renders), so this
 * behaves like real — if mock — data rather than reshuffling on every
 * page load.
 */
export function deriveFundamentals(ticker: TickerQuote): DerivedFundamentals {
  const rand = seededRandom(hashSymbol(ticker.symbol));

  const isStock = ticker.assetClass === 'stocks';
  const peRange = ticker.sector ? PE_RANGE_BY_SECTOR[ticker.sector] : undefined;
  const peRatio = isStock && peRange ? Math.round((peRange[0] + rand() * (peRange[1] - peRange[0])) * 10) / 10 : undefined;

  const divRange = ticker.sector ? DIVIDEND_RANGE_BY_SECTOR[ticker.sector] : undefined;
  const dividendYieldPct =
    isStock && divRange ? Math.round((divRange[0] + rand() * (divRange[1] - divRange[0])) * 100) / 100 : 0;

  // 52-week range: high is somewhat above current price, low is somewhat below —
  // spread scaled by the ticker's existing riskScore (higher risk → wider historical range).
  const spread = 0.08 + (ticker.riskScore / 100) * 0.35;
  const week52High = Math.round(ticker.price * (1 + spread * (0.5 + rand() * 0.6)) * 100) / 100;
  const week52Low = Math.round(ticker.price * (1 - spread * (0.5 + rand() * 0.6)) * 100) / 100;

  // Volume scaled loosely by asset class and price (mega caps / broad ETFs trade more).
  const baseVolume = ticker.assetClass === 'etf' ? 12_000_000 : ticker.assetClass === 'crypto' ? 0 : 6_000_000;
  const priceScale = ticker.price > 0 ? Math.max(0.3, Math.min(3, 200 / ticker.price)) : 1;
  const avgVolume = Math.round(baseVolume * priceScale * (0.6 + rand() * 0.9));

  return {
    peRatio,
    dividendYieldPct,
    week52High,
    week52Low,
    avgVolume,
    volatilityScore: ticker.riskScore,
  };
}
