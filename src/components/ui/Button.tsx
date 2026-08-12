import { forwardRef } from 'react';
import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'dark' | 'ghost' | 'outline';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-sage text-paper-100 hover:bg-sage-600 shadow-[var(--shadow-soft)]',
  secondary: 'bg-teal-100 text-teal-600 hover:bg-teal-100/70',
  dark: 'bg-harbor text-paper-100 hover:bg-harbor-700 shadow-[var(--shadow-soft)]',
  outline: 'bg-transparent text-harbor border border-line hover:border-harbor',
  ghost: 'bg-transparent text-harbor hover:bg-sage-50',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'text-sm px-4 py-2',
  md: 'text-[15px] px-5 py-2.5',
  lg: 'text-base px-7 py-3.5',
};

/**
 * Shared class generator so non-<button> elements (e.g. a router
 * `<Link>` that needs to look like a button) can reuse the exact same
 * visual variants without nesting an actual <button>.
 */
export function buttonVariants(variant: ButtonVariant = 'primary', size: ButtonSize = 'md') {
  return cn(
    'inline-flex items-center justify-center gap-2 rounded-[var(--radius-sm)] font-medium transition-all duration-150 ease-out disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]',
    variantClasses[variant],
    sizeClasses[size],
  );
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    return (
      <button ref={ref} className={cn(buttonVariants(variant, size), className)} {...props} />
    );
  },
);
Button.displayName = 'Button';
