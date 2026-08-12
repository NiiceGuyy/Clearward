import type { ExperienceLevel, UserProfile } from '@/types/domain';

/**
 * Everything in the app that adapts to onboarding answers should
 * derive that behavior from here, rather than reading `profile.experience`
 * directly and re-deciding the threshold in five different places.
 *
 * Important: this tier is a DEFAULT, never a restriction. Every
 * feature stays fully reachable regardless of tier — this only
 * changes how much explanation surrounds it and which entry points
 * are emphasized.
 */
export type ExperienceTier = 'beginner' | 'experienced';

const EXPERIENCED_LEVELS: ExperienceLevel[] = ['intermediate', 'advanced', 'expert'];

export function getExperienceTier(profile: Pick<UserProfile, 'experience'>): ExperienceTier {
  if (profile.experience && EXPERIENCED_LEVELS.includes(profile.experience)) {
    return 'experienced';
  }
  // Defaults to 'beginner' both explicitly (beginner/basic) and when
  // onboarding hasn't been completed yet — the safer default is more
  // explanation, not less.
  return 'beginner';
}

export function getStartingPointMessage(tier: ExperienceTier): string {
  return tier === 'beginner'
    ? "We'll keep things simple to start."
    : "Let's go a little deeper.";
}

/** Whether "Explain This" style tooltips/callouts should appear by default. */
export function shouldShowExplainThis(tier: ExperienceTier): boolean {
  return tier === 'beginner';
}

/** Whether advanced metrics (Sharpe-ratio-style analytics, detailed breakdowns) should show by default. */
export function shouldShowAdvancedMetrics(tier: ExperienceTier): boolean {
  return tier === 'experienced';
}

/**
 * A short, human sentence describing what a beginner vs. experienced
 * default means in practice — used on the onboarding results screen
 * and can be reused wherever the tier needs explaining.
 */
export function getTierDescription(tier: ExperienceTier): string {
  return tier === 'beginner'
    ? 'More explanations, learning suggestions, and "Explain This" prompts alongside the numbers.'
    : 'More detailed metrics and portfolio analytics up front, with explanations available whenever you want them.';
}
