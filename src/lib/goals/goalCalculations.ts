export interface GoalEstimate {
  monthsNeeded: number;
  estimatedDate: Date;
}

/**
 * Estimates when a goal would be reached at the current monthly
 * contribution rate. Deliberately simple (no assumed investment
 * growth) since most goal money — an emergency fund, a house down
 * payment — is typically kept in cash rather than invested, and the
 * brief's own phrasing ("at your current contribution rate") points
 * to a straight-line estimate rather than a compounding one.
 *
 * Returns null when the goal can't be reached this way (already met,
 * or no contribution and not yet met) — callers should show a
 * different message in that case rather than a nonsensical date.
 */
export function calculateEstimatedGoalDate(
  currentAmount: number,
  targetAmount: number,
  monthlyContribution: number,
): GoalEstimate | null {
  const remaining = targetAmount - currentAmount;
  if (remaining <= 0) return null;
  if (monthlyContribution <= 0) return null;

  const monthsNeeded = Math.ceil(remaining / monthlyContribution);
  const estimatedDate = new Date();
  estimatedDate.setMonth(estimatedDate.getMonth() + monthsNeeded);

  return { monthsNeeded, estimatedDate };
}
