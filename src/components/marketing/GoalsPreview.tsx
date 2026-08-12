import { Home, Plane, Shield } from 'lucide-react';
import { Card, ProgressBar } from '@/components/ui';
import { calculateGoalProgress, formatCompactCurrency } from '@/lib/finance';
import { MOCK_GOALS } from '@/lib/userData/mockUserData';

const ICONS: Record<string, typeof Shield> = { shield: Shield, home: Home, plane: Plane };

export function GoalsPreview() {
  return (
    <Card className="space-y-5 p-6">
      {MOCK_GOALS.map((g) => {
        const progress = calculateGoalProgress(g);
        const Icon = ICONS[g.icon ?? 'shield'] ?? Shield;
        return (
          <div key={g.id}>
            <div className="mb-2 flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm font-medium text-harbor">
                <Icon className="h-4 w-4 text-teal-600" aria-hidden="true" />
                {g.name}
              </span>
              <span className="font-figures text-xs text-slate">
                {formatCompactCurrency(g.currentAmount)} / {formatCompactCurrency(g.targetAmount)}
              </span>
            </div>
            <ProgressBar value={progress.progressPct} tone="sage" />
          </div>
        );
      })}
    </Card>
  );
}
