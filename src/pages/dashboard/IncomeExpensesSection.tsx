import { PiggyBank } from 'lucide-react';
import { Card, CurrencyField, EmptyState, Stat, StackedBar, Tabs, TabsList, TabsTrigger } from '@/components/ui';
import { formatCurrency, formatPercent } from '@/lib/finance';
import { EXPENSE_LABELS } from '@/lib/dashboard/dashboardData';
import type { ExpenseCategory, IncomeInput } from '@/types/domain';

interface IncomeExpensesSectionProps {
  income: IncomeInput;
  expenses: Record<ExpenseCategory, number>;
  onIncomeFrequencyChange: (frequency: IncomeInput['incomeFrequency']) => void;
  onIncomeAmountChange: (value: number) => void;
  onOtherIncomeChange: (value: number) => void;
  onExpenseChange: (category: ExpenseCategory, value: number) => void;
  hasBudgetData: boolean;
  totalMonthlyIncome: number;
  totalMonthlyExpenses: number;
  monthlyAvailable: number;
  annualAvailable: number;
  savingsRatePct: number;
}

export function IncomeExpensesSection({
  income,
  expenses,
  onIncomeFrequencyChange,
  onIncomeAmountChange,
  onOtherIncomeChange,
  onExpenseChange,
  hasBudgetData,
  totalMonthlyIncome,
  totalMonthlyExpenses,
  monthlyAvailable,
  annualAvailable,
  savingsRatePct,
}: IncomeExpensesSectionProps) {
  return (
    <div id="income-expenses">
      <SectionHeader title="Income & Expenses" />

      <div className="grid gap-5 md:grid-cols-2">
        <Card>
          <p className="mb-4 font-display text-lg font-medium text-harbor">Income</p>
          <div className="space-y-4">
            <div>
              <p className="mb-1.5 text-sm font-medium text-harbor">How do you know your income?</p>
              <Tabs value={income.incomeFrequency} onValueChange={(v) => onIncomeFrequencyChange(v as IncomeInput['incomeFrequency'])}>
                <TabsList>
                  <TabsTrigger value="monthly">Monthly</TabsTrigger>
                  <TabsTrigger value="annual">Annual</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
            <CurrencyField
              label={income.incomeFrequency === 'annual' ? 'Annual income' : 'Monthly income'}
              value={income.incomeAmount}
              onChange={onIncomeAmountChange}
            />
            <CurrencyField
              label="Other income (monthly)"
              value={income.otherIncome}
              onChange={onOtherIncomeChange}
            />
          </div>
        </Card>

        <Card>
          <p className="mb-4 font-display text-lg font-medium text-harbor">Expenses</p>
          <div className="grid grid-cols-2 gap-4">
            {(Object.keys(EXPENSE_LABELS) as ExpenseCategory[]).map((category) => (
              <CurrencyField
                key={category}
                label={EXPENSE_LABELS[category]}
                value={expenses[category]}
                onChange={(v) => onExpenseChange(category, v)}
              />
            ))}
          </div>
        </Card>
      </div>

      <div className="mt-5">
        {hasBudgetData ? (
          <Card>
            <div className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
              <Stat label="Monthly income" value={formatCurrency(totalMonthlyIncome)} />
              <Stat label="Monthly expenses" value={formatCurrency(totalMonthlyExpenses)} />
              <Stat
                label="Monthly available"
                value={formatCurrency(monthlyAvailable)}
                deltaTone={monthlyAvailable >= 0 ? 'positive' : 'negative'}
              />
              <Stat label="Annual available" value={formatCurrency(annualAvailable)} />
              <Stat label="Savings rate" value={formatPercent(savingsRatePct)} />
            </div>

            {totalMonthlyExpenses > 0 && (
              <div className="mt-7 border-t border-line pt-6">
                <p className="mb-3 text-sm font-medium text-harbor">Where it's going</p>
                <ExpenseBreakdown expenses={expenses} />
              </div>
            )}
          </Card>
        ) : (
          <EmptyState
            icon={PiggyBank}
            title="Add your income and expenses to see your financial picture."
            description="Fill in the numbers above — even rough estimates work — and we'll calculate your monthly available money and savings rate."
            actionLabel="Build My Budget"
            onAction={() =>
              document.getElementById('income-expenses')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }
          />
        )}
      </div>
    </div>
  );
}

function ExpenseBreakdown({ expenses }: { expenses: Record<ExpenseCategory, number> }) {
  const breakdown = (Object.keys(expenses) as ExpenseCategory[])
    .map((category) => ({ label: EXPENSE_LABELS[category], value: expenses[category] }))
    .filter((e) => e.value > 0)
    .sort((a, b) => b.value - a.value);

  const total = breakdown.reduce((sum, e) => sum + e.value, 0);

  return (
    <div>
      <StackedBar data={breakdown} />
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-slate">
        {breakdown.map((e, i) => (
          <li key={e.label} className="flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-full"
              style={{ background: ['#16805a', '#3f93a6', '#6fae8f', '#7fb8c4', '#a7adb8'][i % 5] }}
              aria-hidden="true"
            />
            {e.label} · {Math.round((e.value / total) * 100)}%
          </li>
        ))}
      </ul>
    </div>
  );
}

function SectionHeader({ title }: { title: string }) {
  return <h2 className="mb-5 font-display text-2xl font-medium text-harbor">{title}</h2>;
}
