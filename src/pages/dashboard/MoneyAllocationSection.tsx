import { PieChart as PieChartIcon } from 'lucide-react';
import { AllocationDonutChart, Alert, Card, EmptyState } from '@/components/ui';
import { calculateMoneyAllocationExample, formatCurrency } from '@/lib/finance';
import { DEFAULT_ALLOCATION_SPLITS } from '@/lib/dashboard/dashboardData';

const SLICE_COLORS = ['#16805a', '#3f93a6', '#6fae8f', '#7fb8c4', '#a7adb8'];

interface MoneyAllocationSectionProps {
  hasBudgetData: boolean;
  monthlyAvailable: number;
}

export function MoneyAllocationSection({ hasBudgetData, monthlyAvailable }: MoneyAllocationSectionProps) {
  return (
    <div>
      <h2 className="mb-5 font-display text-2xl font-medium text-harbor">Money Allocation</h2>

      {!hasBudgetData ? (
        <EmptyState
          icon={PieChartIcon}
          title="See one example of how extra money could be divided"
          description="Once you've added your income and expenses, we'll show an educational example of how your monthly available money could potentially be split."
          actionLabel="Build My Budget"
          onAction={() =>
            document.getElementById('income-expenses')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }
        />
      ) : monthlyAvailable <= 0 ? (
        <Alert tone="info" title="No extra money to divide up yet">
          Right now your expenses are covering — or exceeding — your income, so there isn't a
          leftover amount to split. That's a very common starting point, not a failure. Adjusting
          expenses or income above will update this section automatically.
        </Alert>
      ) : (
        <Card>
          <p className="text-[15px] leading-relaxed text-harbor">
            One possible approach is to split your {formatCurrency(monthlyAvailable)} in monthly
            available money like this:
          </p>

          <div className="mt-5 grid gap-6 sm:grid-cols-[180px_1fr] sm:items-center">
            <div className="w-full max-w-[180px]">
              <AllocationDonutChart
                data={DEFAULT_ALLOCATION_SPLITS.map((s) => ({ label: s.label, value: Math.round(s.pct * 100) }))}
                height={180}
              />
            </div>
            <ul className="space-y-2.5">
              {calculateMoneyAllocationExample(monthlyAvailable, DEFAULT_ALLOCATION_SPLITS).map((slice, i) => (
                <li key={slice.label} className="flex items-center justify-between gap-3 text-sm">
                  <span className="flex items-center gap-2 text-harbor">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ background: SLICE_COLORS[i % SLICE_COLORS.length] }}
                      aria-hidden="true"
                    />
                    {slice.label}
                    <span className="text-slate-300">{Math.round(slice.pct * 100)}%</span>
                  </span>
                  <span className="font-figures font-medium text-harbor">{formatCurrency(slice.amount)}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-6 text-xs leading-relaxed text-slate-300">
            This is just one educational example — there's no single right way to divide extra
            money, and your priorities might reasonably look different depending on your
            situation.
          </p>
        </Card>
      )}
    </div>
  );
}
