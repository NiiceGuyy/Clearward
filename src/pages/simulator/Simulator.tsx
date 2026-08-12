import { useState } from 'react';
import { Container } from '@/components/ui';
import { SimulatorInputs } from './SimulatorInputs';
import type { SimulatorState } from './SimulatorInputs';
import { SimulatorResults } from './SimulatorResults';
import { CompareRatesSection } from './CompareRatesSection';
import { StartEarlierSection } from './StartEarlierSection';

const DEFAULT_STATE: SimulatorState = {
  currentAge: 30,
  targetAge: 65,
  startingInvestment: 5000,
  monthlyContribution: 300,
  annualReturnPct: 0.07,
  inflationEnabled: false,
  inflationPct: 0.03,
};

export function Simulator() {
  const [state, setState] = useState<SimulatorState>(DEFAULT_STATE);

  function handleChange<K extends keyof SimulatorState>(field: K, value: SimulatorState[K]) {
    setState((s) => ({ ...s, [field]: value }));
  }

  return (
    <Container className="space-y-14 py-10 md:py-14">
      <div>
        <h1 className="font-display text-3xl font-medium text-harbor">Compound Growth Simulator</h1>
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-slate">
          Every figure below is a hypothetical illustration based on the assumptions you set — not a
          prediction, and not personalized advice.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[380px_1fr] lg:items-start">
        <SimulatorInputs state={state} onChange={handleChange} />
        <SimulatorResults state={state} />
      </div>

      <CompareRatesSection state={state} />
      <StartEarlierSection state={state} />
    </Container>
  );
}
