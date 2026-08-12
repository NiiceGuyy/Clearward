import { useState } from 'react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
  className?: string;
}

/**
 * Hover/focus tooltip. This is the low-key version of "Explain This" —
 * a quick definition on hover. For longer explanations, pair with
 * `Modal` instead so the explanation has room to breathe.
 */
export function Tooltip({ content, children, className }: TooltipProps) {
  const [open, setOpen] = useState(false);

  return (
    <span
      className={cn('relative inline-flex', className)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {children}
      {open && (
        <span
          role="tooltip"
          className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 w-max max-w-[220px] -translate-x-1/2 rounded-[var(--radius-xs)] bg-harbor px-3 py-2 text-center text-xs leading-relaxed text-paper-100 shadow-[var(--shadow-lift)]"
        >
          {content}
          <span className="absolute left-1/2 top-full h-2 w-2 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-harbor" />
        </span>
      )}
    </span>
  );
}
