/**
 * Plain-language definitions for the metrics shown on a ticker's
 * detail page. Centralized here so the wording stays consistent
 * anywhere a metric needs an "Explain This" tooltip.
 */
export const METRIC_GLOSSARY: Record<string, string> = {
  'P/E Ratio':
    "How much investors are paying for each $1 of the company's yearly profit. A P/E of 25 means paying $25 for every $1 the company earns per year. Higher usually reflects greater growth expectations.",
  'Market Cap':
    "The company's total value on the stock market — its share price multiplied by the number of shares that exist. It's a common way to compare company size.",
  'Dividend Yield':
    'How much a company pays out to shareholders each year, shown as a percentage of the share price. A 3% yield means roughly $3 a year for every $100 invested — separate from any change in share price.',
  'Expense Ratio':
    "The yearly fee a fund charges, taken automatically from its returns. A 0.03% expense ratio costs about $3 a year for every $10,000 invested — funds don't send a bill, the fee is just subtracted along the way.",
  Volatility:
    'How much a price tends to swing up and down over time. Higher volatility means bigger, more frequent price moves — in both directions, not just bigger losses.',
  '52-Week High':
    "The highest price this investment has traded at over the past year. It's a reference point, not a ceiling — prices can and do go higher.",
  '52-Week Low':
    "The lowest price this investment has traded at over the past year. It's a reference point, not a floor — prices can and do go lower.",
};

export function getMetricExplanation(term: string): string | undefined {
  return METRIC_GLOSSARY[term];
}
