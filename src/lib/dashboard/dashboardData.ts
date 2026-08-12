import type { AssetCategory, ExpenseCategory, LiabilityCategory } from '@/types/domain';

/** Friendly labels for every budget/net-worth form field, kept in one place. */
export const EXPENSE_LABELS: Record<ExpenseCategory, string> = {
  housing: 'Housing',
  transportation: 'Transportation',
  food: 'Food',
  utilities: 'Utilities',
  insurance: 'Insurance',
  subscriptions: 'Subscriptions',
  entertainment: 'Entertainment',
  debtPayments: 'Debt payments',
  other: 'Other',
};

export const ASSET_LABELS: Record<AssetCategory, string> = {
  cash: 'Cash',
  investments: 'Investments',
  retirement: 'Retirement',
  realEstate: 'Real estate',
  vehicles: 'Vehicles',
  other: 'Other',
};

export const LIABILITY_LABELS: Record<LiabilityCategory, string> = {
  creditCards: 'Credit cards',
  studentLoans: 'Student loans',
  autoLoans: 'Auto loans',
  mortgage: 'Mortgage',
  otherDebt: 'Other debt',
};

/**
 * A realistic example financial snapshot, shown until the user has
 * entered their own numbers. Clearly labeled as an example in the UI
 * — never presented as if it were the user's real data.
 */
export const MOCK_SNAPSHOT = {
  netWorth: 72450,
  investments: 48200,
  savings: 14250,
  debt: 10000,
  monthlyIncome: 5200,
  monthlyExpenses: 3450,
  monthlyAvailable: 1750,
};

/** The default educational example split used in Money Allocation. */
export const DEFAULT_ALLOCATION_SPLITS = [
  { label: 'Emergency fund', pct: 0.2 },
  { label: 'Debt payoff', pct: 0.2 },
  { label: 'Investing', pct: 0.3 },
  { label: 'Short-term savings', pct: 0.15 },
  { label: 'Spending', pct: 0.15 },
];
