import { Link } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';
import { Compass, GraduationCap, LineChart } from 'lucide-react';
import { Alert, buttonVariants, Container } from '@/components/ui';
import { useUserStore } from '@/store/useUserStore';
import { getExperienceTier, shouldShowAdvancedMetrics, shouldShowExplainThis } from '@/lib/onboarding/personalization';
import type { UserProfile } from '@/types/domain';

interface PlaceholderPageProps {
  title: string;
  description: string;
  icon?: LucideIcon;
  phase?: string;
}

/**
 * Standard "coming in a later phase" page. Keeps every route in the
 * app navigable from Phase 0 onward, so the nav/IA can be reviewed
 * end-to-end before each feature is built out.
 *
 * It also doubles as a live demonstration that onboarding answers
 * actually reach the rest of the app: the banner below reads
 * `useUserStore` and shows exactly what a beginner vs. an experienced
 * user would see differently once this page is fully built.
 */
export function PlaceholderPage({ title, description, icon: Icon = Compass, phase }: PlaceholderPageProps) {
  const { profile } = useUserStore();

  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-[var(--radius-md)] bg-sage-50 text-sage-600">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <h1 className="font-display text-3xl font-medium text-harbor">{title}</h1>
      <p className="mt-3 max-w-md text-slate">{description}</p>
      {phase && (
        <span className="mt-6 rounded-full bg-teal-100 px-3 py-1 text-xs font-medium text-teal-600">
          {phase}
        </span>
      )}

      <div className="mt-10 w-full max-w-md text-left">
        <PersonalizationPreview profile={profile} />
      </div>
    </Container>
  );
}

function PersonalizationPreview({ profile }: { profile: UserProfile }) {
  if (!profile.onboardingComplete) {
    return (
      <Alert tone="info" title="This page will personalize itself">
        Complete the{' '}
        <Link to="/onboarding" className="font-medium underline underline-offset-2">
          onboarding questionnaire
        </Link>{' '}
        and this space will adjust based on your experience level and goals.
      </Alert>
    );
  }

  const tier = getExperienceTier(profile);
  const showExplain = shouldShowExplainThis(tier);
  const showAdvanced = shouldShowAdvancedMetrics(tier);

  return (
    <Alert tone="success" title={tier === 'beginner' ? 'Set up for a beginner' : 'Set up for an experienced investor'}>
      <ul className="mt-1.5 space-y-1.5">
        {showExplain && (
          <li className="flex items-center gap-2">
            <GraduationCap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            More explanations and "Explain This" prompts throughout
          </li>
        )}
        {showAdvanced && (
          <li className="flex items-center gap-2">
            <LineChart className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Detailed metrics and portfolio analytics shown by default
          </li>
        )}
      </ul>
      <p className="mt-2 text-xs opacity-80">
        Nothing here is locked — you can always ask for more or less detail.
      </p>
      <Link to="/onboarding" className={`${buttonVariants('ghost', 'sm')} mt-3 px-0`}>
        Update your answers
      </Link>
    </Alert>
  );
}
