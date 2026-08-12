import { useState } from 'react';
import { AllocationDonutChart, Card, Disclaimer, Slider } from '@/components/ui';
import { RISK_PROFILES } from '@/lib/education/riskProfiles';
import { formatCurrency } from '@/lib/finance';
import { useLearningStore } from '@/store/useLearningStore';

const SLICE_COLORS = ['#16805a', '#3f93a6', '#a7adb8'];
const EXAMPLE_AMOUNT = 10000;

export function RiskExplorerSection() {
  const [index, setIndex] = useState(2); // default to "Moderate"
  const markRiskExplorerCompleted = useLearningStore((s) => s.markRiskExplorerCompleted);
  const profile = RISK_PROFILES[index];

  // Only counts as "explored risk" for the learning path on a real
  // interaction — not just from the default value rendering on
  // mount. This only ever turns the step on, never restricts anything.
  function handleChange(value: number) {
    setIndex(value);
    markRiskExplorerCompleted();
  }

  const donutData = [
    { label: 'Stocks', value: profile.allocation.stocks },
    { label: 'Bonds', value: profile.allocation.bonds },
    { label: 'Cash / Other', value: profile.allocation.cashOther },
  ];

  const strongYearAmount = Math.round(EXAMPLE_AMOUNT * (1 + profile.strongYearPct));
  const weakYearAmount = Math.round(EXAMPLE_AMOUNT * (1 + profile.weakYearPct));

  return (
    <div id="risk-explorer">
      <div className="mb-5">
        <h2 className="font-display text-2xl font-medium text-harbor">Risk Explorer</h2>
        <p className="mt-1.5 text-sm text-slate">
          Drag the slider to see how different hypothetical mixes could behave. This is an
          educational tool, not a personal recommendation.
        </p>
      </div>

      <Card className="p-6 md:p-8">
        <Slider
          value={index}
          min={0}
          max={RISK_PROFILES.length - 1}
          step={1}
          onChange={handleChange}
          formatValue={(v) => RISK_PROFILES[v].label}
          tone="teal"
          label="Hypothetical risk comfort"
        />
        <div className="mt-1 flex justify-between text-[11px] text-slate-300">
          <span>Steadier</span>
          <span>Bumpier</span>
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-[200px_1fr]">
          <div className="w-full max-w-[200px]">
            <AllocationDonutChart data={donutData} height={200} />
            <ul className="mt-3 space-y-1.5 text-sm">
              {donutData.map((d, i) => (
                <li key={d.label} className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ background: SLICE_COLORS[i] }}
                    aria-hidden="true"
                  />
                  <span className="text-harbor">{d.label}</span>
                  <span className="ml-auto font-figures text-slate">{d.value}%</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-5">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.08em] text-slate">Potential volatility</p>
              <p className="mt-1 font-display text-lg font-medium text-harbor">{profile.volatilityLabel}</p>
              <p className="mt-1 text-sm text-slate">{profile.volatilityDescription}</p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-[0.08em] text-slate">
                Hypothetical return range
              </p>
              <p className="mt-1 font-display text-lg font-medium text-harbor">{profile.hypotheticalReturnRange}</p>
              <p className="mt-1 text-sm text-slate">
                An illustrative long-run example — not a promise or a prediction.
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-[0.08em] text-slate">Example scenario</p>
              <p className="mt-1 text-sm leading-relaxed text-harbor">
                If you'd hypothetically invested {formatCurrency(EXAMPLE_AMOUNT)} in a mix like this: in a
                strong year, it might grow to around{' '}
                <span className="font-figures font-medium text-sage-600">{formatCurrency(strongYearAmount)}</span>.
                In a weak year, it might fall to around{' '}
                <span className="font-figures font-medium text-brick">{formatCurrency(weakYearAmount)}</span>.
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-[0.08em] text-slate">Risk & reward tradeoff</p>
              <p className="mt-1 text-sm leading-relaxed text-slate">{profile.tradeoffExplanation}</p>
            </div>
          </div>
        </div>
      </Card>

      <Disclaimer variant="projection" className="mt-4" />
    </div>
  );
}
