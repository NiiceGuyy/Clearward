import { useEffect, useId, useState } from 'react';
import type { ChangeEvent } from 'react';
import { cn } from '@/lib/cn';

interface CurrencyFieldProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  className?: string;
}

function formatWithCommas(value: number): string {
  return value.toLocaleString('en-US');
}

/**
 * Whole-dollar currency input. Displays comma thousands separators
 * live as the person types (e.g. typing "10000" shows "10,000"),
 * while the value passed to `onChange` — and up to the store — stays
 * a plain number.
 */
export function CurrencyField({ label, value, onChange, className }: CurrencyFieldProps) {
  const id = useId();
  const [display, setDisplay] = useState(value ? formatWithCommas(value) : '');

  // Keep the display in sync if the value changes from outside this
  // field (e.g. a store reset), without fighting the user mid-type —
  // this only fires when `value` itself changes, not on every render.
  useEffect(() => {
    setDisplay(value ? formatWithCommas(value) : '');
  }, [value]);

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const digitsOnly = e.target.value.replace(/[^\d]/g, '');
    if (digitsOnly === '') {
      setDisplay('');
      onChange(0);
      return;
    }
    const num = Number(digitsOnly);
    setDisplay(formatWithCommas(num));
    onChange(num);
  }

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-harbor">
        {label}
      </label>
      <div className="relative">
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate">$</span>
        <input
          id={id}
          type="text"
          inputMode="numeric"
          placeholder="0"
          value={display}
          onChange={handleChange}
          className={cn(
            'w-full rounded-[var(--radius-sm)] border border-line bg-paper-100 py-2.5 pl-8 pr-4 font-figures text-harbor placeholder:text-slate-300',
            'transition-colors focus:border-sage focus:outline-none',
          )}
        />
      </div>
    </div>
  );
}
