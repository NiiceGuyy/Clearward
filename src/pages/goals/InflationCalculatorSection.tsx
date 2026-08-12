import { useState } from 'react';
import { Card, CurrencyField, Disclaimer, Slider } from '@/components/ui';
import { calculateRealValue, formatCurrency, formatPercent } from '@/lib/finance';

export function InflationCalculatorSection() {
  const [amount, setAmount] = useState(50000);
  const [years, setYears] = useState(20);
  const [inflationPct, setInflationPct] = useState(0.03);

  const futurePurchasingPower = calculateRealValue(amount, inflationPct, years);

  return (
    <div>
      <div className="mb-5">
        <h2 className="font-display text-2xl font-medium text-harbor">Inflation Calculator</h2>
        <p className="mt-1.5 text-sm text-slate">
          See how inflation can affect what today's money would be able to buy in the future.
        </p>
      </div>

      <Card className="p-6 md:p-8">
        <div className="grid gap-6 sm:grid-cols-3">
          <CurrencyField label="Amount today" value={amount} onChange={setAmount} />
          <div>
            <label className="mb-1.5 block text-sm font-medium text-harbor" htmlFor="inflation-years">
              Years from now
            </label>
            <input
              id="inflation-years"
              type="number"
              min={1}
              max={60}
              value={years}
              onChange={(e) => setYears(Number(e.target.value) || 0)}
              className="w-full rounded-[var(--radius-sm)] border border-line bg-paper-100 px-4 py-2.5 font-figures text-harbor transition-colors focus:border-sage focus:outline-none"
            />
          </div>
          <Slider
            label="Hypothetical inflation rate"
            value={inflationPct}
            min={0}
            max={0.08}
            step={0.005}
            onChange={setInflationPct}
            formatValue={(v) => formatPercent(v, { fromDecimal: true })}
            tone="teal"
          />
        </div>

        <div className="mt-7 rounded-[var(--radius-md)] bg-paper-200 px-5 py-4">
          <p className="text-[15px] leading-relaxed text-harbor">
            {formatCurrency(amount)} today could have the purchasing power of approximately{' '}
            <span className="font-figures font-medium text-harbor">{formatCurrency(futurePurchasingPower)}</span>{' '}
            in {years} years, under a hypothetical {formatPercent(inflationPct, { fromDecimal: true })} annual
            inflation rate.
          </p>
        </div>
      </Card>

      <Disclaimer variant="projection" className="mt-4" />
    </div>
  );
}
