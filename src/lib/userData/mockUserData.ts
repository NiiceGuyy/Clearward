import type { FinancialGoal, Holding, Transaction } from '@/types/domain';

/**
 * MOCK user data: portfolio holdings, transactions, and goals.
 *
 * Like `lib/marketData/mockMarketData.ts`, this is a stand-in for a
 * future real integration (a brokerage connector, a bank-linking
 * provider, or the app's own persisted user data). Keeping it isolated
 * here means the rest of the app never has to know it's fake.
 */

export const MOCK_HOLDINGS: Holding[] = [
  { id: 'h1', symbol: 'VOO', name: 'Vanguard S&P 500 ETF', assetClass: 'etf', shares: 12, avgCostBasis: 461.2, currentPrice: 512.34 },
  { id: 'h2', symbol: 'AAPL', name: 'Apple Inc.', assetClass: 'stocks', shares: 8, avgCostBasis: 198.5, currentPrice: 231.02 },
  { id: 'h3', symbol: 'BND', name: 'Vanguard Total Bond Market ETF', assetClass: 'bonds', shares: 25, avgCostBasis: 75.1, currentPrice: 73.88 },
  { id: 'h4', symbol: 'BTC', name: 'Bitcoin', assetClass: 'crypto', shares: 0.05, avgCostBasis: 52000, currentPrice: 61230.55 },
  { id: 'h5', symbol: 'Cash', name: 'Cash & Equivalents', assetClass: 'cash', shares: 1, avgCostBasis: 2140, currentPrice: 2140 },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 't1', date: daysAgo(1), description: 'Paycheck', category: 'Income', amount: 2450 },
  { id: 't2', date: daysAgo(2), description: 'Rent', category: 'Housing', amount: -1450 },
  { id: 't3', date: daysAgo(2), description: 'Whole Foods', category: 'Groceries', amount: -87.32 },
  { id: 't4', date: daysAgo(4), description: 'Electric Bill', category: 'Utilities', amount: -64.1 },
  { id: 't5', date: daysAgo(5), description: 'Coffee', category: 'Dining', amount: -6.75 },
  { id: 't6', date: daysAgo(6), description: 'Transfer to Investing', category: 'Savings', amount: -400 },
  { id: 't7', date: daysAgo(8), description: 'Gym Membership', category: 'Health', amount: -45 },
  { id: 't8', date: daysAgo(9), description: 'Gas Station', category: 'Transportation', amount: -52.4 },
  { id: 't9', date: daysAgo(12), description: 'Freelance Payment', category: 'Income', amount: 300 },
  { id: 't10', date: daysAgo(14), description: 'Streaming Subscriptions', category: 'Entertainment', amount: -28.97 },
];

export const MOCK_GOALS: FinancialGoal[] = [
  { id: 'g1', category: 'emergency-fund', name: 'Emergency fund', targetAmount: 10000, currentAmount: 6400, monthlyContribution: 400, targetDate: monthsFromNow(6), icon: 'shield' },
  { id: 'g2', category: 'first-home', name: 'House down payment', targetAmount: 60000, currentAmount: 14200, monthlyContribution: 900, targetDate: monthsFromNow(36), icon: 'home' },
  { id: 'g3', category: 'vacation', name: 'Trip to Japan', targetAmount: 4500, currentAmount: 3100, monthlyContribution: 300, targetDate: monthsFromNow(4), icon: 'plane' },
];

function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
}

function monthsFromNow(n: number): string {
  const d = new Date();
  d.setMonth(d.getMonth() + n);
  return d.toISOString().slice(0, 10);
}

export async function fetchHoldings(): Promise<Holding[]> {
  await new Promise((r) => setTimeout(r, 150));
  return MOCK_HOLDINGS;
}

export async function fetchTransactions(): Promise<Transaction[]> {
  await new Promise((r) => setTimeout(r, 120));
  return MOCK_TRANSACTIONS;
}

export async function fetchGoals(): Promise<FinancialGoal[]> {
  await new Promise((r) => setTimeout(r, 100));
  return MOCK_GOALS;
}
