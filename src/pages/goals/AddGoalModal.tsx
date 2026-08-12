import { useState } from 'react';
import { Plus } from 'lucide-react';
import { CurrencyField, Input, Label, Modal } from '@/components/ui';
import { cn } from '@/lib/cn';
import { GOAL_CATEGORIES } from '@/lib/goals/goalCategories';
import { useGoalsStore } from '@/store/useGoalsStore';
import type { GoalCategory } from '@/types/domain';

interface AddGoalModalProps {
  open: boolean;
  onClose: () => void;
}

export function AddGoalModal({ open, onClose }: AddGoalModalProps) {
  const addGoal = useGoalsStore((s) => s.addGoal);
  const [category, setCategory] = useState<GoalCategory>('emergency-fund');
  const [name, setName] = useState('');
  const [targetAmount, setTargetAmount] = useState(0);
  const [currentAmount, setCurrentAmount] = useState(0);
  const [monthlyContribution, setMonthlyContribution] = useState(0);
  const [targetDate, setTargetDate] = useState('');

  function reset() {
    setCategory('emergency-fund');
    setName('');
    setTargetAmount(0);
    setCurrentAmount(0);
    setMonthlyContribution(0);
    setTargetDate('');
  }

  function selectCategory(c: GoalCategory) {
    setCategory(c);
    const def = GOAL_CATEGORIES.find((g) => g.value === c);
    if (def && !name) setName(def.defaultName);
  }

  const canSubmit = name.trim() && targetAmount > 0;

  function handleSubmit() {
    if (!canSubmit) return;
    addGoal({
      category,
      name: name.trim(),
      targetAmount,
      currentAmount,
      monthlyContribution,
      targetDate: targetDate || undefined,
    });
    reset();
    onClose();
  }

  return (
    <Modal
      open={open}
      onClose={() => {
        reset();
        onClose();
      }}
      title="Create a goal"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
      <div className="mb-5">
        <Label>Goal type</Label>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {GOAL_CATEGORIES.map((c) => {
            const Icon = c.icon;
            const selected = category === c.value;
            return (
              <button
                key={c.value}
                type="button"
                onClick={() => selectCategory(c.value)}
                className={cn(
                  'flex flex-col items-center gap-1.5 rounded-[var(--radius-sm)] border px-2 py-3 text-center text-xs font-medium transition-all',
                  selected ? 'border-sage bg-sage-50 text-sage-600' : 'border-line bg-paper-100 text-harbor hover:border-sage/50',
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {c.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor="goal-name">Goal name</Label>
          <Input id="goal-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Emergency fund" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <CurrencyField label="Goal amount" value={targetAmount} onChange={setTargetAmount} />
          <CurrencyField label="Current amount" value={currentAmount} onChange={setCurrentAmount} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <CurrencyField label="Monthly contribution" value={monthlyContribution} onChange={setMonthlyContribution} />
          <div>
            <Label htmlFor="target-date">Target date (optional)</Label>
            <Input id="target-date" type="date" value={targetDate} onChange={(e) => setTargetDate(e.target.value)} />
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={!canSubmit}
        className={cn(
          'mt-6 inline-flex w-full items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-sage px-5 py-2.5 text-[15px] font-medium text-paper-100 transition-colors hover:bg-sage-600',
          !canSubmit && 'opacity-50',
        )}
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
        Create goal
      </button>
      </form>
    </Modal>
  );
}
