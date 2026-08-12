import { HelpCircle } from 'lucide-react';
import { Card, Tooltip } from '@/components/ui';

const JARGON = [
  { term: 'Expense ratio', explain: 'The yearly fee a fund charges, taken automatically from your returns.' },
  { term: 'Diversification', explain: "Spreading money across different investments so one bad day doesn't sink everything." },
  { term: 'Dollar-cost averaging', explain: 'Investing the same amount on a regular schedule, regardless of price ups and downs.' },
  { term: 'Bull market', explain: 'A stretch of time when prices are generally rising.' },
];

/**
 * Demonstrates the "Explain This" pattern that runs throughout the
 * real product: any unfamiliar term gets a plain-language tooltip
 * on hover, right where the confusion happens, instead of sending
 * someone off to look it up.
 */
export function ExplainThisDemo() {
  return (
    <Card className="p-6">
      <p className="mb-1 text-xs font-medium uppercase tracking-[0.1em] text-slate">
        Hover any underlined term
      </p>
      <p className="mt-3 text-[15px] leading-loose text-harbor">
        Good investing habits often come down to{' '}
        <JargonTerm term="Diversification" />, sticking to{' '}
        <JargonTerm term="Dollar-cost averaging" />, and keeping an eye on a fund's{' '}
        <JargonTerm term="Expense ratio" /> — even during a{' '}
        <JargonTerm term="Bull market" />.
      </p>
    </Card>
  );
}

function JargonTerm({ term }: { term: string }) {
  const entry = JARGON.find((j) => j.term === term);
  if (!entry) return <span>{term}</span>;

  return (
    <Tooltip content={entry.explain}>
      <button
        type="button"
        className="inline-flex items-center gap-0.5 border-b border-dashed border-teal-600 font-medium text-teal-600"
      >
        {term}
        <HelpCircle className="h-3 w-3" aria-hidden="true" />
      </button>
    </Tooltip>
  );
}
