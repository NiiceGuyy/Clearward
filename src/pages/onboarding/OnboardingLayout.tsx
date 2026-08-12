import type { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Container, ProgressBar } from '@/components/ui';

interface OnboardingLayoutProps {
  stepNumber: number;
  totalSteps: number;
  onBack?: () => void;
  children: ReactNode;
  footer: ReactNode;
}

export function OnboardingLayout({ stepNumber, totalSteps, onBack, children, footer }: OnboardingLayoutProps) {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col bg-paper">
      <Container className="w-full max-w-xl flex-1 py-10 md:py-16">
        <div className="mb-8">
          <div className="mb-3 flex items-center justify-between">
            {onBack ? (
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate transition-colors hover:text-harbor"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back
              </button>
            ) : (
              <span />
            )}
            <span className="text-sm font-medium text-slate">
              Step {stepNumber} of {totalSteps}
            </span>
          </div>
          <ProgressBar value={(stepNumber / totalSteps) * 100} tone="sage" />
        </div>

        <div className="animate-[fadeIn_0.25s_ease-out]">{children}</div>
      </Container>

      <div className="border-t border-line bg-paper-100 py-5">
        <Container className="max-w-xl">{footer}</Container>
      </div>
    </div>
  );
}
