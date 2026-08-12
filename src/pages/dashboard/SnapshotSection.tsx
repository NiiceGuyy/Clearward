import { HelpCircle, Wallet } from 'lucide-react';
import { Card, Stat, Tooltip } from '@/components/ui';
import { formatCompactCurrency } from '@/lib/finance';

interface SnapshotMetrics {
  netWorth: number;
  investments: number;
  savings: number;
  debt: number;
  monthlyIncome: number;
  monthlyExpenses: number;
  monthlyAvailable: number;
}

export function SnapshotSection({ metrics, isExample }: { metrics: SnapshotMetrics; isExample: boolean }) {
  const tiles: { label: string; value: number; tooltip?: string }[] = [
    {
      label: 'Net worth',
      value: metrics.netWorth,
      tooltip: 'Everything you own, minus everything you owe.',
    },
    { label: 'Investments', value: metrics.investments },
    { label: 'Savings', value: metrics.savings },
    { label: 'Debt', value: metrics.debt },
    { label: 'Monthly income', value: metrics.monthlyIncome },
    { label: 'Monthly expenses', value: metrics.monthlyExpenses },
    {
      label: 'Monthly available',
      value: metrics.monthlyAvailable,
      tooltip: "What's left after expenses — before you decide where it goes.",
    },
  ];

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] bg-harbor text-paper-100">
            <Wallet className="h-[18px] w-[18px]" aria-hidden="true" />
          </div>
          <h2 className="font-display text-2xl font-medium text-harbor">Your Financial Snapshot</h2>
        </div>
        {isExample && (
          <span className="rounded-full bg-teal-100 px-3 py-1 text-xs font-medium text-teal-600">
            Example numbers — add yours below
          </span>
        )}
      </div>

      <Card className="grid grid-cols-2 gap-x-6 gap-y-7 p-6 sm:grid-cols-3 lg:grid-cols-4 lg:p-8">
        {tiles.map((tile) => (
          <div key={tile.label}>
            <Stat
              label={
                tile.tooltip ? (
                  <span className="inline-flex items-center gap-1">
                    {tile.label}
                    <Tooltip content={tile.tooltip}>
                      <HelpCircle className="h-3.5 w-3.5 text-slate-300" aria-hidden="true" />
                    </Tooltip>
                  </span>
                ) : (
                  tile.label
                )
              }
              value={formatCompactCurrency(tile.value)}
            />
          </div>
        ))}
      </Card>
    </div>
  );
}
