import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { ArrowRight, Pencil, Sparkles } from 'lucide-react';
import { Badge, buttonVariants, Card, Container } from '@/components/ui';
import type { UserProfile } from '@/types/domain';
import {
  getConfidenceLabel,
  getExperienceLabel,
  getGoalLabels,
  getTimeHorizonLabel,
} from '@/lib/onboarding/questions';
import { getExperienceTier, getStartingPointMessage, getTierDescription } from '@/lib/onboarding/personalization';

export function ResultsScreen({ profile, onEdit }: { profile: UserProfile; onEdit: () => void }) {
  const tier = getExperienceTier(profile);
  const goalLabels = getGoalLabels(profile.goals);

  return (
    <Container className="max-w-xl py-16">
      <div className="mb-2 flex items-center justify-between gap-3">
        <p className="inline-flex items-center gap-2 text-sm font-medium text-sage-600">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          You're all set
        </p>
        <button
          type="button"
          onClick={onEdit}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate transition-colors hover:text-harbor"
        >
          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          Update your answers
        </button>
      </div>
      <h1 className="font-display text-3xl font-medium text-harbor sm:text-4xl">
        Here's your starting point.
      </h1>

      <Card className="mt-8 divide-y divide-line p-0">
        <SummaryRow label="Experience" value={getExperienceLabel(profile.experience) ?? 'Not shared'} />
        <SummaryRow label="Financial confidence" value={getConfidenceLabel(profile.confidence) ?? 'Not shared'} />
        <SummaryRow
          label="Primary goals"
          value={
            goalLabels.length > 0 ? (
              <div className="flex flex-wrap justify-end gap-1.5">
                {goalLabels.map((g) => (
                  <Badge key={g} tone="sage">
                    {g}
                  </Badge>
                ))}
              </div>
            ) : (
              'Not shared'
            )
          }
        />
        <SummaryRow label="Time horizon" value={getTimeHorizonLabel(profile.timeHorizon) ?? 'Not shared'} />
      </Card>

      <Card className="mt-5 bg-harbor text-paper-100">
        <p className="font-display text-xl font-medium">{getStartingPointMessage(tier)}</p>
        <p className="mt-2 text-sm leading-relaxed text-paper-100/75">{getTierDescription(tier)}</p>
        <p className="mt-3 text-xs text-paper-100/50">
          You can change this anytime — nothing here permanently locks you out of any feature.
        </p>
      </Card>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link to="/dashboard" className={buttonVariants('primary', 'lg')}>
          Go to your dashboard
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link to="/learn" className={buttonVariants('outline', 'lg')}>
          Start with a lesson
        </Link>
      </div>
    </Container>
  );
}

function SummaryRow({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 px-6 py-4">
      <span className="text-sm text-slate">{label}</span>
      <span className="text-right text-sm font-medium text-harbor">{value}</span>
    </div>
  );
}
