import { cn } from '@/lib/cn';

interface ProgressBarProps {
  /** 0–100 */
  value: number;
  tone?: 'sage' | 'teal';
  className?: string;
  label?: string;
}

export function ProgressBar({ value, tone = 'sage', className, label }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div className={className}>
      {label && (
        <div className="mb-1.5 flex items-center justify-between text-sm">
          <span className="text-slate">{label}</span>
          <span className="font-figures font-medium text-harbor">{clamped.toFixed(0)}%</span>
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-2 w-full overflow-hidden rounded-full bg-slate-100"
      >
        <div
          className={cn(
            'h-full rounded-full transition-[width] duration-500 ease-out',
            tone === 'sage' ? 'bg-sage' : 'bg-teal',
          )}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
