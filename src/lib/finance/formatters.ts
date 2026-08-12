/**
 * Display formatting for financial values.
 *
 * Kept separate from `calculations.ts` on purpose: calculations return
 * raw numbers so they stay easy to test and reuse, formatters turn
 * those numbers into locale-aware strings for the UI.
 */

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

const currencyFormatterPrecise = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 2,
});

export function formatCurrency(value: number, opts?: { precise?: boolean }): string {
  if (!Number.isFinite(value)) return '—';
  return opts?.precise ? currencyFormatterPrecise.format(value) : currencyFormatter.format(value);
}

/** Formats large dollar values compactly, e.g. $12.4K, $3.1M. */
export function formatCompactCurrency(value: number): string {
  if (!Number.isFinite(value)) return '—';
  const abs = Math.abs(value);
  const sign = value < 0 ? '-' : '';

  if (abs >= 1_000_000_000) return `${sign}$${(abs / 1_000_000_000).toFixed(1)}B`;
  if (abs >= 1_000_000) return `${sign}$${(abs / 1_000_000).toFixed(1)}M`;
  if (abs >= 1_000) return `${sign}$${(abs / 1_000).toFixed(1)}K`;
  return formatCurrency(value);
}

export function formatPercent(value: number, opts?: { fromDecimal?: boolean; digits?: number }): string {
  if (!Number.isFinite(value)) return '—';
  const pct = opts?.fromDecimal ? value * 100 : value;
  const digits = opts?.digits ?? 1;
  return `${pct.toFixed(digits)}%`;
}

export function formatSignedPercent(value: number, opts?: { fromDecimal?: boolean; digits?: number }): string {
  if (!Number.isFinite(value)) return '—';
  const pct = opts?.fromDecimal ? value * 100 : value;
  const digits = opts?.digits ?? 1;
  const sign = pct > 0 ? '+' : '';
  return `${sign}${pct.toFixed(digits)}%`;
}

export function formatCompactNumber(value: number): string {
  if (!Number.isFinite(value)) return '—';
  return new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(
    value,
  );
}

export function formatDate(value: string | Date, opts?: Intl.DateTimeFormatOptions): string {
  const date = typeof value === 'string' ? new Date(value) : value;
  return new Intl.DateTimeFormat(
    'en-US',
    opts ?? { month: 'short', day: 'numeric', year: 'numeric' },
  ).format(date);
}
