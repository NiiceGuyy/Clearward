import { useMemo } from 'react';
import { Container } from '@/components/ui';
import { PersonalizationBanner } from '@/components/PersonalizationBanner';
import { useBudgetStore } from '@/store/useBudgetStore';
import {
  calculateNetWorth,
  calculateSavingsRate,
  calculateTotalMonthlyExpenses,
  calculateTotalMonthlyIncome,
} from '@/lib/finance';
import { ASSET_LABELS, LIABILITY_LABELS, MOCK_SNAPSHOT } from '@/lib/dashboard/dashboardData';
import { SnapshotSection } from './SnapshotSection';
import { IncomeExpensesSection } from './IncomeExpensesSection';
import { MoneyAllocationSection } from './MoneyAllocationSection';
import { NetWorthSection } from './NetWorthSection';
import { EmergencyFundSection } from './EmergencyFundSection';

export function Dashboard() {
  const {
    income,
    expenses,
    assets,
    liabilities,
    emergencyFund,
    setIncomeFrequency,
    setIncomeAmount,
    setOtherIncome,
    setExpense,
    setAsset,
    setLiability,
    setEmergencyFundField,
  } = useBudgetStore();

  const budget = useMemo(() => {
    const totalMonthlyIncome = calculateTotalMonthlyIncome(income);
    const totalMonthlyExpenses = calculateTotalMonthlyExpenses(expenses);
    const hasBudgetData = totalMonthlyIncome > 0 || totalMonthlyExpenses > 0;
    const savings = calculateSavingsRate({ monthlyIncome: totalMonthlyIncome, monthlyExpenses: totalMonthlyExpenses });

    return {
      totalMonthlyIncome,
      totalMonthlyExpenses,
      hasBudgetData,
      monthlyAvailable: savings.savedAmount,
      annualAvailable: savings.savedAmount * 12,
      savingsRatePct: savings.savingsRatePct,
    };
  }, [income, expenses]);

  const netWorthState = useMemo(() => {
    const result = calculateNetWorth({
      assets: (Object.keys(ASSET_LABELS) as (keyof typeof ASSET_LABELS)[]).map((k) => ({
        label: ASSET_LABELS[k],
        value: assets[k],
      })),
      liabilities: (Object.keys(LIABILITY_LABELS) as (keyof typeof LIABILITY_LABELS)[]).map((k) => ({
        label: LIABILITY_LABELS[k],
        value: liabilities[k],
      })),
    });
    const hasNetWorthData = result.totalAssets > 0 || result.totalLiabilities > 0;
    return { ...result, hasNetWorthData };
  }, [assets, liabilities]);

  const isExample = !budget.hasBudgetData || !netWorthState.hasNetWorthData;

  const snapshotMetrics = {
    netWorth: netWorthState.hasNetWorthData ? netWorthState.netWorth : MOCK_SNAPSHOT.netWorth,
    investments: netWorthState.hasNetWorthData
      ? assets.investments + assets.retirement
      : MOCK_SNAPSHOT.investments,
    savings: netWorthState.hasNetWorthData ? assets.cash : MOCK_SNAPSHOT.savings,
    debt: netWorthState.hasNetWorthData ? netWorthState.totalLiabilities : MOCK_SNAPSHOT.debt,
    monthlyIncome: budget.hasBudgetData ? budget.totalMonthlyIncome : MOCK_SNAPSHOT.monthlyIncome,
    monthlyExpenses: budget.hasBudgetData ? budget.totalMonthlyExpenses : MOCK_SNAPSHOT.monthlyExpenses,
    monthlyAvailable: budget.hasBudgetData ? budget.monthlyAvailable : MOCK_SNAPSHOT.monthlyAvailable,
  };

  return (
    <Container className="space-y-14 py-10 md:py-14">
      <PersonalizationBanner />

      <SnapshotSection metrics={snapshotMetrics} isExample={isExample} />

      <IncomeExpensesSection
        income={income}
        expenses={expenses}
        onIncomeFrequencyChange={setIncomeFrequency}
        onIncomeAmountChange={setIncomeAmount}
        onOtherIncomeChange={setOtherIncome}
        onExpenseChange={setExpense}
        hasBudgetData={budget.hasBudgetData}
        totalMonthlyIncome={budget.totalMonthlyIncome}
        totalMonthlyExpenses={budget.totalMonthlyExpenses}
        monthlyAvailable={budget.monthlyAvailable}
        annualAvailable={budget.annualAvailable}
        savingsRatePct={budget.savingsRatePct}
      />

      <MoneyAllocationSection hasBudgetData={budget.hasBudgetData} monthlyAvailable={budget.monthlyAvailable} />

      <NetWorthSection
        assets={assets}
        liabilities={liabilities}
        onAssetChange={setAsset}
        onLiabilityChange={setLiability}
        hasNetWorthData={netWorthState.hasNetWorthData}
        totalAssets={netWorthState.totalAssets}
        totalLiabilities={netWorthState.totalLiabilities}
        netWorth={netWorthState.netWorth}
      />

      <EmergencyFundSection emergencyFund={emergencyFund} onChange={setEmergencyFundField} />
    </Container>
  );
}
