/**
 * Centralized "safe language" for anything projection- or
 * recommendation-adjacent.
 *
 * The product principle: this app teaches, it never advises. Every
 * screen that shows a projected/hypothetical number should pull its
 * caveat copy from here rather than writing ad hoc disclaimers, so the
 * tone stays consistent and nobody accidentally ships language that
 * reads as a guarantee or personalized advice.
 */

export const DISCLAIMERS = {
  projection:
    'This is a hypothetical projection based on the numbers you entered, not a prediction or guarantee of future results.',
  historicalReturns:
    'Based on historical averages. Past performance does not guarantee future returns.',
  notAdvice:
    "This is educational information, not personalized financial advice. It's not a recommendation to buy, sell, or hold any investment.",
  general:
    "Educational content only. You're always the one who decides what's right for your situation.",
} as const;

/** Words to prefer when describing projected outcomes. */
export const SAFE_LANGUAGE = {
  preferred: ['hypothetical', 'estimated', 'potential', 'example', 'historical', 'could', 'may'],
  avoid: ['guaranteed', 'will earn', 'you should buy', 'promised', 'certain to'],
};

/**
 * Wraps a raw number/description in a standard "example" framing,
 * e.g. for scenario headlines: "In this example, your balance could
 * reach $48,200."
 */
export function asHypothetical(description: string): string {
  return `In this example, ${description}`;
}
