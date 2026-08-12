import { Check } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Input } from '@/components/ui';
import type { StepConfig } from './onboardingSteps';

interface QuestionScreenProps {
  step: StepConfig;
  value: string | string[] | number | null;
  onChange: (value: string | string[] | number | null) => void;
}

export function QuestionScreen({ step, value, onChange }: QuestionScreenProps) {
  return (
    <div>
      {step.scenario && (
        <p className="mb-4 rounded-[var(--radius-md)] bg-paper-200 px-4 py-3 text-[15px] italic leading-relaxed text-harbor">
          {step.scenario}
        </p>
      )}
      <h1 className="font-display text-2xl font-medium text-harbor sm:text-3xl">{step.title}</h1>
      {step.subtitle && <p className="mt-3 text-[15px] leading-relaxed text-slate">{step.subtitle}</p>}

      <div className="mt-7">
        {step.kind === 'single' && (
          <SingleSelect
            options={step.options ?? []}
            value={value as string | null}
            onChange={onChange}
          />
        )}
        {step.kind === 'multi' && (
          <MultiSelect
            options={step.options ?? []}
            value={(value as string[]) ?? []}
            onChange={onChange}
          />
        )}
        {step.kind === 'number' && (
          <NumberInput value={value as number | null} onChange={onChange} />
        )}
      </div>
    </div>
  );
}

function SingleSelect({
  options,
  value,
  onChange,
}: {
  options: { value: string; label: string }[];
  value: string | null;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-2.5">
      {options.map((opt) => {
        const selected = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            aria-pressed={selected}
            className={cn(
              'flex items-center justify-between rounded-[var(--radius-md)] border px-5 py-4 text-left text-[15px] font-medium transition-all',
              selected
                ? 'border-sage bg-sage-50 text-sage-600'
                : 'border-line bg-paper-100 text-harbor hover:border-sage/50',
            )}
          >
            {opt.label}
            {selected && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
          </button>
        );
      })}
    </div>
  );
}

function MultiSelect({
  options,
  value,
  onChange,
}: {
  options: { value: string; label: string }[];
  value: string[];
  onChange: (v: string[]) => void;
}) {
  const toggle = (v: string) => {
    onChange(value.includes(v) ? value.filter((x) => x !== v) : [...value, v]);
  };

  return (
    <div className="grid gap-2.5 sm:grid-cols-2">
      {options.map((opt) => {
        const selected = value.includes(opt.value);
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => toggle(opt.value)}
            aria-pressed={selected}
            className={cn(
              'flex items-center justify-between rounded-[var(--radius-md)] border px-4 py-3.5 text-left text-sm font-medium transition-all',
              selected
                ? 'border-sage bg-sage-50 text-sage-600'
                : 'border-line bg-paper-100 text-harbor hover:border-sage/50',
            )}
          >
            {opt.label}
            {selected && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
          </button>
        );
      })}
    </div>
  );
}

function NumberInput({ value, onChange }: { value: number | null; onChange: (v: number | null) => void }) {
  return (
    <Input
      type="number"
      inputMode="numeric"
      min={13}
      max={110}
      placeholder="Your age"
      value={value ?? ''}
      onChange={(e) => {
        const raw = e.target.value;
        onChange(raw === '' ? null : Number(raw));
      }}
      className="max-w-[160px] font-figures text-lg"
    />
  );
}
