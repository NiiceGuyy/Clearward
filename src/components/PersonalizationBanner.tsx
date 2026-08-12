import { Link } from 'react-router-dom';
import { GraduationCap, LineChart, Sparkles } from 'lucide-react';
import { Alert } from '@/components/ui';
import { useUserStore } from '@/store/useUserStore';
import { getExperienceTier, shouldShowAdvancedMetrics, shouldShowExplainThis } from '@/lib/onboarding/personalization';

interface PersonalizationBannerProps {
  /** Where to send someone who hasn't completed onboarding yet. */
  onboardingPromptTo?: string;
  className?: string;
}

/**
 * Surfaces how the questionnaire is shaping this specific page. Kept
 * intentionally light — one line, not a lecture — since the point is
 * to make personalization visible and useful, not to nag. Place this
 * near the top of any page where beginner vs. experienced defaults
 * genuinely differ.
 */
export function PersonalizationBanner({ onboardingPromptTo = '/onboarding', className }: PersonalizationBannerProps) {
  const { profile } = useUserStore();

  if (!profile.onboardingComplete) {
    return (
      <Alert tone="info" title="Get a personalized starting point" className={className}>
        <Link to={onboardingPromptTo} className="font-medium underline underline-offset-2">
          Take the 2-minute questionnaire
        </Link>{' '}
        and we'll tailor explanations and detail level to you.
      </Alert>
    );
  }

  const tier = getExperienceTier(profile);
  const showExplain = shouldShowExplainThis(tier);
  const showAdvanced = shouldShowAdvancedMetrics(tier);

  return (
    <Alert
      tone="success"
      title={tier === 'beginner' ? 'Set up for a beginner' : 'Set up for an experienced investor'}
      className={className}
    >
      <span className="flex flex-wrap items-center gap-1.5">
        {showExplain && (
          <>
            <GraduationCap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> More explanations and Explain This
            prompts are on by default.
          </>
        )}
        {showAdvanced && (
          <>
            <LineChart className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> Detailed metrics show by default —
            nothing is hidden either way.
          </>
        )}
        <Link to="/onboarding" className="ml-1 inline-flex items-center gap-1 font-medium underline underline-offset-2">
          <Sparkles className="h-3 w-3" aria-hidden="true" />
          Update your answers
        </Link>
      </span>
    </Alert>
  );
}
