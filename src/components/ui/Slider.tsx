import { useId } from 'react';
import type { InputHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

interface SliderProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange'> {
  label?: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  /** Formats the current value for display, e.g. "$1,200" or "Balanced". */
  formatValue?: (value: number) => string;
  tone?: 'sage' | 'teal';
}

/**
 * A single-thumb range slider. Renders the numeric value as it's
 * dragged so beginners always see the concrete number behind the
 * position — never just an abstract position on a track.
 */
export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  formatValue,
  tone = 'sage',
  className,
  ...props
}: SliderProps) {
  const id = useId();
  const percent = ((value - min) / (max - min)) * 100;
  const trackColor = tone === 'sage' ? '#16805a' : '#3f93a6';

  return (
    <div className={className}>
      {label && (
        <div className="mb-2 flex items-center justify-between text-sm">
          <label htmlFor={id} className="font-medium text-harbor">
            {label}
          </label>
          <span className="font-figures font-medium text-harbor">
            {formatValue ? formatValue(value) : value}
          </span>
        </div>
      )}
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className={cn('slider-input h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-100')}
        style={{
          background: `linear-gradient(to right, ${trackColor} ${percent}%, var(--color-slate-100) ${percent}%)`,
        }}
        {...props}
      />
    </div>
  );
}
