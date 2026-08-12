import { TrendingUp } from 'lucide-react';
import { Card, CurrencyField, EmptyState, GrowthAreaChart, Stat } from '@/components/ui';
import { formatCurrency } from '@/lib/finance';
import { ASSET_LABELS, LIABILITY_LABELS } from '@/lib/dashboard/dashboardData';
import { generateIllustrativeNetWorthTrend } from '@/lib/dashboard/netWorthTrend';
import type { AssetCategory, LiabilityCategory } from '@/types/domain';

interface NetWorthSectionProps {
  assets: Record<AssetCategory, number>;
  liabilities: Record<LiabilityCategory, number>;
  onAssetChange: (category: AssetCategory, value: number) => void;
  onLiabilityChange: (category: LiabilityCategory, value: number) => void;
  hasNetWorthData: boolean;
  totalAssets: number;
  totalLiabilities: number;
  netWorth: number;
}

export function NetWorthSection({
  assets,
  liabilities,
  onAssetChange,
  onLiabilityChange,
  hasNetWorthData,
  totalAssets,
  totalLiabilities,
  netWorth,
}: NetWorthSectionProps) {
  return (
    <div id="net-worth">
      <h2 className="mb-5 font-display text-2xl font-medium text-harbor">Net Worth</h2>

      <div className="grid gap-5 md:grid-cols-2">
        <Card>
          <p className="mb-4 font-display text-lg font-medium text-harbor">Assets</p>
          <div className="grid grid-cols-2 gap-4">
            {(Object.keys(ASSET_LABELS) as AssetCategory[]).map((category) => (
              <CurrencyField
                key={category}
                label={ASSET_LABELS[category]}
                value={assets[category]}
                onChange={(v) => onAssetChange(category, v)}
              />
            ))}
          </div>
        </Card>

        <Card>
          <p className="mb-4 font-display text-lg font-medium text-harbor">Liabilities</p>
          <div className="grid grid-cols-2 gap-4">
            {(Object.keys(LIABILITY_LABELS) as LiabilityCategory[]).map((category) => (
              <CurrencyField
                key={category}
                label={LIABILITY_LABELS[category]}
                value={liabilities[category]}
                onChange={(v) => onLiabilityChange(category, v)}
              />
            ))}
          </div>
        </Card>
      </div>

      <div className="mt-5">
        {hasNetWorthData ? (
          <Card>
            <div className="mb-5 flex flex-wrap items-center gap-x-10 gap-y-4">
              <Stat label="Total assets" value={formatCurrency(totalAssets)} />
              <Stat label="Total liabilities" value={formatCurrency(totalLiabilities)} />
              <Stat
                label="Net worth"
                value={formatCurrency(netWorth)}
                deltaTone={netWorth >= 0 ? 'positive' : 'negative'}
              />
            </div>
            <GrowthAreaChart
              data={generateIllustrativeNetWorthTrend(netWorth)}
              height={220}
            />
            <p className="mt-2 text-xs text-slate-300">
              Illustrative trend leading to your current net worth — real history will build up
              here the more you keep your numbers updated.
            </p>
          </Card>
        ) : (
          <EmptyState
            icon={TrendingUp}
            title="See your net worth and how it could trend"
            description="Add what you own and what you owe above, and we'll calculate your net worth and show a trend leading up to it."
            actionLabel="Add My Numbers"
            onAction={() => document.getElementById('net-worth')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          />
        )}
      </div>
    </div>
  );
}
