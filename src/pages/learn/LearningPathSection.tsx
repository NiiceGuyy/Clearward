import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { Card, ProgressBar } from '@/components/ui';
import { cn } from '@/lib/cn';
import type { getLearningPathProgress } from '@/lib/education/learningPath';

interface LearningPathSectionProps {
  progress: ReturnType<typeof getLearningPathProgress>;
}

export function LearningPathSection({ progress }: LearningPathSectionProps) {
  const pct = (progress.completedCount / progress.totalSteps) * 100;

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-medium text-harbor">Your Learning Path</h2>
          <p className="mt-1.5 text-sm text-slate">
            {progress.completedCount} of {progress.totalSteps} steps underway — go in any order, at any pace.
          </p>
        </div>
      </div>

      <ProgressBar value={pct} tone="sage" className="mb-6" />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {progress.steps.map((step) => (
          <Card
            key={step.id}
            className={cn(
              'flex flex-col p-5',
              step.complete && 'border-sage/40 bg-sage-50',
              step.upcoming && 'opacity-70',
            )}
          >
            <div className="mb-3 flex items-center justify-between">
              <span
                className={cn(
                  'flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium',
                  step.complete ? 'bg-sage text-paper-100' : 'bg-paper-200 text-slate',
                )}
              >
                {step.complete ? <Check className="h-4 w-4" aria-hidden="true" /> : step.step}
              </span>
              {step.upcoming && (
                <span className="rounded-full bg-teal-100 px-2.5 py-0.5 text-[11px] font-medium text-teal-600">
                  Coming soon
                </span>
              )}
            </div>
            <p className="font-display text-base font-medium text-harbor">{step.title}</p>
            <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate">{step.description}</p>
            {step.progressLabel && !step.complete && (
              <p className="mt-1 text-xs text-teal-600">{step.progressLabel}</p>
            )}
            {!step.upcoming && (
              <Link
                to={step.ctaTo}
                className="mt-4 text-sm font-medium text-sage-600 hover:text-sage-600/80"
              >
                {step.ctaLabel} →
              </Link>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
