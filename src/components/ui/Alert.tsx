import { AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type AlertTone = 'info' | 'success' | 'warning' | 'negative';

const TONE_CONFIG: Record<AlertTone, { icon: typeof Info; classes: string }> = {
  info: { icon: Info, classes: 'bg-teal-100 text-teal-600' },
  success: { icon: CheckCircle2, classes: 'bg-sage-100 text-sage-600' },
  warning: { icon: AlertTriangle, classes: 'bg-paper-200 text-harbor' },
  negative: { icon: XCircle, classes: 'bg-brick-100 text-brick' },
};

interface AlertProps {
  tone?: AlertTone;
  title?: string;
  children: ReactNode;
  className?: string;
}

/**
 * Inline alert/callout. `negative` is reserved for genuine problems
 * (an error, an overdrawn account) — never used decoratively, so red
 * stays meaningful when a user actually sees it.
 */
export function Alert({ tone = 'info', title, children, className }: AlertProps) {
  const { icon: Icon, classes } = TONE_CONFIG[tone];
  return (
    <div className={cn('flex items-start gap-3 rounded-[var(--radius-md)] px-4 py-3', classes, className)}>
      <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <div className="text-sm leading-relaxed">
        {title && <p className="mb-0.5 font-medium">{title}</p>}
        <div>{children}</div>
      </div>
    </div>
  );
}
