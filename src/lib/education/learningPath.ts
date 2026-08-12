import type { LucideIcon } from 'lucide-react';
import { BookOpen, Gauge, Layers, Search, Shield, Wallet } from 'lucide-react';
import { LESSONS } from './lessons';

export interface LearningPathStep {
  id: string;
  step: number;
  title: string;
  description: string;
  icon: LucideIcon;
  ctaLabel: string;
  ctaTo: string;
  /** True for steps whose real feature isn't built yet — shown honestly rather than faked. */
  upcoming?: boolean;
  /** Partial-progress text for multi-criteria steps, e.g. "2 of 6 core lessons". */
  progressLabel?: string;
}

export const LEARNING_PATH_STEPS: LearningPathStep[] = [
  {
    id: 'understand-money',
    step: 1,
    title: 'Understand your money',
    description: 'See where your money goes and what you have to work with.',
    icon: Wallet,
    ctaLabel: 'Go to your dashboard',
    ctaTo: '/dashboard',
  },
  {
    id: 'emergency-fund',
    step: 2,
    title: 'Build an emergency fund',
    description: 'Give yourself a cushion before you start investing.',
    icon: Shield,
    ctaLabel: 'Emergency fund calculator',
    ctaTo: '/dashboard#emergency-fund-calculator',
  },
  {
    id: 'understand-investing',
    step: 3,
    title: 'Understand investing',
    description: 'Learn the core concepts — stocks, ETFs, bonds, and more.',
    icon: BookOpen,
    ctaLabel: 'Browse lessons',
    ctaTo: '/learn#education-hub',
  },
  {
    id: 'learn-risk',
    step: 4,
    title: 'Learn about risk',
    description: 'Explore how much risk feels right for you.',
    icon: Gauge,
    ctaLabel: 'Try the risk explorer',
    ctaTo: '/learn#risk-explorer',
  },
  {
    id: 'explore-investments',
    step: 5,
    title: 'Explore investments',
    description: 'See what stocks, funds, and accounts actually look like.',
    icon: Search,
    ctaLabel: 'Search a ticker',
    ctaTo: '/explorer',
  },
  {
    id: 'build-portfolio',
    step: 6,
    title: 'Build a portfolio',
    description: 'Add what you actually hold and see it as a whole.',
    icon: Layers,
    ctaLabel: 'Go to your portfolio',
    ctaTo: '/portfolio',
  },
];

const CORE_INVESTING_LESSON_IDS = [
  'what-is-a-stock',
  'what-is-an-etf',
  'what-is-a-bond',
  'what-is-diversification',
  'what-is-compound-interest',
  'what-is-an-index-fund',
];

export interface LearningPathInputs {
  hasBudgetData: boolean;
  emergencyFundMonths: number | null;
  completedLessonIds: string[];
  riskExplorerCompleted: boolean;
  hasPortfolioHoldings: boolean;
}

/**
 * Derives real completion state for each step from actual app data —
 * budget entries, emergency fund inputs, lesson completions, and
 * whether the risk explorer has been used — rather than faking
 * progress.
 */
export function getLearningPathProgress(inputs: LearningPathInputs) {
  const coreCompletedCount = CORE_INVESTING_LESSON_IDS.filter((id) =>
    inputs.completedLessonIds.includes(id),
  ).length;
  const allLessonsCompleted = inputs.completedLessonIds.length >= LESSONS.length;

  const completionById: Record<string, boolean> = {
    'understand-money': inputs.hasBudgetData,
    'emergency-fund': (inputs.emergencyFundMonths ?? 0) >= 1,
    // Any core lesson marked learned counts — the point is to show
    // responsive progress as soon as someone engages, the way
    // Education Hub does per-lesson, rather than withholding any
    // feedback until an arbitrary count is hit.
    'understand-investing': coreCompletedCount >= 1,
    'learn-risk': inputs.riskExplorerCompleted,
    'explore-investments': allLessonsCompleted,
    'build-portfolio': inputs.hasPortfolioHoldings,
  };

  const progressLabelById: Record<string, string | undefined> = {
    'understand-investing': `${coreCompletedCount} of ${CORE_INVESTING_LESSON_IDS.length} core lessons`,
    'explore-investments': `${inputs.completedLessonIds.length} of ${LESSONS.length} lessons`,
  };

  const steps = LEARNING_PATH_STEPS.map((step) => ({
    ...step,
    complete: completionById[step.id] ?? false,
    progressLabel: progressLabelById[step.id],
  }));

  const completedCount = steps.filter((s) => s.complete).length;
  return { steps, completedCount, totalSteps: steps.length };
}
