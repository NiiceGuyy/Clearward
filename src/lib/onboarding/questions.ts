import type { ConfidenceLevel, ExperienceLevel, RiskComfort, TimeHorizon } from '@/types/domain';

/**
 * Single source of truth for onboarding question copy, options, and
 * the storage keys behind them. Both the wizard (`Onboarding.tsx`)
 * and anything downstream that wants to display a friendly label for
 * a stored value (results screen, future dashboard) should import
 * from here rather than re-typing option lists.
 */

export interface Option<T extends string> {
  value: T;
  label: string;
}

export const EXPERIENCE_OPTIONS: Option<ExperienceLevel>[] = [
  { value: 'beginner', label: "I'm completely new" },
  { value: 'basic', label: 'I know the basics' },
  { value: 'intermediate', label: "I've started investing" },
  { value: 'advanced', label: "I'm fairly experienced" },
  { value: 'expert', label: "I'm very experienced" },
];

export const CONFIDENCE_OPTIONS: Option<ConfidenceLevel>[] = [
  { value: 'low', label: 'Not very confident' },
  { value: 'somewhat', label: 'Somewhat confident' },
  { value: 'confident', label: 'Pretty confident' },
  { value: 'very_confident', label: 'Very confident' },
];

export const GOAL_OPTIONS: Option<string>[] = [
  { value: 'learn_investing', label: 'Learn how investing works' },
  { value: 'start_investing', label: 'Start investing' },
  { value: 'grow_investments', label: 'Grow my investments' },
  { value: 'understand_portfolio', label: 'Understand my portfolio' },
  { value: 'build_budget', label: 'Build a budget' },
  { value: 'save_retirement', label: 'Save for retirement' },
  { value: 'emergency_fund', label: 'Build an emergency fund' },
  { value: 'pay_down_debt', label: 'Pay down debt' },
  { value: 'reach_goal', label: 'Reach a financial goal' },
  { value: 'understand_finances', label: 'Understand my overall finances' },
];

export const INVESTMENT_OPTIONS: Option<string>[] = [
  { value: 'none', label: 'No investments yet' },
  { value: 'retirement', label: 'Retirement account' },
  { value: 'stocks', label: 'Stocks' },
  { value: 'etfs', label: 'ETFs' },
  { value: 'mutual_funds', label: 'Mutual funds' },
  { value: 'real_estate', label: 'Real estate' },
  { value: 'multiple', label: 'Multiple types' },
  { value: 'not_sure', label: "I'm not sure" },
];

export const RISK_COMFORT_OPTIONS: Option<RiskComfort>[] = [
  { value: 'uncomfortable', label: "I'd be very uncomfortable" },
  { value: 'nervous', label: "I'd be nervous" },
  { value: 'okay', label: "I'd be okay with it" },
  { value: 'opportunity', label: "I'd see it as an opportunity" },
];

export const TIME_HORIZON_OPTIONS: Option<TimeHorizon>[] = [
  { value: 'lt2', label: 'Less than 2 years' },
  { value: '2to5', label: '2–5 years' },
  { value: '5to10', label: '5–10 years' },
  { value: '10to20', label: '10–20 years' },
  { value: '20plus', label: '20+ years' },
  { value: 'unsure', label: "I'm not sure yet" },
];

function labelFor<T extends string>(options: Option<T>[], value: T | null | undefined): string | null {
  if (!value) return null;
  return options.find((o) => o.value === value)?.label ?? null;
}

export const getExperienceLabel = (v: ExperienceLevel | null) => labelFor(EXPERIENCE_OPTIONS, v);
export const getConfidenceLabel = (v: ConfidenceLevel | null) => labelFor(CONFIDENCE_OPTIONS, v);
export const getRiskComfortLabel = (v: RiskComfort | null) => labelFor(RISK_COMFORT_OPTIONS, v);
export const getTimeHorizonLabel = (v: TimeHorizon | null) => labelFor(TIME_HORIZON_OPTIONS, v);

export function getGoalLabels(values: string[]): string[] {
  return values
    .map((v) => GOAL_OPTIONS.find((o) => o.value === v)?.label)
    .filter((v): v is string => Boolean(v));
}

export function getInvestmentLabels(values: string[]): string[] {
  return values
    .map((v) => INVESTMENT_OPTIONS.find((o) => o.value === v)?.label)
    .filter((v): v is string => Boolean(v));
}
