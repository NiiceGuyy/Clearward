/**
 * Shared domain types. These describe the SHAPE of financial data the
 * app works with, independent of where that data comes from (mock
 * generator today, a real market-data/brokerage API later).
 */

export type AssetClass = 'stocks' | 'etf' | 'bonds' | 'crypto' | 'cash' | 'other';

export interface TickerQuote {
  symbol: string;
  name: string;
  assetClass: AssetClass;
  price: number;
  changeAbs: number;
  changePct: number;
  /** Simple 1-100 "how bumpy is this asset" heuristic, education-only. */
  riskScore: number;
  marketCapLabel?: string;
  sector?: string;
  /** Annual fund expense ratio, as a decimal (0.0003 = 0.03%). Only applies to funds/ETFs. */
  expenseRatioPct?: number;
}

export interface PricePoint {
  date: string; // ISO date
  close: number;
}

export interface Holding {
  id: string;
  symbol: string;
  name: string;
  assetClass: AssetClass;
  shares: number;
  avgCostBasis: number;
  currentPrice: number;
}

export interface Transaction {
  id: string;
  date: string; // ISO date
  description: string;
  category: string;
  amount: number; // negative = expense, positive = income
}

export type GoalCategory =
  | 'emergency-fund'
  | 'first-home'
  | 'car'
  | 'vacation'
  | 'retirement'
  | 'college'
  | 'financial-independence'
  | 'custom';

export interface FinancialGoal {
  id: string;
  category: GoalCategory;
  name: string;
  targetAmount: number;
  currentAmount: number;
  monthlyContribution: number;
  targetDate?: string;
  /** Optional override icon key, used by the landing-page preview; the real Goals page derives its icon from `category`. */
  icon?: string;
}

export type ExperienceLevel = 'beginner' | 'basic' | 'intermediate' | 'advanced' | 'expert';
export type ConfidenceLevel = 'low' | 'somewhat' | 'confident' | 'very_confident';
export type RiskComfort = 'uncomfortable' | 'nervous' | 'okay' | 'opportunity';
export type TimeHorizon = 'lt2' | '2to5' | '5to10' | '10to20' | '20plus' | 'unsure';

export interface UserProfile {
  name: string;
  onboardingComplete: boolean;
  /** How familiar the user says they are with investing. */
  experience: ExperienceLevel | null;
  /** Self-reported confidence about finances generally. */
  confidence: ConfidenceLevel | null;
  /** What the user wants to accomplish — multi-select. */
  goals: string[];
  /** What the user currently holds, if anything — multi-select. */
  currentInvestments: string[];
  /**
   * Reaction to a hypothetical $10k → $8k drawdown. This is a rough,
   * self-reported comfort signal — explicitly NOT a definitive
   * risk-tolerance determination.
   */
  riskComfort: RiskComfort | null;
  /** When the user expects to need this money. */
  timeHorizon: TimeHorizon | null;
  /** Optional — never required. */
  age: number | null;
}

/* ------------------------------------------------------------------
   Budget & net worth (Phase 3)
------------------------------------------------------------------- */

export interface IncomeInput {
  incomeFrequency: 'monthly' | 'annual';
  incomeAmount: number;
  otherIncome: number;
}

export type ExpenseCategory =
  | 'housing'
  | 'transportation'
  | 'food'
  | 'utilities'
  | 'insurance'
  | 'subscriptions'
  | 'entertainment'
  | 'debtPayments'
  | 'other';

export type AssetCategory = 'cash' | 'investments' | 'retirement' | 'realEstate' | 'vehicles' | 'other';

export type LiabilityCategory = 'creditCards' | 'studentLoans' | 'autoLoans' | 'mortgage' | 'otherDebt';

export interface EmergencyFundInput {
  monthlyEssentialExpenses: number;
  currentSavings: number;
}

/* ------------------------------------------------------------------
   Portfolio tracker (Phase 5)
------------------------------------------------------------------- */

/**
 * A holding the user has actually entered. For recognized tickers,
 * the user enters `shares` and the current value is calculated
 * automatically from the mock market price (`getHoldingValue` in
 * `lib/portfolio/holdingValue.ts`). For Cash or symbols outside our
 * mock ticker universe — where there's no price to multiply against —
 * `dollarValue` is entered directly instead. Exactly one of the two
 * is set per holding.
 */
export interface PortfolioHolding {
  id: string;
  symbol: string;
  name: string;
  assetClass: AssetClass;
  sector?: string;
  shares?: number;
  dollarValue?: number;
}
