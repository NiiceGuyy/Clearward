import { MOCK_TICKERS } from '@/lib/marketData/mockMarketData';
import type { AssetClass } from '@/types/domain';

export interface ResolvedTicker {
  symbol: string;
  name: string;
  assetClass: AssetClass;
  sector?: string;
  expenseRatioPct?: number;
  /** False when the symbol isn't in our known ticker universe — still addable, just without enriched data. */
  known: boolean;
}

/**
 * Resolves whatever the user typed into the ticker field into a full
 * holding record. "Cash" is special-cased since it isn't a ticker.
 * Anything not found in `MOCK_TICKERS` is still allowed — this is a
 * prototype with a small mock universe, so an unrecognized symbol is
 * added as-is under "Other" rather than blocking the user.
 */
export function resolveTickerInput(rawInput: string): ResolvedTicker {
  const input = rawInput.trim();
  const upper = input.toUpperCase();

  if (upper === 'CASH' || upper === 'USD') {
    return { symbol: 'Cash', name: 'Cash & Equivalents', assetClass: 'cash', known: true };
  }

  const match = MOCK_TICKERS.find((t) => t.symbol === upper);
  if (match) {
    return {
      symbol: match.symbol,
      name: match.name,
      assetClass: match.assetClass,
      sector: match.sector,
      expenseRatioPct: match.expenseRatioPct,
      known: true,
    };
  }

  return { symbol: upper, name: upper, assetClass: 'other', known: false };
}

/** Simple synchronous search over the known ticker universe, plus a "Cash" quick-pick. */
export function searchKnownTickers(query: string): ResolvedTicker[] {
  const q = query.trim().toLowerCase();
  const results: ResolvedTicker[] = [];

  if (!q || 'cash'.includes(q)) {
    results.push({ symbol: 'Cash', name: 'Cash & Equivalents', assetClass: 'cash', known: true });
  }

  const tickerMatches = (
    q ? MOCK_TICKERS.filter((t) => t.symbol.toLowerCase().includes(q) || t.name.toLowerCase().includes(q)) : MOCK_TICKERS
  ).map((t) => ({
    symbol: t.symbol,
    name: t.name,
    assetClass: t.assetClass,
    sector: t.sector,
    expenseRatioPct: t.expenseRatioPct,
    known: true,
  }));

  return [...results, ...tickerMatches].slice(0, 8);
}
