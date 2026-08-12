export interface RiskProfile {
  id: string;
  label: string;
  allocation: { stocks: number; bonds: number; cashOther: number };
  volatilityLabel: string;
  volatilityDescription: string;
  /** Illustrative long-run hypothetical annualized return range — an example, not a promise. */
  hypotheticalReturnRange: string;
  /** Illustrative single-year swings, used to build the strong/weak year example scenario. */
  strongYearPct: number;
  weakYearPct: number;
  tradeoffExplanation: string;
}

export const RISK_PROFILES: RiskProfile[] = [
  {
    id: 'conservative',
    label: 'Conservative',
    allocation: { stocks: 30, bonds: 50, cashOther: 20 },
    volatilityLabel: 'Low',
    volatilityDescription: 'Historically calmer, with smaller swings up and down.',
    hypotheticalReturnRange: '2%–5% per year',
    strongYearPct: 0.09,
    weakYearPct: -0.04,
    tradeoffExplanation:
      'A conservative mix aims to protect what you have first. That steadiness usually comes with less long-run growth potential than a more stock-heavy mix.',
  },
  {
    id: 'moderately-conservative',
    label: 'Moderately Conservative',
    allocation: { stocks: 45, bonds: 45, cashOther: 10 },
    volatilityLabel: 'Low–Moderate',
    volatilityDescription: 'A bit more movement than a fully conservative mix, still fairly steady.',
    hypotheticalReturnRange: '3%–6% per year',
    strongYearPct: 0.13,
    weakYearPct: -0.08,
    tradeoffExplanation:
      'This mix leans slightly toward growth while keeping close to half in steadier holdings, aiming for a gentler ride than a stock-heavy split.',
  },
  {
    id: 'moderate',
    label: 'Moderate',
    allocation: { stocks: 60, bonds: 30, cashOther: 10 },
    volatilityLabel: 'Moderate',
    volatilityDescription: 'Noticeable ups and downs from year to year, balanced by steadier holdings.',
    hypotheticalReturnRange: '5%–8% per year',
    strongYearPct: 0.18,
    weakYearPct: -0.14,
    tradeoffExplanation:
      'A moderate mix is often described as a middle ground — more growth potential than a conservative mix, with more bumps along the way too.',
  },
  {
    id: 'moderately-aggressive',
    label: 'Moderately Aggressive',
    allocation: { stocks: 75, bonds: 20, cashOther: 5 },
    volatilityLabel: 'Moderate–High',
    volatilityDescription: 'Bigger swings are common, including some rough stretches.',
    hypotheticalReturnRange: '6%–9% per year',
    strongYearPct: 0.24,
    weakYearPct: -0.19,
    tradeoffExplanation:
      'Leaning heavily toward stocks generally raises long-run growth potential, alongside a real chance of larger short-term losses.',
  },
  {
    id: 'aggressive',
    label: 'Aggressive',
    allocation: { stocks: 90, bonds: 5, cashOther: 5 },
    volatilityLabel: 'High',
    volatilityDescription: 'Large swings are expected, in both directions, including down years.',
    hypotheticalReturnRange: '7%–10% per year',
    strongYearPct: 0.3,
    weakYearPct: -0.25,
    tradeoffExplanation:
      'An aggressive mix accepts the most short-term uncertainty in exchange for the highest long-run growth potential among these examples — usually paired with a longer time horizon.',
  },
];

export function getRiskProfile(id: string): RiskProfile | undefined {
  return RISK_PROFILES.find((p) => p.id === id);
}
