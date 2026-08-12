import type { PricePoint, TickerQuote } from '@/types/domain';

/**
 * MOCK market data.
 *
 * This module is the ONLY place in the app that should know the data
 * is fake. Every function here mirrors the shape/signature a real
 * client (e.g. `lib/marketData/robinhoodClient.ts` or a REST market
 * data provider) would eventually expose — same function names,
 * same return types, swap the implementation and nothing upstream
 * needs to change.
 *
 * Prices below were sourced from real quotes as of August 11, 2026,
 * to make the prototype feel realistic. They are frozen at that
 * snapshot — they will NOT move on their own, and are not a live feed.
 * A real integration would replace this file with actual API calls.
 */

export const MOCK_TICKERS: TickerQuote[] = [
  // --- Broad-market ETFs & bond funds ---
  { symbol: 'VOO', name: 'Vanguard S&P 500 ETF', assetClass: 'etf', price: 693.86, changeAbs: 2.68, changePct: 0.39, riskScore: 42, sector: 'Broad Market', expenseRatioPct: 0.0003 },
  { symbol: 'VTI', name: 'Vanguard Total Stock Market ETF', assetClass: 'etf', price: 381.88, changeAbs: 0.15, changePct: 0.04, riskScore: 43, sector: 'Broad Market', expenseRatioPct: 0.0003 },
  { symbol: 'SPY', name: 'SPDR S&P 500 ETF Trust', assetClass: 'etf', price: 773.47, changeAbs: 0.23, changePct: 0.03, riskScore: 42, sector: 'Broad Market', expenseRatioPct: 0.000945 },
  { symbol: 'QQQ', name: 'Invesco QQQ Trust', assetClass: 'etf', price: 722.71, changeAbs: -0.29, changePct: -0.04, riskScore: 55, sector: 'Technology', expenseRatioPct: 0.002 },
  { symbol: 'IWM', name: 'iShares Russell 2000 ETF', assetClass: 'etf', price: 224.40, changeAbs: -1.08, changePct: -0.48, riskScore: 56, sector: 'Small Cap', expenseRatioPct: 0.0019 },
  { symbol: 'VXUS', name: 'Vanguard Total International Stock ETF', assetClass: 'etf', price: 63.12, changeAbs: 0.22, changePct: 0.35, riskScore: 47, sector: 'International', expenseRatioPct: 0.0005 },
  { symbol: 'SCHD', name: 'Schwab US Dividend Equity ETF', assetClass: 'etf', price: 33.90, changeAbs: 0.01, changePct: 0.03, riskScore: 38, sector: 'Dividend', expenseRatioPct: 0.0006 },
  { symbol: 'VNQ', name: 'Vanguard Real Estate ETF', assetClass: 'etf', price: 92.18, changeAbs: -0.44, changePct: -0.47, riskScore: 50, sector: 'Real Estate', expenseRatioPct: 0.0012 },
  { symbol: 'GLD', name: 'SPDR Gold Shares', assetClass: 'etf', price: 242.60, changeAbs: 1.05, changePct: 0.43, riskScore: 34, sector: 'Commodities', expenseRatioPct: 0.004 },
  { symbol: 'BND', name: 'Vanguard Total Bond Market ETF', assetClass: 'bonds', price: 73.88, changeAbs: 0.05, changePct: 0.07, riskScore: 18, sector: 'Fixed Income', expenseRatioPct: 0.0003 },
  { symbol: 'AGG', name: 'iShares Core U.S. Aggregate Bond ETF', assetClass: 'bonds', price: 99.05, changeAbs: 0.03, changePct: 0.03, riskScore: 17, sector: 'Fixed Income', expenseRatioPct: 0.0003 },
  { symbol: 'TLT', name: 'iShares 20+ Year Treasury Bond ETF', assetClass: 'bonds', price: 88.40, changeAbs: -0.62, changePct: -0.70, riskScore: 28, sector: 'Fixed Income', expenseRatioPct: 0.0015 },

  // --- Individual stocks ---
  // Technology
  { symbol: 'AAPL', name: 'Apple Inc.', assetClass: 'stocks', price: 255.78, changeAbs: -3.06, changePct: -1.18, riskScore: 52, sector: 'Technology' },
  { symbol: 'MSFT', name: 'Microsoft Corporation', assetClass: 'stocks', price: 401.32, changeAbs: 0.16, changePct: 0.04, riskScore: 48, sector: 'Technology' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', assetClass: 'stocks', price: 305.72, changeAbs: -1.62, changePct: -0.53, riskScore: 53, sector: 'Technology' },
  { symbol: 'ORCL', name: 'Oracle Corporation', assetClass: 'stocks', price: 160.14, changeAbs: 1.71, changePct: 1.08, riskScore: 46, sector: 'Technology' },
  { symbol: 'CRM', name: 'Salesforce, Inc.', assetClass: 'stocks', price: 342.10, changeAbs: -1.90, changePct: -0.55, riskScore: 52, sector: 'Technology' },
  { symbol: 'ADBE', name: 'Adobe Inc.', assetClass: 'stocks', price: 512.30, changeAbs: -3.20, changePct: -0.62, riskScore: 50, sector: 'Technology' },

  // Semiconductors
  { symbol: 'NVDA', name: 'NVIDIA Corporation', assetClass: 'stocks', price: 182.81, changeAbs: -2.60, changePct: -1.40, riskScore: 74, sector: 'Semiconductors' },
  { symbol: 'AVGO', name: 'Broadcom Inc.', assetClass: 'stocks', price: 325.17, changeAbs: -7.66, changePct: -2.30, riskScore: 68, sector: 'Semiconductors' },
  { symbol: 'MU', name: 'Micron Technology, Inc.', assetClass: 'stocks', price: 411.66, changeAbs: 16.98, changePct: 4.30, riskScore: 76, sector: 'Semiconductors' },
  { symbol: 'AMD', name: 'Advanced Micro Devices, Inc.', assetClass: 'stocks', price: 148.20, changeAbs: -2.10, changePct: -1.40, riskScore: 72, sector: 'Semiconductors' },
  { symbol: 'INTC', name: 'Intel Corporation', assetClass: 'stocks', price: 97.37, changeAbs: -2.35, changePct: -2.36, riskScore: 62, sector: 'Semiconductors' },

  // Consumer Discretionary
  { symbol: 'AMZN', name: 'Amazon.com, Inc.', assetClass: 'stocks', price: 198.79, changeAbs: -2.34, changePct: -1.16, riskScore: 58, sector: 'Consumer Discretionary' },
  { symbol: 'TSLA', name: 'Tesla, Inc.', assetClass: 'stocks', price: 417.44, changeAbs: 6.17, changePct: 1.50, riskScore: 78, sector: 'Consumer Discretionary' },
  { symbol: 'HD', name: 'The Home Depot, Inc.', assetClass: 'stocks', price: 391.05, changeAbs: 5.78, changePct: 1.50, riskScore: 39, sector: 'Consumer Discretionary' },
  { symbol: 'NKE', name: 'Nike, Inc.', assetClass: 'stocks', price: 78.15, changeAbs: -0.90, changePct: -1.14, riskScore: 46, sector: 'Consumer Discretionary' },
  { symbol: 'SBUX', name: 'Starbucks Corporation', assetClass: 'stocks', price: 96.40, changeAbs: 0.52, changePct: 0.54, riskScore: 43, sector: 'Consumer Discretionary' },

  // Consumer Staples
  { symbol: 'WMT', name: 'Walmart Inc.', assetClass: 'stocks', price: 133.89, changeAbs: 2.75, changePct: 2.10, riskScore: 28, sector: 'Consumer Staples' },
  { symbol: 'COST', name: 'Costco Wholesale Corporation', assetClass: 'stocks', price: 1018.48, changeAbs: 17.02, changePct: 1.70, riskScore: 33, sector: 'Consumer Staples' },
  { symbol: 'PG', name: 'Procter & Gamble Co.', assetClass: 'stocks', price: 160.07, changeAbs: 0.95, changePct: 0.60, riskScore: 23, sector: 'Consumer Staples' },
  { symbol: 'KO', name: 'The Coca-Cola Company', assetClass: 'stocks', price: 63.40, changeAbs: 0.14, changePct: 0.22, riskScore: 24, sector: 'Consumer Staples' },

  // Communication Services
  { symbol: 'META', name: 'Meta Platforms, Inc.', assetClass: 'stocks', price: 639.77, changeAbs: -21.80, changePct: -3.30, riskScore: 60, sector: 'Communication Services' },
  { symbol: 'NFLX', name: 'Netflix, Inc.', assetClass: 'stocks', price: 74.79, changeAbs: -1.50, changePct: -1.97, riskScore: 63, sector: 'Communication Services' },
  { symbol: 'DIS', name: 'The Walt Disney Company', assetClass: 'stocks', price: 103.51, changeAbs: 0.33, changePct: 0.32, riskScore: 47, sector: 'Communication Services' },
  { symbol: 'T', name: 'AT&T Inc.', assetClass: 'stocks', price: 22.40, changeAbs: 0.09, changePct: 0.40, riskScore: 33, sector: 'Communication Services' },

  // Financials
  { symbol: 'JPM', name: 'JPMorgan Chase & Co.', assetClass: 'stocks', price: 302.55, changeAbs: -20.01, changePct: -6.20, riskScore: 44, sector: 'Financials' },
  { symbol: 'V', name: 'Visa Inc.', assetClass: 'stocks', price: 314.08, changeAbs: -17.53, changePct: -5.30, riskScore: 40, sector: 'Financials' },
  { symbol: 'MA', name: 'Mastercard Incorporated', assetClass: 'stocks', price: 518.36, changeAbs: -30.20, changePct: -5.50, riskScore: 41, sector: 'Financials' },
  { symbol: 'BAC', name: 'Bank of America Corporation', assetClass: 'stocks', price: 63.81, changeAbs: -0.04, changePct: -0.06, riskScore: 42, sector: 'Financials' },
  { symbol: 'PYPL', name: 'PayPal Holdings, Inc.', assetClass: 'stocks', price: 78.20, changeAbs: -1.05, changePct: -1.32, riskScore: 55, sector: 'Financials' },

  // Healthcare
  { symbol: 'LLY', name: 'Eli Lilly and Company', assetClass: 'stocks', price: 1040.00, changeAbs: -17.98, changePct: -1.70, riskScore: 46, sector: 'Healthcare' },
  { symbol: 'JNJ', name: 'Johnson & Johnson', assetClass: 'stocks', price: 243.45, changeAbs: 3.36, changePct: 1.40, riskScore: 30, sector: 'Healthcare' },
  { symbol: 'ABBV', name: 'AbbVie Inc.', assetClass: 'stocks', price: 231.50, changeAbs: 8.05, changePct: 3.60, riskScore: 38, sector: 'Healthcare' },
  { symbol: 'UNH', name: 'UnitedHealth Group Inc.', assetClass: 'stocks', price: 408.30, changeAbs: -0.39, changePct: -0.10, riskScore: 45, sector: 'Healthcare' },
  { symbol: 'PFE', name: 'Pfizer Inc.', assetClass: 'stocks', price: 24.93, changeAbs: -0.10, changePct: -0.40, riskScore: 36, sector: 'Healthcare' },

  // Energy
  { symbol: 'XOM', name: 'Exxon Mobil Corporation', assetClass: 'stocks', price: 148.45, changeAbs: -0.59, changePct: -0.40, riskScore: 41, sector: 'Energy' },
  { symbol: 'CVX', name: 'Chevron Corporation', assetClass: 'stocks', price: 183.74, changeAbs: 2.89, changePct: 1.60, riskScore: 42, sector: 'Energy' },

  // Industrials
  { symbol: 'CAT', name: 'Caterpillar Inc.', assetClass: 'stocks', price: 845.39, changeAbs: 5.10, changePct: 0.61, riskScore: 47, sector: 'Industrials' },

  // Materials
  { symbol: 'LIN', name: 'Linde plc', assetClass: 'stocks', price: 506.11, changeAbs: -1.85, changePct: -0.36, riskScore: 32, sector: 'Materials' },

  // Utilities
  { symbol: 'NEE', name: 'NextEra Energy, Inc.', assetClass: 'stocks', price: 84.70, changeAbs: -0.19, changePct: -0.22, riskScore: 26, sector: 'Utilities' },

  // Real Estate
  { symbol: 'PLD', name: 'Prologis, Inc.', assetClass: 'stocks', price: 137.57, changeAbs: 1.00, changePct: 0.73, riskScore: 40, sector: 'Real Estate' },

  // --- Crypto ---
  { symbol: 'BTC', name: 'Bitcoin', assetClass: 'crypto', price: 64230.00, changeAbs: -820.50, changePct: -1.26, riskScore: 92, sector: 'Crypto' },
  { symbol: 'ETH', name: 'Ethereum', assetClass: 'crypto', price: 3320.10, changeAbs: -54.20, changePct: -1.61, riskScore: 88, sector: 'Crypto' },
  { symbol: 'SOL', name: 'Solana', assetClass: 'crypto', price: 148.75, changeAbs: 6.20, changePct: 4.35, riskScore: 95, sector: 'Crypto' },
  { symbol: 'DOGE', name: 'Dogecoin', assetClass: 'crypto', price: 0.18, changeAbs: -0.006, changePct: -3.23, riskScore: 97, sector: 'Crypto' },
];

/** Simple seeded pseudo-random so mock charts are stable across renders. */
function seededRandom(seed: number): () => number {
  let value = seed % 2147483647;
  if (value <= 0) value += 2147483646;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

/**
 * Generates a plausible daily price history ending at `endPrice`, using
 * a random walk seeded by the symbol so the same ticker always renders
 * the same mock chart within a session.
 */
export function getMockPriceHistory(
  symbol: string,
  endPrice: number,
  days = 180,
  annualVolatilityPct = 25,
): PricePoint[] {
  const seed = symbol.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0) + days;
  const rand = seededRandom(seed);
  const dailyVol = annualVolatilityPct / 100 / Math.sqrt(252);

  const returns: number[] = [];
  for (let i = 0; i < days; i++) {
    const shock = (rand() - 0.5) * 2 * dailyVol;
    returns.push(shock);
  }

  // Walk backward from the known end price so the series lands exactly
  // on today's mock quote.
  const prices: number[] = [endPrice];
  for (let i = days - 1; i >= 0; i--) {
    const prev = prices[0] / (1 + returns[i]);
    prices.unshift(Math.max(0.01, prev));
  }

  const today = new Date();
  return prices.map((close, idx) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (prices.length - 1 - idx));
    return { date: date.toISOString().slice(0, 10), close: Math.round(close * 100) / 100 };
  });
}

export async function fetchTickerQuote(symbol: string): Promise<TickerQuote | undefined> {
  // Simulated network latency so loading states can be built/tested now.
  await new Promise((r) => setTimeout(r, 150));
  return MOCK_TICKERS.find((t) => t.symbol === symbol.toUpperCase());
}

export async function searchTickers(query: string): Promise<TickerQuote[]> {
  await new Promise((r) => setTimeout(r, 120));
  const q = query.trim().toLowerCase();
  if (!q) return MOCK_TICKERS;
  return MOCK_TICKERS.filter(
    (t) => t.symbol.toLowerCase().includes(q) || t.name.toLowerCase().includes(q),
  );
}
