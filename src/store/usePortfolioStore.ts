import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { PortfolioHolding } from '@/types/domain';

interface PortfolioState {
  holdings: PortfolioHolding[];
  addHolding: (holding: Omit<PortfolioHolding, 'id'>) => void;
  removeHolding: (id: string) => void;
  updateHoldingShares: (id: string, shares: number) => void;
  updateHoldingDollarValue: (id: string, dollarValue: number) => void;
  resetPortfolio: () => void;
}

/**
 * The user's actual entered portfolio — deliberately starts empty so
 * the real "Add Investments" flow and empty state are what a new user
 * sees, rather than mock data standing in for their own holdings.
 */
export const usePortfolioStore = create<PortfolioState>()(
  persist(
    (set) => ({
      holdings: [],
      addHolding: (holding) =>
        set((s) => {
          // If the same symbol is added again, combine into the existing
          // holding rather than creating a confusing duplicate row.
          const existing = s.holdings.find((h) => h.symbol === holding.symbol);
          if (existing) {
            return {
              holdings: s.holdings.map((h) => {
                if (h.id !== existing.id) return h;
                if (typeof holding.shares === 'number') {
                  return { ...h, shares: (h.shares ?? 0) + holding.shares };
                }
                return { ...h, dollarValue: (h.dollarValue ?? 0) + (holding.dollarValue ?? 0) };
              }),
            };
          }
          return {
            holdings: [...s.holdings, { ...holding, id: crypto.randomUUID() }],
          };
        }),
      removeHolding: (id) => set((s) => ({ holdings: s.holdings.filter((h) => h.id !== id) })),
      updateHoldingShares: (id, shares) =>
        set((s) => ({ holdings: s.holdings.map((h) => (h.id === id ? { ...h, shares, dollarValue: undefined } : h)) })),
      updateHoldingDollarValue: (id, dollarValue) =>
        set((s) => ({ holdings: s.holdings.map((h) => (h.id === id ? { ...h, dollarValue, shares: undefined } : h)) })),
      resetPortfolio: () => set({ holdings: [] }),
    }),
    { name: 'finlit-portfolio-v3' },
  ),
);
