import type { LucideIcon } from 'lucide-react';
import { Sparkles } from 'lucide-react';
import { cn } from '@/lib/cn';

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export function EmptyState({
  icon: Icon = Sparkles,
  title,
  description,
  actionLabel,
  onAction,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center rounded-[var(--radius-lg)] border border-dashed border-line bg-paper-100 px-6 py-12 text-center',
        className,
      )}
    >
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] bg-sage-50 text-sage-600">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <p className="font-display text-lg font-medium text-harbor">{title}</p>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 inline-flex items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-sage px-5 py-2.5 text-[15px] font-medium text-paper-100 shadow-[var(--shadow-soft)] transition-colors hover:bg-sage-600"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
