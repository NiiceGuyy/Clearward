import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  ConfidenceLevel,
  ExperienceLevel,
  RiskComfort,
  TimeHorizon,
  UserProfile,
} from '@/types/domain';

interface UserStore {
  profile: UserProfile;
  setName: (name: string) => void;
  setExperience: (experience: ExperienceLevel) => void;
  setConfidence: (confidence: ConfidenceLevel) => void;
  setGoals: (goals: string[]) => void;
  setCurrentInvestments: (currentInvestments: string[]) => void;
  setRiskComfort: (riskComfort: RiskComfort) => void;
  setTimeHorizon: (timeHorizon: TimeHorizon) => void;
  setAge: (age: number | null) => void;
  completeOnboarding: () => void;
  resetOnboarding: () => void;
}

const DEFAULT_PROFILE: UserProfile = {
  name: '',
  onboardingComplete: false,
  experience: null,
  confidence: null,
  goals: [],
  currentInvestments: [],
  riskComfort: null,
  timeHorizon: null,
  age: null,
};

/**
 * Holds the user's profile + onboarding answers. Persisted to
 * localStorage so a beginner's progress survives a refresh — this is
 * placeholder persistence for the prototype; a real backend/auth layer
 * can replace the storage strategy without touching consumers of this
 * hook.
 *
 * Every field here is optional/skippable at the store level — the
 * onboarding wizard is what decides which questions are required
 * before "Continue" is enabled, not this store.
 */
export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      profile: DEFAULT_PROFILE,
      setName: (name) => set((s) => ({ profile: { ...s.profile, name } })),
      setExperience: (experience) => set((s) => ({ profile: { ...s.profile, experience } })),
      setConfidence: (confidence) => set((s) => ({ profile: { ...s.profile, confidence } })),
      setGoals: (goals) => set((s) => ({ profile: { ...s.profile, goals } })),
      setCurrentInvestments: (currentInvestments) =>
        set((s) => ({ profile: { ...s.profile, currentInvestments } })),
      setRiskComfort: (riskComfort) => set((s) => ({ profile: { ...s.profile, riskComfort } })),
      setTimeHorizon: (timeHorizon) => set((s) => ({ profile: { ...s.profile, timeHorizon } })),
      setAge: (age) => set((s) => ({ profile: { ...s.profile, age } })),
      completeOnboarding: () =>
        set((s) => ({ profile: { ...s.profile, onboardingComplete: true } })),
      resetOnboarding: () => set({ profile: DEFAULT_PROFILE }),
    }),
    {
      // Bumped from 'finlit-user-profile': the profile shape changed
      // in Phase 2 (added experience/confidence/goals/etc, dropped the
      // old riskTolerance/income fields). A new key avoids a stale,
      // differently-shaped object from an earlier phase getting merged
      // in and crashing anything that assumes the new array fields exist.
      name: 'finlit-user-profile-v2',
      merge: (persisted, current) => ({
        ...current,
        profile: { ...current.profile, ...(persisted as { profile?: Partial<UserProfile> })?.profile },
      }),
    },
  ),
);
