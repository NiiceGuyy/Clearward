import {
  CONFIDENCE_OPTIONS,
  EXPERIENCE_OPTIONS,
  GOAL_OPTIONS,
  INVESTMENT_OPTIONS,
  RISK_COMFORT_OPTIONS,
  TIME_HORIZON_OPTIONS,
} from '@/lib/onboarding/questions';

export type StepId =
  | 'experience'
  | 'confidence'
  | 'goals'
  | 'investments'
  | 'riskComfort'
  | 'timeHorizon'
  | 'age';

export interface StepConfig {
  id: StepId;
  kind: 'single' | 'multi' | 'number';
  title: string;
  subtitle?: string;
  /** Extra context shown above the options, e.g. the drawdown scenario. */
  scenario?: string;
  options?: { value: string; label: string }[];
}

export const ONBOARDING_STEPS: StepConfig[] = [
  {
    id: 'experience',
    kind: 'single',
    title: 'How familiar are you with investing?',
    options: EXPERIENCE_OPTIONS,
  },
  {
    id: 'confidence',
    kind: 'single',
    title: 'How confident do you feel about your finances?',
    options: CONFIDENCE_OPTIONS,
  },
  {
    id: 'goals',
    kind: 'multi',
    title: 'What would you like to accomplish?',
    subtitle: 'Choose as many as apply.',
    options: GOAL_OPTIONS,
  },
  {
    id: 'investments',
    kind: 'multi',
    title: 'Do you currently have investments?',
    subtitle: 'Choose as many as apply.',
    options: INVESTMENT_OPTIONS,
  },
  {
    id: 'riskComfort',
    kind: 'single',
    title: 'How would that feel?',
    scenario:
      'Imagine you invested $10,000 and your account dropped to $8,000 during a market downturn.',
    subtitle: "This is just to get a general sense of your comfort level — it's not a definitive measure of your risk tolerance.",
    options: RISK_COMFORT_OPTIONS,
  },
  {
    id: 'timeHorizon',
    kind: 'single',
    title: 'When might you need this money?',
    options: TIME_HORIZON_OPTIONS,
  },
  {
    id: 'age',
    kind: 'number',
    title: 'How old are you?',
    subtitle: 'Totally optional — this just helps tailor examples to your stage of life.',
  },
];
