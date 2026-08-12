import { Trash2 } from 'lucide-react';
import { Card, ProgressBar } from '@/components/ui';
import { calculateGoalProgress, formatCompactCurrency } from '@/lib/finance';
import { calculateEstimatedGoalDate } from '@/lib/goals/goalCalculations';
import { getGoalCategoryDef } from '@/lib/goals/goalCategories';
import type { FinancialGoal } from '@/types/domain';
import { useGoalsStore } from '@/store/useGoalsStore';

export function GoalCard({ goal }: { goal: FinancialGoal }) {
  const removeGoal = useGoalsStore((s) => s.removeGoal);
  const categoryDef = getGoalCategoryDef(goal.category);
  const Icon = categoryDef.icon;

  const progress = calculateGoalProgress({
    targetAmount: goal.targetAmount,
    currentAmount: goal.currentAmount,
    targetDate: goal.targetDate,
  });
  const estimate = calculateEstimatedGoalDate(goal.currentAmount, goal.targetAmount, goal.monthlyContribution);

  return (
    <Card className="flex flex-col">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] bg-sage-50 text-sage-600">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="font-display text-base font-medium text-harbor">{goal.name}</p>
            <p className="text-xs text-slate-300">{categoryDef.label}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => removeGoal(goal.id)}
          aria-label={`Remove ${goal.name}`}
          className="rounded-full p-1.5 text-slate-300 transition-colors hover:bg-brick-100 hover:text-brick"
        >
          <Trash2 className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <p className="mb-1 text-sm text-harbor">
        You're <span className="font-figures font-medium text-sage-600">{progress.progressPct.toFixed(0)}%</span>{' '}
        of the way there.
      </p>
      <ProgressBar value={progress.progressPct} tone="sage" className="mb-3" />

      <div className="mb-4 flex items-center justify-between text-sm">
        <span className="font-figures text-harbor">{formatCompactCurrency(goal.currentAmount)}</span>
        <span className="font-figures text-slate-300">of {formatCompactCurrency(goal.targetAmount)}</span>
      </div>

      <div className="mt-auto border-t border-line pt-3 text-xs leading-relaxed text-slate">
        {progress.isComplete ? (
          <p className="font-medium text-sage-600">Goal reached — nice work.</p>
        ) : estimate ? (
          <p>
            <span className="font-medium text-harbor">Estimate:</span> at your current contribution rate, you
            could potentially reach this goal around{' '}
            {estimate.estimatedDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}.
          </p>
        ) : goal.monthlyContribution <= 0 ? (
          <p>Add a monthly contribution above to see an estimated timeline.</p>
        ) : null}
      </div>
    </Card>
  );
}
