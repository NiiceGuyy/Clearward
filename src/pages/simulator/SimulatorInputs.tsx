import { Card, CurrencyField, Input, Label, Slider } from '@/components/ui';
import { formatPercent } from '@/lib/finance';

export interface SimulatorState {
  currentAge: number;
  targetAge: number;
  startingInvestment: number;
  monthlyContribution: number;
  annualReturnPct: number;
  inflationEnabled: boolean;
  inflationPct: number;
}

interface SimulatorInputsProps {
  state: SimulatorState;
  onChange: <K extends keyof SimulatorState>(field: K, value: SimulatorState[K]) => void;
}

export function SimulatorInputs({ state, onChange }: SimulatorInputsProps) {
  return (
    <Card className="p-6 md:p-8">
      <p className="mb-1 font-display text-lg font-medium text-harbor">What if...?</p>
      <p className="mb-6 text-sm text-slate">
        Change any number below and the projection updates immediately.
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="current-age">Current age</Label>
          <Input
            id="current-age"
            type="number"
            min={13}
            max={100}
            value={state.currentAge}
            onChange={(e) => onChange('currentAge', Number(e.target.value) || 0)}
            className="font-figures"
          />
        </div>
        <div>
          <Label htmlFor="target-age">Target age</Label>
          <Input
            id="target-age"
            type="number"
            min={state.currentAge + 1}
            max={110}
            value={state.targetAge}
            onChange={(e) => onChange('targetAge', Number(e.target.value) || 0)}
            className="font-figures"
          />
        </div>

        <CurrencyField
          label="Starting investment"
          value={state.startingInvestment}
          onChange={(v) => onChange('startingInvestment', v)}
        />
        <CurrencyField
          label="Monthly contribution"
          value={state.monthlyContribution}
          onChange={(v) => onChange('monthlyContribution', v)}
        />
      </div>

      <div className="mt-6">
        <Slider
          label="Hypothetical annual return"
          value={state.annualReturnPct}
          min={0}
          max={0.12}
          step={0.005}
          onChange={(v) => onChange('annualReturnPct', v)}
          formatValue={(v) => formatPercent(v, { fromDecimal: true })}
        />
        <p className="mt-1.5 text-xs text-slate-300">
          An assumption you're choosing to explore — not a promised or predicted return.
        </p>
      </div>

      <div className="mt-6 border-t border-line pt-5">
        <label className="flex items-center gap-2.5 text-sm font-medium text-harbor">
          <input
            type="checkbox"
            checked={state.inflationEnabled}
            onChange={(e) => onChange('inflationEnabled', e.target.checked)}
            className="h-4 w-4 rounded border-line accent-[#16805a]"
          />
          Adjust for inflation
        </label>
        {state.inflationEnabled && (
          <Slider
            className="mt-4"
            label="Assumed inflation rate"
            value={state.inflationPct}
            min={0}
            max={0.06}
            step={0.005}
            onChange={(v) => onChange('inflationPct', v)}
            formatValue={(v) => formatPercent(v, { fromDecimal: true })}
            tone="teal"
          />
        )}
      </div>
    </Card>
  );
}
