import { HelpCircle } from 'lucide-react';
import { Tooltip } from '@/components/ui';
import { getMetricExplanation } from '@/lib/education/metricGlossary';

interface MetricTileProps {
  label: string;
  value: string;
  /** Pass false to suppress the tooltip even if a glossary entry exists (rarely needed). */
  explain?: boolean;
}

export function MetricTile({ label, value, explain = true }: MetricTileProps) {
  const explanation = explain ? getMetricExplanation(label) : undefined;

  return (
    <div>
      <span className="flex items-center gap-1 text-xs text-slate">
        {label}
        {explanation && (
          <Tooltip content={explanation}>
            <HelpCircle className="h-3 w-3 text-slate-300" aria-hidden="true" />
          </Tooltip>
        )}
      </span>
      <p className="mt-1 font-figures font-medium text-harbor">{value}</p>
    </div>
  );
}
