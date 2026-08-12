import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Compass, Menu, X } from 'lucide-react';
import { cn } from '@/lib/cn';
import { buttonVariants } from '@/components/ui';
import { useUserStore } from '@/store/useUserStore';
import { AccountMenu } from './AccountMenu';

const NAV_LINKS = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/explorer', label: 'Explore' },
  { to: '/learn', label: 'Learn' },
  { to: '/simulator', label: 'Simulator' },
  { to: '/goals', label: 'Goals' },
];

export function NavBar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const onboardingComplete = useUserStore((s) => s.profile.onboardingComplete);
  // No real account system exists in this prototype — "signed in"
  // really just means "has completed onboarding," tracked locally.
  // AccountMenu (shown once that's true) is honest about that and
  // offers what actually exists: editing answers or clearing data.
  const ctaTo = onboardingComplete ? '/dashboard' : '/onboarding';
  const ctaLabel = onboardingComplete ? 'Go to dashboard' : 'Get started';

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
        <NavLink
          to="/"
          className="flex items-center gap-2 font-display text-lg font-semibold text-harbor"
          onClick={() => setMobileOpen(false)}
        >
          <Compass className="h-5 w-5 text-sage" aria-hidden="true" />
          Clearward
        </NavLink>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  'rounded-[var(--radius-xs)] px-3 py-2 text-sm font-medium text-slate transition-colors hover:text-harbor',
                  isActive && 'bg-sage-50 text-sage-600',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 sm:flex">
          {onboardingComplete && <AccountMenu />}
          <NavLink to={ctaTo} className={buttonVariants('primary', 'sm')}>
            {ctaLabel}
          </NavLink>
        </div>

        <button
          type="button"
          className="rounded-[var(--radius-xs)] p-2 text-harbor md:hidden"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav className="flex flex-col gap-1 border-t border-line bg-paper px-6 py-4 md:hidden">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                cn(
                  'rounded-[var(--radius-xs)] px-3 py-2.5 text-sm font-medium text-slate transition-colors hover:text-harbor',
                  isActive && 'bg-sage-50 text-sage-600',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
          <div className="mt-3 flex items-center gap-3 border-t border-line pt-4">
            {onboardingComplete && <AccountMenu />}
            <NavLink
              to={ctaTo}
              onClick={() => setMobileOpen(false)}
              className={cn(buttonVariants('primary', 'sm'), 'flex-1')}
            >
              {ctaLabel}
            </NavLink>
          </div>
        </nav>
      )}
    </header>
  );
}
