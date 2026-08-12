import { Shield } from 'lucide-react';
import { Alert, Card, CurrencyField, EmptyState } from '@/components/ui';
import { calculateEmergencyFundMonths } from '@/lib/finance';
import type { EmergencyFundInput } from '@/types/domain';

interface EmergencyFundSectionProps {
  emergencyFund: EmergencyFundInput;
  onChange: (field: keyof EmergencyFundInput, value: number) => void;
}

function getCoverageMessage(months: number): { tone: 'info' | 'warning' | 'success'; text: string } {
  if (months < 1) return { tone: 'info', text: 'Every bit helps — even a small cushion reduces stress from surprise expenses.' };
  if (months < 3) return { tone: 'info', text: "You're building a foundation. Many people aim for 3–6 months, but any amount is progress." };
  if (months < 6) return { tone: 'success', text: 'A solid cushion. This is within the range many educators point to as a common target.' };
  return { tone: 'success', text: "That's a well-cushioned position — you've got real breathing room for surprises." };
}

export function EmergencyFundSection({ emergencyFund, onChange }: EmergencyFundSectionProps) {
  const months = calculateEmergencyFundMonths(emergencyFund);
  const hasData = emergencyFund.monthlyEssentialExpenses > 0;

  return (
    <div id="emergency-fund-calculator">
      <h2 className="mb-5 font-display text-2xl font-medium text-harbor">Emergency Fund Calculator</h2>

      <Card>
        <div className="grid gap-5 sm:grid-cols-2">
          <CurrencyField
            label="Monthly essential expenses"
            value={emergencyFund.monthlyEssentialExpenses}
            onChange={(v) => onChange('monthlyEssentialExpenses', v)}
          />
          <CurrencyField
            label="Current emergency savings"
            value={emergencyFund.currentSavings}
            onChange={(v) => onChange('currentSavings', v)}
          />
        </div>

        <div className="mt-6">
          {hasData && months !== null ? (
            <>
              <p className="font-figures text-2xl font-medium text-harbor">
                ~{months} {months === 1 ? 'month' : 'months'}
              </p>
              <p className="mt-1 text-sm text-slate">
                Your current savings could cover approximately {months} {months === 1 ? 'month' : 'months'} of
                essential expenses.
              </p>
              <Alert tone={getCoverageMessage(months).tone} className="mt-4">
                {getCoverageMessage(months).text}
              </Alert>
            </>
          ) : (
            <EmptyState
              icon={Shield}
              title="See how many months you're covered for"
              description="Add your monthly essential expenses above to calculate your coverage."
              className="border-none bg-transparent py-6"
            />
          )}
        </div>
      </Card>
    </div>
  );
}
