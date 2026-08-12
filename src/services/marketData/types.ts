import type { AssetClass } from '@/types/domain';

/**
 * Shared types for the `services/marketData` abstraction. Every
 * function in this service returns these shapes regardless of
 * whether the underlying implementation is mock data (today) or a
 * real market-data API (later) — callers never need to change.
 */

export interface TickerSearchResult {
  symbol: string;
  name: string;
  assetClass: AssetClass;
}

export interface StockQuote {
  symbol: string;
  name: string;
  assetClass: AssetClass;
  price: number;
  changeAbs: number;
  changePct: number;
  asOf: string; // ISO timestamp — when this mock quote was generated
}

export type TimeRange = '1D' | '1W' | '1M' | '6M' | '1Y' | '5Y' | 'Max';

export interface HistoricalPricePoint {
  label: string;
  value: number;
}

export interface CompanyProfile {
  symbol: string;
  name: string;
  assetClass: AssetClass;
  sector?: string;
  industry?: string;
  /** Beginner-friendly, plain-language description of what the company/fund/asset actually is. */
  overview: string;
}

export interface FinancialMetrics {
  symbol: string;
  marketCapB?: number; // in billions — stocks only
  peRatio?: number; // stocks only
  dividendYieldPct?: number; // stocks and dividend-paying funds
  expenseRatioPct?: number; // funds only
  week52High: number;
  week52Low: number;
  avgVolume: number;
  /** 0–100 heuristic, same scale used elsewhere in the app — not a market prediction. */
  volatilityScore: number;
}

export interface FundDetails {
  symbol: string;
  numberOfHoldings: number;
  topSectors: { sector: string; pct: number }[];
}
