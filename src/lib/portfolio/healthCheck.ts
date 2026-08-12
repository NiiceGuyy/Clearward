import { calculatePortfolioAllocation, calculatePortfolioRiskScore } from '@/lib/finance';
import type { PortfolioHolding } from '@/types/domain';
import { MOCK_TICKERS } from '@/lib/marketData/mockMarketData';
import { getHoldingValue } from './holdingValue';

export type AssessmentLevel = 'low' | 'moderate' | 'moderately-high' | 'high';

export interface HealthAssessment {
  id: string;
  title: string;
  level: AssessmentLevel;
  levelLabel: string;
  /** Plain-English explanation of WHY this assessment exists — never just a bare label. */
  explanation: string;
  /** Extra numbers shown only for experienced users, via shouldShowAdvancedMetrics. */
  detail?: string;
}

const LEVEL_LABELS: Record<AssessmentLevel, string> = {
  low: 'Low',
  moderate: 'Moderate',
  'moderately-high': 'Moderately High',
  high: 'High',
};

function scoreToLevel(score: number, lowMax: number, moderateMax: number, modHighMax: number): AssessmentLevel {
  if (score <= lowMax) return 'low';
  if (score <= moderateMax) return 'moderate';
  if (score <= modHighMax) return 'moderately-high';
  return 'high';
}

/**
 * Builds the five Portfolio Health Check assessments. Every
 * assessment is a description of the portfolio's characteristics —
 * never a personalized recommendation, and never a blunt "good/bad"
 * verdict without an explanation attached.
 */
export function buildHealthCheck(holdings: PortfolioHolding[]): HealthAssessment[] {
  const total = holdings.reduce((sum, h) => sum + getHoldingValue(h), 0);
  const allocation = calculatePortfolioAllocation(
    holdings.map((h) => ({ symbol: h.symbol, marketValue: getHoldingValue(h), assetClass: h.assetClass })),
  );
  const largestWeight = allocation[0]?.weightPct ?? 0;
  const distinctHoldings = holdings.length;
  const distinctAssetClasses = new Set(holdings.map((h) => h.assetClass)).size;

  // --- Diversification ---
  const diversificationScore =
    (distinctHoldings >= 5 ? 2 : distinctHoldings >= 3 ? 1 : 0) +
    (distinctAssetClasses >= 3 ? 2 : distinctAssetClasses >= 2 ? 1 : 0) +
    (largestWeight <= 30 ? 2 : largestWeight <= 50 ? 1 : 0);
  const diversificationQuality =
    diversificationScore >= 5 ? 'Good' : diversificationScore >= 3 ? 'Fair' : 'Limited';
  const diversificationLevel: AssessmentLevel =
    diversificationQuality === 'Good' ? 'low' : diversificationQuality === 'Fair' ? 'moderate' : 'high';

  const diversification: HealthAssessment = {
    id: 'diversification',
    title: 'Diversification',
    level: diversificationLevel,
    levelLabel: diversificationQuality,
    explanation:
      distinctHoldings === 0
        ? 'Add a few holdings to see how spread out your portfolio is.'
        : `You hold ${distinctHoldings} investment${distinctHoldings === 1 ? '' : 's'} across ${distinctAssetClasses} asset class${distinctAssetClasses === 1 ? '' : 'es'}. ${
            diversificationQuality === 'Good'
              ? 'Spreading money across several holdings and asset types generally means one investment having a bad day matters less to your overall portfolio.'
              : diversificationQuality === 'Fair'
                ? 'A moderate spread — adding more holdings or asset types would typically reduce how much any single investment can affect the whole portfolio.'
                : 'A small number of holdings means your portfolio moves closely with just a few investments, for better or worse.'
          }`,
    detail: `${distinctHoldings} holdings across ${distinctAssetClasses} asset classes; largest position is ${largestWeight}% of the portfolio.`,
  };

  // --- Concentration ---
  const concentrationLevel = scoreToLevel(largestWeight, 15, 35, 55);
  const topHolding = allocation[0];
  const concentration: HealthAssessment = {
    id: 'concentration',
    title: 'Stock Concentration',
    level: concentrationLevel,
    levelLabel: LEVEL_LABELS[concentrationLevel],
    explanation:
      distinctHoldings === 0
        ? 'Add holdings to see how concentrated your portfolio is in any one position.'
        : `Your largest position${topHolding ? `, ${topHolding.symbol},` : ''} makes up ${largestWeight}% of your portfolio. ${
            concentrationLevel === 'low'
              ? 'No single holding dominates — its ups and downs have limited pull on your total balance.'
              : concentrationLevel === 'moderate'
                ? 'A meaningful chunk of your balance rides on this one investment, alongside the rest of your holdings.'
                : concentrationLevel === 'moderately-high'
                  ? 'A large share of your balance moves with this one investment specifically — its swings will noticeably affect your total.'
                  : 'A majority of your balance is tied to this single investment — its performance largely drives your total portfolio performance.'
          }`,
    detail: `Top holding weight: ${largestWeight}%. Top 3 holdings: ${allocation
      .slice(0, 3)
      .map((a) => `${a.symbol} ${a.weightPct}%`)
      .join(', ')}.`,
  };

  // --- Asset Allocation ---
  const stocksPct = allocation
    .filter((a) => a.assetClass === 'stocks' || a.assetClass === 'etf')
    .reduce((sum, a) => sum + a.weightPct, 0);
  const bondsPct = allocation.filter((a) => a.assetClass === 'bonds').reduce((sum, a) => sum + a.weightPct, 0);
  const cashPct = allocation.filter((a) => a.assetClass === 'cash').reduce((sum, a) => sum + a.weightPct, 0);
  const otherPct = Math.max(0, 100 - stocksPct - bondsPct - cashPct);

  const allocationDescriptor =
    distinctHoldings === 0
      ? 'No mix yet'
      : stocksPct >= 80
        ? 'Growth-leaning'
        : stocksPct >= 50
          ? 'Balanced, tilted toward growth'
          : stocksPct >= 25
            ? 'Balanced, tilted toward stability'
            : 'Stability-leaning';

  const assetAllocation: HealthAssessment = {
    id: 'asset-allocation',
    title: 'Asset Allocation',
    level: scoreToLevel(stocksPct, 25, 60, 80),
    levelLabel: allocationDescriptor,
    explanation:
      distinctHoldings === 0
        ? 'Add holdings to see how your money is split across stocks, bonds, cash, and other assets.'
        : `Your mix is roughly ${Math.round(stocksPct)}% stocks/funds, ${Math.round(bondsPct)}% bonds, ${Math.round(cashPct)}% cash${
            otherPct > 0 ? `, and ${Math.round(otherPct)}% other` : ''
          }. This describes what you actually hold — it isn't being compared against any "ideal" mix, since the right balance depends on your own goals and time horizon.`,
    detail: `Stocks/funds ${Math.round(stocksPct)}% · Bonds ${Math.round(bondsPct)}% · Cash ${Math.round(cashPct)}%${
      otherPct > 0 ? ` · Other ${Math.round(otherPct)}%` : ''
    }.`,
  };

  // --- Risk Exposure ---
  const riskScore = calculatePortfolioRiskScore(
    holdings.map((h) => ({ symbol: h.symbol, marketValue: getHoldingValue(h), assetClass: h.assetClass })),
  );
  const riskLevel = scoreToLevel(riskScore, 25, 45, 65);
  const riskExposure: HealthAssessment = {
    id: 'risk-exposure',
    title: 'Risk Exposure',
    level: riskLevel,
    levelLabel: LEVEL_LABELS[riskLevel],
    explanation:
      distinctHoldings === 0
        ? 'Add holdings to see an estimate of how much your portfolio could swing in value.'
        : `Based on the mix of asset types you hold, this portfolio's estimated "bumpiness" scores ${riskScore} out of 100. ${
            riskLevel === 'low'
              ? 'Lower scores generally mean smaller swings in value, in both directions.'
              : riskLevel === 'moderate'
                ? 'A middle-of-the-road score — noticeable swings are likely, balanced by steadier holdings.'
                : riskLevel === 'moderately-high'
                  ? 'A higher score means bigger potential swings — including down periods — are more likely.'
                  : 'A high score means this mix has historically been prone to large swings in both directions.'
          }`,
    detail: `Estimated risk score: ${riskScore}/100 (a heuristic based on asset-class volatility, not a market prediction).`,
  };

  // --- Fees ---
  const weightedExpenseRatio = holdings.reduce((sum, h) => {
    const known = MOCK_TICKERS.find((t) => t.symbol === h.symbol);
    const ratio = known?.expenseRatioPct ?? 0;
    return sum + (total > 0 ? (getHoldingValue(h) / total) * ratio : 0);
  }, 0);
  const feesLevel = scoreToLevel(weightedExpenseRatio * 100, 0.15, 0.4, 0.7);
  const fees: HealthAssessment = {
    id: 'fees',
    title: 'Fees',
    level: feesLevel,
    levelLabel: LEVEL_LABELS[feesLevel],
    explanation:
      distinctHoldings === 0
        ? 'Add fund holdings to see an estimate of ongoing fund fees.'
        : `Your estimated blended fund expense ratio is about ${(weightedExpenseRatio * 100).toFixed(2)}% per year. ${
            feesLevel === 'low'
              ? "That's on the lower end — lower ongoing fees leave more of any returns in your pocket over time."
              : feesLevel === 'moderate'
                ? 'A middle-of-the-road figure — worth being aware of, since fees compound over time just like returns do.'
                : 'On the higher end — over long periods, higher ongoing fees can meaningfully reduce total growth.'
          } Individual stocks and cash don't carry a fund fee, so this mainly reflects any ETFs or funds you hold.`,
    detail: `Blended expense ratio: ${(weightedExpenseRatio * 100).toFixed(3)}% annually.`,
  };

  return [diversification, concentration, assetAllocation, riskExposure, fees];
}
