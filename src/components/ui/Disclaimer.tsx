import { Info } from 'lucide-react';
import { cn } from '@/lib/cn';
import { DISCLAIMERS } from '@/lib/finance/language';

interface DisclaimerProps {
  variant?: keyof typeof DISCLAIMERS;
  className?: string;
}

/**
 * Standard "this is education, not advice" note. Use this instead of
 * writing one-off disclaimer text so the wording — and the fact that
 * it appears at all — stays consistent across every projection,
 * simulator, and comparison in the app.
 */
export function Disclaimer({ variant = 'general', className }: DisclaimerProps) {
  return (
    <div
      className={cn(
        'flex items-start gap-2.5 rounded-[var(--radius-md)] bg-paper-200 px-4 py-3 text-sm text-slate',
        className,
      )}
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-300" aria-hidden="true" />
      <p>{DISCLAIMERS[variant]}</p>
    </div>
  );
}
