/**
 * Mock fund composition data — number of underlying holdings and top
 * sector exposure — for the ETF/bond tickers in our mock universe.
 * Individual stocks don't need this (a single stock's "holdings" is
 * just itself, and its "sector exposure" is 100% its own sector),
 * so `getFundDetails` in the service layer falls back to deriving
 * that automatically rather than requiring an entry here for every stock.
 */

export interface FundDetailEntry {
  numberOfHoldings: number;
  topSectors: { sector: string; pct: number }[];
}

export const FUND_DETAILS: Record<string, FundDetailEntry> = {
  VOO: {
    numberOfHoldings: 503,
    topSectors: [
      { sector: 'Technology', pct: 32 },
      { sector: 'Financials', pct: 13 },
      { sector: 'Healthcare', pct: 11 },
      { sector: 'Consumer Discretionary', pct: 10 },
    ],
  },
  VTI: {
    numberOfHoldings: 3700,
    topSectors: [
      { sector: 'Technology', pct: 30 },
      { sector: 'Financials', pct: 13 },
      { sector: 'Healthcare', pct: 12 },
      { sector: 'Industrials', pct: 10 },
    ],
  },
  SPY: {
    numberOfHoldings: 503,
    topSectors: [
      { sector: 'Technology', pct: 32 },
      { sector: 'Financials', pct: 13 },
      { sector: 'Healthcare', pct: 11 },
      { sector: 'Consumer Discretionary', pct: 10 },
    ],
  },
  QQQ: {
    numberOfHoldings: 101,
    topSectors: [
      { sector: 'Technology', pct: 58 },
      { sector: 'Consumer Discretionary', pct: 18 },
      { sector: 'Communication Services', pct: 15 },
      { sector: 'Healthcare', pct: 6 },
    ],
  },
  IWM: {
    numberOfHoldings: 1960,
    topSectors: [
      { sector: 'Financials', pct: 18 },
      { sector: 'Healthcare', pct: 16 },
      { sector: 'Industrials', pct: 15 },
      { sector: 'Technology', pct: 14 },
    ],
  },
  VXUS: {
    numberOfHoldings: 8600,
    topSectors: [
      { sector: 'Financials', pct: 20 },
      { sector: 'Industrials', pct: 15 },
      { sector: 'Technology', pct: 13 },
      { sector: 'Consumer Discretionary', pct: 11 },
    ],
  },
  SCHD: {
    numberOfHoldings: 104,
    topSectors: [
      { sector: 'Financials', pct: 20 },
      { sector: 'Healthcare', pct: 15 },
      { sector: 'Consumer Staples', pct: 14 },
      { sector: 'Industrials', pct: 13 },
    ],
  },
  VNQ: {
    numberOfHoldings: 160,
    topSectors: [{ sector: 'Real Estate', pct: 100 }],
  },
  GLD: {
    numberOfHoldings: 1,
    topSectors: [{ sector: 'Commodities', pct: 100 }],
  },
  BND: {
    numberOfHoldings: 11000,
    topSectors: [{ sector: 'Fixed Income', pct: 100 }],
  },
  AGG: {
    numberOfHoldings: 13000,
    topSectors: [{ sector: 'Fixed Income', pct: 100 }],
  },
  TLT: {
    numberOfHoldings: 40,
    topSectors: [{ sector: 'Fixed Income', pct: 100 }],
  },
};
