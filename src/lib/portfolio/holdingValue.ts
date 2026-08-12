import { MOCK_TICKERS } from '@/lib/marketData/mockMarketData';
import type { PortfolioHolding } from '@/types/domain';

/**
 * Looks up the current mock price for a symbol, if we track one.
 * This is the one place that would change if a real market-data API
 * replaced the mock ticker list — everything else in the portfolio
 * feature calls `getHoldingValue` and never touches price directly.
 */
export function getCurrentPrice(symbol: string): number | null {
  const match = MOCK_TICKERS.find((t) => t.symbol === symbol);
  return match ? match.price : null;
}

/**
 * Calculates a holding's current dollar value. Shares-based holdings
 * are automatically priced against the current mock market price;
 * dollar-based holdings (Cash, or anything without a tracked price)
 * use the value the user entered directly.
 */
export function getHoldingValue(holding: PortfolioHolding): number {
  if (typeof holding.shares === 'number') {
    const price = getCurrentPrice(holding.symbol);
    return price !== null ? holding.shares * price : 0;
  }
  return holding.dollarValue ?? 0;
}

/** Human-readable "12 shares @ $512.34" line for a holding row; null for dollar-based holdings. */
export function getHoldingSubtitle(holding: PortfolioHolding): string | null {
  if (typeof holding.shares === 'number') {
    const price = getCurrentPrice(holding.symbol);
    const shareLabel = `${holding.shares.toLocaleString('en-US', { maximumFractionDigits: 4 })} share${holding.shares === 1 ? '' : 's'}`;
    return price !== null ? `${shareLabel} @ $${price.toLocaleString('en-US')}` : shareLabel;
  }
  return null;
}
