import { useState } from 'react';
import { Card } from '@/components/ui';
import { Slider } from '@/components/ui';

const RISK_LABELS = ['Conservative', 'Cautious', 'Balanced', 'Growth-focused', 'Aggressive'];
const RISK_COPY = [
  'Prioritizes stability. Smaller swings, smaller potential growth.',
  'Mostly steady, with a little room for growth.',
  'A mix of steady and growth-oriented holdings.',
  'Leans into growth. Can mean bigger ups and downs.',
  'Maximizes growth potential. Expect a bumpier ride.',
];

export function RiskExplorerPreview() {
  const [risk, setRisk] = useState(2);

  return (
    <Card className="p-6">
      <p className="mb-1 text-xs font-medium uppercase tracking-[0.1em] text-slate">
        Try it — drag the slider
      </p>
      <p className="font-figures text-2xl font-medium text-harbor">{RISK_LABELS[risk]}</p>
      <p className="mt-2 min-h-[40px] text-sm leading-relaxed text-slate">{RISK_COPY[risk]}</p>

      <Slider
        className="mt-5"
        value={risk}
        min={0}
        max={4}
        step={1}
        onChange={setRisk}
        formatValue={(v) => RISK_LABELS[v]}
        tone="teal"
      />
      <div className="mt-2 flex justify-between text-[11px] text-slate-300">
        <span>Steadier</span>
        <span>Bumpier</span>
      </div>
    </Card>
  );
}
