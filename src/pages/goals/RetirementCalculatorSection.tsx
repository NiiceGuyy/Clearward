import { useMemo, useState } from 'react';
import { Card, ComparisonLineChart, CurrencyField, Disclaimer, Input, Label, Slider } from '@/components/ui';
import { buildRateComparisonData } from '@/lib/simulator/scenarios';
import { formatCurrency, formatPercent } from '@/lib/finance';

const SCENARIO_RATES = [0.04, 0.07, 0.1];
const SCENARIO_LABELS = ['Conservative (4%)', 'Moderate (7%)', 'Growth-focused (10%)'];
const SCENARIO_COLORS = ['#a7adb8', '#3f93a6', '#16805a'];

export function RetirementCalculatorSection() {
  const [currentAge, setCurrentAge] = useState(30);
  const [retirementAge, setRetirementAge] = useState(65);
  const [currentSavings, setCurrentSavings] = useState(20000);
  const [monthlyContribution, setMonthlyContribution] = useState(500);
  const [customRatePct, setCustomRatePct] = useState(0.07);

  const years = Math.max(0, retirementAge - currentAge);
  const rates = useMemo(() => {
    const set = new Set([...SCENARIO_RATES, customRatePct]);
    return Array.from(set).sort((a, b) => a - b);
  }, [customRatePct]);

  const { data, seriesKeys } = useMemo(
    () =>
      buildRateComparisonData(
        { principal: currentSavings, contributionPerPeriod: monthlyContribution, years },
        rates,
      ),
    [currentSavings, monthlyContribution, years, rates],
  );

  const finalPoint = data[data.length - 1];

  return (
    <div>
      <div className="mb-5">
        <h2 className="font-display text-2xl font-medium text-harbor">Retirement Calculator</h2>
        <p className="mt-1.5 text-sm text-slate">
          See how your retirement savings could hypothetically grow under a few different return
          scenarios.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[320px_1fr] lg:items-start">
        <Card className="p-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="ret-current-age">Current age</Label>
              <Input
                id="ret-current-age"
                type="number"
                min={13}
                max={100}
                value={currentAge}
                onChange={(e) => setCurrentAge(Number(e.target.value) || 0)}
                className="font-figures"
              />
            </div>
            <div>
              <Label htmlFor="ret-age">Retirement age</Label>
              <Input
                id="ret-age"
                type="number"
                min={currentAge + 1}
                max={110}
                value={retirementAge}
                onChange={(e) => setRetirementAge(Number(e.target.value) || 0)}
                className="font-figures"
              />
            </div>
          </div>

          <CurrencyField
            label="Current retirement savings"
            value={currentSavings}
            onChange={setCurrentSavings}
            className="mt-4"
          />
          <CurrencyField
            label="Monthly contribution"
            value={monthlyContribution}
            onChange={setMonthlyContribution}
            className="mt-4"
          />

          <Slider
            className="mt-5"
            label="Hypothetical annual return"
            value={customRatePct}
            min={0}
            max={0.12}
            step={0.005}
            onChange={setCustomRatePct}
            formatValue={(v) => formatPercent(v, { fromDecimal: true })}
          />
        </Card>

        <div>
          {years <= 0 ? (
            <Card className="p-6 text-sm text-slate">Retirement age must be later than your current age.</Card>
          ) : (
            <>
              <Card className="p-6 md:p-8">
                <ComparisonLineChart
                  data={data}
                  height={280}
                  series={rates.map((r, i) => ({
                    key: seriesKeys[i],
                    label: SCENARIO_RATES.includes(r)
                      ? SCENARIO_LABELS[SCENARIO_RATES.indexOf(r)]
                      : `Your assumption (${(r * 100).toFixed(1)}%)`,
                    color: SCENARIO_RATES.includes(r) ? SCENARIO_COLORS[SCENARIO_RATES.indexOf(r)] : '#c9a13f',
                  }))}
                />
                <div className="mt-6 grid gap-4 border-t border-line pt-5 sm:grid-cols-3">
                  {rates.map((r, i) => (
                    <div key={r}>
                      <p className="text-xs font-medium text-slate">
                        {SCENARIO_RATES.includes(r)
                          ? SCENARIO_LABELS[SCENARIO_RATES.indexOf(r)]
                          : `Your assumption (${(r * 100).toFixed(1)}%)`}
                      </p>
                      <p className="mt-1 font-figures text-lg font-medium text-harbor">
                        {formatCurrency(Number(finalPoint[seriesKeys[i]]))}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>
              <Disclaimer variant="projection" className="mt-4" />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
