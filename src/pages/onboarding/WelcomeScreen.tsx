import { Compass } from 'lucide-react';
import { buttonVariants, Container } from '@/components/ui';

export function WelcomeScreen({ onStart }: { onStart: () => void }) {
  return (
    <Container className="flex min-h-[calc(100vh-4rem)] max-w-xl flex-col items-center justify-center py-16 text-center">
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-[var(--radius-md)] bg-sage-50 text-sage-600">
        <Compass className="h-6 w-6" aria-hidden="true" />
      </div>
      <h1 className="font-display text-3xl font-medium text-harbor sm:text-4xl">
        Let's start where you are.
      </h1>
      <p className="mt-4 max-w-md text-[15px] leading-relaxed text-slate">
        Whether you're completely new to investing or you've been doing it for years, we'll
        tailor the experience to you.
      </p>

      <button type="button" onClick={onStart} className={`${buttonVariants('primary', 'lg')} mt-8`}>
        Let's Get Started
      </button>
      <p className="mt-4 text-sm text-slate-300">This takes about 2 minutes.</p>
    </Container>
  );
}
