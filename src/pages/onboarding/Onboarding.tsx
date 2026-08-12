import { useState } from 'react';
import { buttonVariants } from '@/components/ui';
import { cn } from '@/lib/cn';
import { useUserStore } from '@/store/useUserStore';
import { OnboardingLayout } from './OnboardingLayout';
import { QuestionScreen } from './QuestionScreen';
import { WelcomeScreen } from './WelcomeScreen';
import { ResultsScreen } from './ResultsScreen';
import { ONBOARDING_STEPS } from './onboardingSteps';
import type { StepId } from './onboardingSteps';

type Phase = 'welcome' | 'question' | 'results';

export function Onboarding() {
  const { profile, setExperience, setConfidence, setGoals, setCurrentInvestments, setRiskComfort, setTimeHorizon, setAge, completeOnboarding } =
    useUserStore();

  const [phase, setPhase] = useState<Phase>(profile.onboardingComplete ? 'results' : 'welcome');
  const [stepIndex, setStepIndex] = useState(0);

  const totalSteps = ONBOARDING_STEPS.length;
  const step = ONBOARDING_STEPS[stepIndex];

  function getValue(id: StepId): string | string[] | number | null {
    switch (id) {
      case 'experience':
        return profile.experience;
      case 'confidence':
        return profile.confidence;
      case 'goals':
        return profile.goals;
      case 'investments':
        return profile.currentInvestments;
      case 'riskComfort':
        return profile.riskComfort;
      case 'timeHorizon':
        return profile.timeHorizon;
      case 'age':
        return profile.age;
      default:
        return null;
    }
  }

  function setValue(id: StepId, value: string | string[] | number | null) {
    switch (id) {
      case 'experience':
        if (typeof value === 'string') setExperience(value as never);
        break;
      case 'confidence':
        if (typeof value === 'string') setConfidence(value as never);
        break;
      case 'goals':
        setGoals(Array.isArray(value) ? value : []);
        break;
      case 'investments':
        setCurrentInvestments(Array.isArray(value) ? value : []);
        break;
      case 'riskComfort':
        if (typeof value === 'string') setRiskComfort(value as never);
        break;
      case 'timeHorizon':
        if (typeof value === 'string') setTimeHorizon(value as never);
        break;
      case 'age':
        setAge(typeof value === 'number' ? value : null);
        break;
    }
  }

  const currentValue = getValue(step.id);
  const canContinue =
    step.kind === 'multi' || step.kind === 'number'
      ? true
      : currentValue !== null && currentValue !== undefined;

  function goNext() {
    if (stepIndex < totalSteps - 1) {
      setStepIndex((i) => i + 1);
    } else {
      completeOnboarding();
      setPhase('results');
    }
  }

  function goBack() {
    if (stepIndex > 0) {
      setStepIndex((i) => i - 1);
    } else {
      // Editing a completed profile should return to the summary,
      // not loop back to the first-time welcome screen.
      setPhase(profile.onboardingComplete ? 'results' : 'welcome');
    }
  }

  function startEditing() {
    setStepIndex(0);
    setPhase('question');
  }

  if (phase === 'welcome') {
    return <WelcomeScreen onStart={() => setPhase('question')} />;
  }

  if (phase === 'results') {
    return <ResultsScreen profile={profile} onEdit={startEditing} />;
  }

  return (
    <OnboardingLayout
      stepNumber={stepIndex + 1}
      totalSteps={totalSteps}
      onBack={goBack}
      footer={
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={goNext}
            className="text-sm font-medium text-slate underline-offset-2 transition-colors hover:text-harbor hover:underline"
          >
            Skip
          </button>
          <button
            type="button"
            onClick={goNext}
            disabled={!canContinue}
            className={cn(buttonVariants('primary', 'md'), !canContinue && 'opacity-50')}
          >
            {stepIndex === totalSteps - 1 ? 'See my starting point' : 'Continue'}
          </button>
        </div>
      }
    >
      <QuestionScreen step={step} value={currentValue} onChange={(v) => setValue(step.id, v)} />
    </OnboardingLayout>
  );
}
