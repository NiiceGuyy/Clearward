import { Container } from '@/components/ui';
import { LearningPathSection } from './LearningPathSection';
import { EducationHubSection } from './EducationHubSection';
import { RiskExplorerSection } from './RiskExplorerSection';
import { getLearningPathProgress } from '@/lib/education/learningPath';
import { useBudgetStore } from '@/store/useBudgetStore';
import { useLearningStore } from '@/store/useLearningStore';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { calculateEmergencyFundMonths, calculateTotalMonthlyExpenses, calculateTotalMonthlyIncome } from '@/lib/finance';

export function Learn() {
  const { income, expenses, emergencyFund } = useBudgetStore();
  const { completedLessonIds, riskExplorerCompleted } = useLearningStore();
  const hasPortfolioHoldings = usePortfolioStore((s) => s.holdings.length > 0);

  const hasBudgetData =
    calculateTotalMonthlyIncome(income) > 0 || calculateTotalMonthlyExpenses(expenses) > 0;
  const emergencyFundMonths = calculateEmergencyFundMonths(emergencyFund);

  const progress = getLearningPathProgress({
    hasBudgetData,
    emergencyFundMonths,
    completedLessonIds,
    riskExplorerCompleted,
    hasPortfolioHoldings,
  });

  return (
    <Container className="space-y-14 py-10 md:py-14">
      <LearningPathSection progress={progress} />
      <EducationHubSection />
      <RiskExplorerSection />
    </Container>
  );
}
