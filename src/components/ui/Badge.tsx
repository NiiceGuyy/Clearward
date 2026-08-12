import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

type BadgeTone = 'sage' | 'teal' | 'slate' | 'brick';

const toneClasses: Record<BadgeTone, string> = {
  sage: 'bg-sage-100 text-sage-600',
  teal: 'bg-teal-100 text-teal-600',
  slate: 'bg-slate-100 text-slate',
  brick: 'bg-brick-100 text-brick',
};

export function Badge({
  tone = 'slate',
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement> & { tone?: BadgeTone }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium',
        toneClasses[tone],
        className,
      )}
      {...props}
    />
  );
}
