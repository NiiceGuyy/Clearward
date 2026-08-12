import type { LucideIcon } from 'lucide-react';
import { Car, GraduationCap, Home, Palmtree, PiggyBank, Plane, Sparkles, Target } from 'lucide-react';
import type { GoalCategory } from '@/types/domain';

export interface GoalCategoryDef {
  value: GoalCategory;
  label: string;
  icon: LucideIcon;
  defaultName: string;
}

export const GOAL_CATEGORIES: GoalCategoryDef[] = [
  { value: 'emergency-fund', label: 'Emergency fund', icon: PiggyBank, defaultName: 'Emergency fund' },
  { value: 'first-home', label: 'First home', icon: Home, defaultName: 'House down payment' },
  { value: 'car', label: 'Car', icon: Car, defaultName: 'New car' },
  { value: 'vacation', label: 'Vacation', icon: Plane, defaultName: 'Vacation' },
  { value: 'retirement', label: 'Retirement', icon: Palmtree, defaultName: 'Retirement' },
  { value: 'college', label: 'College', icon: GraduationCap, defaultName: 'College savings' },
  { value: 'financial-independence', label: 'Financial independence', icon: Sparkles, defaultName: 'Financial independence' },
  { value: 'custom', label: 'Custom goal', icon: Target, defaultName: 'My goal' },
];

export function getGoalCategoryDef(category: GoalCategory): GoalCategoryDef {
  return GOAL_CATEGORIES.find((c) => c.value === category) ?? GOAL_CATEGORIES[GOAL_CATEGORIES.length - 1];
}
