/**
 * Financial calculation utilities.
 *
 * These are pure, framework-agnostic functions with no side effects.
 * They never fetch data, never format for display (see `formatters.ts`
 * for that), and never talk to the UI layer. This keeps them trivially
 * testable and safe to reuse across every feature (dashboard, goal
 * tracker, compound-growth simulator, "what if" scenarios, etc).
 *
 * Educational note: every function here produces an ESTIMATE or
 * HYPOTHETICAL projection, never a guarantee. Consumers of this module
 * should surface that language in the UI — see `lib/finance/language.ts`.
 */

export interface CompoundGrowthInput {
  /** Starting balance, in dollars. */
  principal: number;
  /** Additional contribution added each period (e.g. monthly deposit). */
  contributionPerPeriod?: number;
  /** Estimated annual rate of return, as a decimal (7% = 0.07). */
  annualRatePct: number;
  /** Number of years to project. */
  years: number;
  /** Contribution/compounding frequency per year. Default monthly (12). */
  periodsPerYear?: number;
}

export interface GrowthPoint {
  period: number;
  year: number;
  /** Total contributed principal (starting + all contributions) so far. */
  totalContributed: number;
  /** Cumulative estimated growth (interest/returns) so far. */
  totalGrowth: number;
  /** totalContributed + totalGrowth */
  balance: number;
}

/**
 * Projects hypothetical compound growth of an investment over time,
 * with optional periodic contributions. Returns a full time series
 * (one point per period) so callers can chart the trajectory, not
 * just the end value.
 *
 * This is a deterministic estimate assuming a constant rate of
 * return — real markets fluctuate. Always pair with "hypothetical" /
 * "estimated" language in the UI.
 */
export function calculateCompoundGrowth(input: CompoundGrowthInput): GrowthPoint[] {
  const {
    principal,
    contributionPerPeriod = 0,
    annualRatePct,
    years,
    periodsPerYear = 12,
  } = input;

  const totalPeriods = Math.max(0, Math.round(years * periodsPerYear));
  const ratePerPeriod = annualRatePct / periodsPerYear;

  const series: GrowthPoint[] = [];
  let balance = principal;
  let totalContributed = principal;

  series.push({
    period: 0,
    year: 0,
    totalContributed,
    totalGrowth: 0,
    balance,
  });

  for (let period = 1; period <= totalPeriods; period++) {
    balance = balance * (1 + ratePerPeriod) + contributionPerPeriod;
    totalContributed += contributionPerPeriod;

    series.push({
      period,
      year: Math.round((period / periodsPerYear) * 100) / 100,
      totalContributed,
      totalGrowth: balance - totalContributed,
      balance,
    });
  }

  return series;
}

/**
 * Computes the future value of a single lump sum, no contributions.
 * A thin, explicit wrapper over the standard FV formula, useful when
 * callers just need one number (e.g. "what if?" scenario headline)
 * rather than a full time series.
 */
export function calculateFutureValue(params: {
  presentValue: number;
  annualRatePct: number;
  years: number;
  periodsPerYear?: number;
}): number {
  const { presentValue, annualRatePct, years, periodsPerYear = 12 } = params;
  const ratePerPeriod = annualRatePct / periodsPerYear;
  const totalPeriods = years * periodsPerYear;
  return presentValue * Math.pow(1 + ratePerPeriod, totalPeriods);
}

export interface HoldingInput {
  symbol: string;
  /** Current market value of this holding, in dollars. */
  marketValue: number;
  /** Optional grouping, e.g. "stocks" | "etf" | "crypto" | "cash". */
  assetClass?: string;
}

export interface AllocationSlice {
  symbol: string;
  assetClass: string;
  marketValue: number;
  /** Share of the total portfolio, 0–1. */
  weight: number;
  /** Share of the total portfolio, 0–100, rounded to 1 decimal. */
  weightPct: number;
}

/**
 * Calculates how a portfolio is allocated across holdings, as both
 * raw weights (0–1) and rounded percentages for display. Purely a
 * description of the current mix — it does not judge whether the
 * allocation is "good" or recommend a target allocation.
 */
export function calculatePortfolioAllocation(holdings: HoldingInput[]): AllocationSlice[] {
  const total = holdings.reduce((sum, h) => sum + h.marketValue, 0);

  if (total <= 0) {
    return holdings.map((h) => ({
      symbol: h.symbol,
      assetClass: h.assetClass ?? 'other',
      marketValue: h.marketValue,
      weight: 0,
      weightPct: 0,
    }));
  }

  return holdings
    .map((h) => {
      const weight = h.marketValue / total;
      return {
        symbol: h.symbol,
        assetClass: h.assetClass ?? 'other',
        marketValue: h.marketValue,
        weight,
        weightPct: Math.round(weight * 1000) / 10,
      };
    })
    .sort((a, b) => b.marketValue - a.marketValue);
}

export interface NetWorthInput {
  /** Cash, investments, property, etc. */
  assets: { label: string; value: number }[];
  /** Credit cards, loans, mortgages, etc. */
  liabilities: { label: string; value: number }[];
}

export interface NetWorthResult {
  totalAssets: number;
  totalLiabilities: number;
  netWorth: number;
}

/**
 * Calculates net worth as total assets minus total liabilities.
 * Deliberately simple and transparent — no hidden weighting — so the
 * user can see exactly how the number was built.
 */
export function calculateNetWorth(input: NetWorthInput): NetWorthResult {
  const totalAssets = input.assets.reduce((sum, a) => sum + a.value, 0);
  const totalLiabilities = input.liabilities.reduce((sum, l) => sum + l.value, 0);
  return {
    totalAssets,
    totalLiabilities,
    netWorth: totalAssets - totalLiabilities,
  };
}

/**
 * Calculates savings rate as the share of income kept rather than
 * spent, expressed as a decimal (0–1) and clamped to a sane range so
 * odd inputs (e.g. income of 0) never produce Infinity/NaN in the UI.
 */
export function calculateSavingsRate(params: {
  monthlyIncome: number;
  monthlyExpenses: number;
}): { savedAmount: number; savingsRate: number; savingsRatePct: number } {
  const { monthlyIncome, monthlyExpenses } = params;
  const savedAmount = monthlyIncome - monthlyExpenses;

  if (monthlyIncome <= 0) {
    return { savedAmount, savingsRate: 0, savingsRatePct: 0 };
  }

  const savingsRate = savedAmount / monthlyIncome;
  return {
    savedAmount,
    savingsRate,
    savingsRatePct: Math.round(savingsRate * 1000) / 10,
  };
}

export interface GoalProgressInput {
  targetAmount: number;
  currentAmount: number;
  /** Optional target date, used to estimate pace. */
  targetDate?: string | Date;
}

export interface GoalProgressResult {
  progressRatio: number;
  progressPct: number;
  amountRemaining: number;
  isComplete: boolean;
  /** Days remaining until targetDate, if provided. Null otherwise. */
  daysRemaining: number | null;
  /** Suggested monthly contribution to hit the goal on time, if a date was given. */
  suggestedMonthlyContribution: number | null;
}

/**
 * Calculates progress toward a savings/investment goal (e.g. "Emergency
 * fund", "House down payment"), plus — if a target date is supplied —
 * a suggested monthly contribution to stay on pace. This is a simple
 * linear estimate, not a guarantee of investment performance.
 */
export function calculateGoalProgress(input: GoalProgressInput): GoalProgressResult {
  const { targetAmount, currentAmount, targetDate } = input;

  const progressRatio =
    targetAmount > 0 ? Math.min(1, Math.max(0, currentAmount / targetAmount)) : 0;
  const amountRemaining = Math.max(0, targetAmount - currentAmount);

  let daysRemaining: number | null = null;
  let suggestedMonthlyContribution: number | null = null;

  if (targetDate) {
    const target = new Date(targetDate);
    const now = new Date();
    const msRemaining = target.getTime() - now.getTime();
    daysRemaining = Math.max(0, Math.ceil(msRemaining / (1000 * 60 * 60 * 24)));

    const monthsRemaining = Math.max(1, daysRemaining / 30.44);
    suggestedMonthlyContribution = amountRemaining / monthsRemaining;
  }

  return {
    progressRatio,
    progressPct: Math.round(progressRatio * 1000) / 10,
    amountRemaining,
    isComplete: currentAmount >= targetAmount && targetAmount > 0,
    daysRemaining,
    suggestedMonthlyContribution,
  };
}

/**
 * Estimates a simple risk score (0–100) for a portfolio based on the
 * weighted volatility of its asset classes. This is a rough,
 * educational heuristic — not a substitute for professional risk
 * analysis — intended to help beginners get an intuitive feel for
 * "how bumpy might this ride be," not to predict outcomes.
 */
const ASSET_CLASS_VOLATILITY: Record<string, number> = {
  cash: 2,
  bonds: 20,
  etf: 45,
  stocks: 60,
  crypto: 95,
  other: 50,
};

export function calculatePortfolioRiskScore(holdings: HoldingInput[]): number {
  const allocation = calculatePortfolioAllocation(holdings);
  if (allocation.length === 0) return 0;

  const weightedVolatility = allocation.reduce((sum, slice) => {
    const volatility = ASSET_CLASS_VOLATILITY[slice.assetClass] ?? ASSET_CLASS_VOLATILITY.other;
    return sum + slice.weight * volatility;
  }, 0);

  return Math.round(Math.min(100, Math.max(0, weightedVolatility)));
}

/**
 * Rolls up an income input into one monthly figure. `incomeAmount` is
 * interpreted according to `incomeFrequency` (a single field the user
 * fills in as either a monthly or an annual figure — never both at
 * once, so there's no risk of accidentally double-counting the same
 * income). `otherIncome` is always treated as a monthly amount.
 */
export function calculateTotalMonthlyIncome(income: {
  incomeFrequency: 'monthly' | 'annual';
  incomeAmount: number;
  otherIncome: number;
}): number {
  const primaryMonthly =
    income.incomeFrequency === 'annual' ? (income.incomeAmount || 0) / 12 : income.incomeAmount || 0;
  return primaryMonthly + (income.otherIncome || 0);
}

/** Sums an arbitrary map of expense category → monthly dollar amount. */
export function calculateTotalMonthlyExpenses(expenses: Record<string, number>): number {
  return Object.values(expenses).reduce((sum, v) => sum + (v || 0), 0);
}

/**
 * Estimates how many months of essential expenses an emergency fund
 * would cover. Returns null when essential expenses are 0/unset so
 * callers can show a "tell us your expenses first" state instead of
 * a division-by-zero result.
 */
export function calculateEmergencyFundMonths(input: {
  monthlyEssentialExpenses: number;
  currentSavings: number;
}): number | null {
  if (input.monthlyEssentialExpenses <= 0) return null;
  return Math.round((input.currentSavings / input.monthlyEssentialExpenses) * 10) / 10;
}

export interface AllocationSplit {
  label: string;
  pct: number;
}

export interface AllocationSplitResult extends AllocationSplit {
  amount: number;
}

/**
 * Applies a fixed example split (percentages that sum to ~100) to a
 * monthly available-money figure. This is explicitly an EXAMPLE
 * illustration, not a personalized recommendation — see
 * `lib/finance/language.ts` for the framing copy that should
 * accompany it in the UI.
 */
export function calculateMoneyAllocationExample(
  monthlyAvailable: number,
  splits: AllocationSplit[],
): AllocationSplitResult[] {
  return splits.map((s) => ({
    ...s,
    amount: Math.round(Math.max(0, monthlyAvailable) * s.pct),
  }));
}

/**
 * Converts a future nominal dollar amount into "today's dollars" by
 * discounting it for inflation over the given number of years. Used
 * by the compound-growth simulator's optional inflation adjustment —
 * always shown alongside, never instead of, the nominal projection.
 */
export function calculateRealValue(nominalValue: number, inflationRatePct: number, years: number): number {
  if (years <= 0) return nominalValue;
  return nominalValue / Math.pow(1 + inflationRatePct, years);
}
