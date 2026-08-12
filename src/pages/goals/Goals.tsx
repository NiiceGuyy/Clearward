import { useState } from 'react';
import { Plus, Target } from 'lucide-react';
import { Container, EmptyState } from '@/components/ui';
import { useGoalsStore } from '@/store/useGoalsStore';
import { AddGoalModal } from './AddGoalModal';
import { GoalCard } from './GoalCard';
import { RetirementCalculatorSection } from './RetirementCalculatorSection';
import { InflationCalculatorSection } from './InflationCalculatorSection';
import { InvestmentComparisonSection } from './InvestmentComparisonSection';

export function Goals() {
  const goals = useGoalsStore((s) => s.goals);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <Container className="space-y-14 py-10 md:py-14">
      <div>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-medium text-harbor">Financial Goals</h1>
            <p className="mt-1.5 text-[15px] text-slate">Track progress toward what matters to you.</p>
          </div>
          {goals.length > 0 && (
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] bg-sage px-4 py-2.5 text-sm font-medium text-paper-100 shadow-[var(--shadow-soft)] transition-colors hover:bg-sage-600"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Create Goal
            </button>
          )}
        </div>

        {goals.length === 0 ? (
          <EmptyState
            icon={Target}
            title="Set your first goal"
            description="An emergency fund, a first home, a trip — whatever you're saving toward, we'll track your progress and estimate when you could get there."
            actionLabel="Create Goal"
            onAction={() => setModalOpen(true)}
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {goals.map((goal) => (
              <GoalCard key={goal.id} goal={goal} />
            ))}
          </div>
        )}

        <AddGoalModal open={modalOpen} onClose={() => setModalOpen(false)} />
      </div>

      <RetirementCalculatorSection />
      <InflationCalculatorSection />
      <InvestmentComparisonSection />
    </Container>
  );
}
