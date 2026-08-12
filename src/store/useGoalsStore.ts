import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { FinancialGoal } from '@/types/domain';

interface GoalsState {
  goals: FinancialGoal[];
  addGoal: (goal: Omit<FinancialGoal, 'id'>) => void;
  updateGoal: (id: string, updates: Partial<Omit<FinancialGoal, 'id'>>) => void;
  removeGoal: (id: string) => void;
  resetGoals: () => void;
}

/**
 * The user's actual goals — starts empty so the real "create a goal"
 * flow and empty state are what a new user sees.
 */
export const useGoalsStore = create<GoalsState>()(
  persist(
    (set) => ({
      goals: [],
      addGoal: (goal) => set((s) => ({ goals: [...s.goals, { ...goal, id: crypto.randomUUID() }] })),
      updateGoal: (id, updates) =>
        set((s) => ({ goals: s.goals.map((g) => (g.id === id ? { ...g, ...updates } : g)) })),
      removeGoal: (id) => set((s) => ({ goals: s.goals.filter((g) => g.id !== id) })),
      resetGoals: () => set({ goals: [] }),
    }),
    { name: 'finlit-goals-v1' },
  ),
);
