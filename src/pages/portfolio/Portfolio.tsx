import { useState } from 'react';
import { PieChart, Plus } from 'lucide-react';
import { Container, EmptyState } from '@/components/ui';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { useUserStore } from '@/store/useUserStore';
import { getExperienceTier, shouldShowAdvancedMetrics } from '@/lib/onboarding/personalization';
import { getHoldingValue } from '@/lib/portfolio/holdingValue';
import { AddInvestmentModal } from './AddInvestmentModal';
import { PortfolioOverviewSection } from './PortfolioOverviewSection';
import { AllocationChartSection } from './AllocationChartSection';
import { PerformanceChartSection } from './PerformanceChartSection';
import { HealthCheckSection } from './HealthCheckSection';

export function Portfolio() {
  const holdings = usePortfolioStore((s) => s.holdings);
  const { profile } = useUserStore();
  const [modalOpen, setModalOpen] = useState(false);

  const tier = getExperienceTier(profile);
  const showAdvancedMetrics = shouldShowAdvancedMetrics(tier);
  const totalValue = holdings.reduce((sum, h) => sum + getHoldingValue(h), 0);

  if (holdings.length === 0) {
    return (
      <Container className="py-10 md:py-14">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="font-display text-3xl font-medium text-harbor">Portfolio Tracker</h1>
        </div>
        <EmptyState
          icon={PieChart}
          title="Your portfolio will appear here once you add your investments."
          description="Add a ticker (or Cash) and how much it's worth — no share counts or purchase details needed for this prototype."
          actionLabel="Add Investment"
          onAction={() => setModalOpen(true)}
          className="py-20"
        />
        <AddInvestmentModal open={modalOpen} onClose={() => setModalOpen(false)} />
      </Container>
    );
  }

  return (
    <Container className="space-y-14 py-10 md:py-14">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-3xl font-medium text-harbor">Portfolio Tracker</h1>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] bg-sage px-4 py-2.5 text-sm font-medium text-paper-100 shadow-[var(--shadow-soft)] transition-colors hover:bg-sage-600"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Investment
        </button>
      </div>

      <PortfolioOverviewSection holdings={holdings} />
      <AllocationChartSection holdings={holdings} />
      <PerformanceChartSection totalValue={totalValue} />
      <HealthCheckSection holdings={holdings} showAdvancedMetrics={showAdvancedMetrics} />

      <AddInvestmentModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </Container>
  );
}
