import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AssetCategory, EmergencyFundInput, ExpenseCategory, IncomeInput, LiabilityCategory } from '@/types/domain';

interface BudgetState {
  income: IncomeInput;
  expenses: Record<ExpenseCategory, number>;
  assets: Record<AssetCategory, number>;
  liabilities: Record<LiabilityCategory, number>;
  emergencyFund: EmergencyFundInput;
  setIncomeFrequency: (frequency: IncomeInput['incomeFrequency']) => void;
  setIncomeAmount: (value: number) => void;
  setOtherIncome: (value: number) => void;
  setExpense: (category: ExpenseCategory, value: number) => void;
  setAsset: (category: AssetCategory, value: number) => void;
  setLiability: (category: LiabilityCategory, value: number) => void;
  setEmergencyFundField: (field: keyof EmergencyFundInput, value: number) => void;
  resetBudget: () => void;
}

const DEFAULT_INCOME: IncomeInput = { incomeFrequency: 'monthly', incomeAmount: 0, otherIncome: 0 };

const DEFAULT_EXPENSES: Record<ExpenseCategory, number> = {
  housing: 0,
  transportation: 0,
  food: 0,
  utilities: 0,
  insurance: 0,
  subscriptions: 0,
  entertainment: 0,
  debtPayments: 0,
  other: 0,
};

const DEFAULT_ASSETS: Record<AssetCategory, number> = {
  cash: 0,
  investments: 0,
  retirement: 0,
  realEstate: 0,
  vehicles: 0,
  other: 0,
};

const DEFAULT_LIABILITIES: Record<LiabilityCategory, number> = {
  creditCards: 0,
  studentLoans: 0,
  autoLoans: 0,
  mortgage: 0,
  otherDebt: 0,
};

const DEFAULT_EMERGENCY_FUND: EmergencyFundInput = { monthlyEssentialExpenses: 0, currentSavings: 0 };

/**
 * Holds everything the user types into the dashboard's budget and
 * net-worth forms. Every number starts at 0 — the dashboard decides
 * whether to treat "all zeros" as "no data yet" (and show an empty
 * state / example figures) vs. real entered data. This store doesn't
 * make that call itself so the UI stays the single source of truth
 * for what counts as "has data."
 */
export const useBudgetStore = create<BudgetState>()(
  persist(
    (set) => ({
      income: DEFAULT_INCOME,
      expenses: DEFAULT_EXPENSES,
      assets: DEFAULT_ASSETS,
      liabilities: DEFAULT_LIABILITIES,
      emergencyFund: DEFAULT_EMERGENCY_FUND,
      setIncomeFrequency: (incomeFrequency) => set((s) => ({ income: { ...s.income, incomeFrequency } })),
      setIncomeAmount: (incomeAmount) => set((s) => ({ income: { ...s.income, incomeAmount } })),
      setOtherIncome: (otherIncome) => set((s) => ({ income: { ...s.income, otherIncome } })),
      setExpense: (category, value) => set((s) => ({ expenses: { ...s.expenses, [category]: value } })),
      setAsset: (category, value) => set((s) => ({ assets: { ...s.assets, [category]: value } })),
      setLiability: (category, value) =>
        set((s) => ({ liabilities: { ...s.liabilities, [category]: value } })),
      setEmergencyFundField: (field, value) =>
        set((s) => ({ emergencyFund: { ...s.emergencyFund, [field]: value } })),
      resetBudget: () =>
        set({
          income: DEFAULT_INCOME,
          expenses: DEFAULT_EXPENSES,
          assets: DEFAULT_ASSETS,
          liabilities: DEFAULT_LIABILITIES,
          emergencyFund: DEFAULT_EMERGENCY_FUND,
        }),
    }),
    {
      name: 'finlit-budget-v1',
      merge: (persisted, current) => {
        const p = (persisted as Partial<BudgetState>) ?? {};
        return {
          ...current,
          income: { ...current.income, ...p.income },
          expenses: { ...current.expenses, ...p.expenses },
          assets: { ...current.assets, ...p.assets },
          liabilities: { ...current.liabilities, ...p.liabilities },
          emergencyFund: { ...current.emergencyFund, ...p.emergencyFund },
        };
      },
    },
  ),
);
