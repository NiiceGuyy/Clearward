import { Card, Disclaimer } from '@/components/ui';
import { cn } from '@/lib/cn';
import { buildHealthCheck } from '@/lib/portfolio/healthCheck';
import type { AssessmentLevel } from '@/lib/portfolio/healthCheck';
import type { PortfolioHolding } from '@/types/domain';

const LEVEL_STYLES: Record<AssessmentLevel, string> = {
  low: 'bg-sage-100 text-sage-600',
  moderate: 'bg-teal-100 text-teal-600',
  'moderately-high': 'bg-paper-200 text-harbor',
  high: 'bg-brick-100 text-brick',
};

export function HealthCheckSection({
  holdings,
  showAdvancedMetrics,
}: {
  holdings: PortfolioHolding[];
  showAdvancedMetrics: boolean;
}) {
  const assessments = buildHealthCheck(holdings);

  return (
    <div>
      <div className="mb-5">
        <h2 className="font-display text-2xl font-medium text-harbor">Portfolio Health Check</h2>
        <p className="mt-1.5 text-sm text-slate">
          Educational observations about your portfolio's characteristics — not a grade, and not
          personalized advice.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {assessments.map((a) => (
          <Card key={a.id}>
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="font-display text-base font-medium text-harbor">{a.title}</p>
              <span className={cn('rounded-full px-2.5 py-1 text-xs font-medium', LEVEL_STYLES[a.level])}>
                {a.levelLabel}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate">{a.explanation}</p>
            {showAdvancedMetrics && a.detail && (
              <p className="mt-3 border-t border-line pt-3 font-figures text-xs text-slate-300">{a.detail}</p>
            )}
          </Card>
        ))}
      </div>

      <Disclaimer variant="notAdvice" className="mt-5" />
    </div>
  );
}
