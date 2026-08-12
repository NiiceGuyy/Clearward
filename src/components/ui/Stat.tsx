import { cn } from '@/lib/cn';
import type { ReactNode } from 'react';

interface StatProps {
  label: ReactNode;
  value: string;
  delta?: string;
  deltaTone?: 'positive' | 'negative' | 'neutral';
  className?: string;
}

export function Stat({ label, value, delta, deltaTone = 'neutral', className }: StatProps) {
  return (
    <div className={cn('flex min-w-0 flex-col gap-1.5', className)}>
      <span className="truncate text-sm text-slate">{label}</span>
      <span className="font-figures text-2xl font-medium leading-tight text-harbor sm:text-[1.7rem]">
        {value}
      </span>
      {delta && (
        <span
          className={cn(
            'font-figures text-sm font-medium',
            deltaTone === 'positive' && 'text-sage-600',
            deltaTone === 'negative' && 'text-brick',
            deltaTone === 'neutral' && 'text-slate',
          )}
        >
          {delta}
        </span>
      )}
    </div>
  );
}
