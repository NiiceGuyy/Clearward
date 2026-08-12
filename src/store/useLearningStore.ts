import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface LearningState {
  completedLessonIds: string[];
  riskExplorerCompleted: boolean;
  toggleLessonComplete: (id: string) => void;
  markRiskExplorerCompleted: () => void;
  resetLearning: () => void;
}

export const useLearningStore = create<LearningState>()(
  persist(
    (set) => ({
      completedLessonIds: [],
      riskExplorerCompleted: false,
      toggleLessonComplete: (id) =>
        set((s) => ({
          completedLessonIds: s.completedLessonIds.includes(id)
            ? s.completedLessonIds.filter((x) => x !== id)
            : [...s.completedLessonIds, id],
        })),
      markRiskExplorerCompleted: () => set({ riskExplorerCompleted: true }),
      resetLearning: () => set({ completedLessonIds: [], riskExplorerCompleted: false }),
    }),
    {
      name: 'finlit-learning-v1',
      merge: (persisted, current) => ({
        ...current,
        ...(persisted as Partial<LearningState>),
        completedLessonIds: (persisted as Partial<LearningState>)?.completedLessonIds ?? current.completedLessonIds,
      }),
    },
  ),
);
