import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, Pencil, RotateCcw, User } from 'lucide-react';
import { Modal } from '@/components/ui';
import { cn } from '@/lib/cn';
import { useUserStore } from '@/store/useUserStore';
import { useBudgetStore } from '@/store/useBudgetStore';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { useGoalsStore } from '@/store/useGoalsStore';
import { useLearningStore } from '@/store/useLearningStore';

/**
 * There's no real account system in this prototype — no server, no
 * login. This menu is deliberately honest about that: it offers what
 * actually exists (your answers and data, stored in this browser)
 * rather than pretending to be a sign-out flow for an account that
 * isn't real.
 */
export function AccountMenu() {
  const [open, setOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const resetOnboarding = useUserStore((s) => s.resetOnboarding);
  const resetBudget = useBudgetStore((s) => s.resetBudget);
  const resetPortfolio = usePortfolioStore((s) => s.resetPortfolio);
  const resetGoals = useGoalsStore((s) => s.resetGoals);
  const resetLearning = useLearningStore((s) => s.resetLearning);

  useEffect(() => {
    if (!open) return;
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [open]);

  function handleStartOver() {
    resetOnboarding();
    resetBudget();
    resetPortfolio();
    resetGoals();
    resetLearning();
    setConfirmOpen(false);
    setOpen(false);
    navigate('/');
  }

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Account menu"
        aria-expanded={open}
        className={cn(
          'flex h-9 w-9 items-center justify-center rounded-full border border-line bg-paper-100 text-slate transition-colors hover:border-sage hover:text-harbor',
          open && 'border-sage text-harbor',
        )}
      >
        <User className="h-4 w-4" aria-hidden="true" />
      </button>

      {open && (
        <div className="absolute right-0 z-40 mt-2 w-64 overflow-hidden rounded-[var(--radius-md)] border border-line bg-paper-100 shadow-[var(--shadow-lift)]">
          <div className="border-b border-line px-4 py-3">
            <p className="text-xs text-slate-300">
              Everything here is stored locally in this browser — there's no account or server
              behind it.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              navigate('/onboarding');
            }}
            className="flex w-full items-center gap-2.5 px-4 py-3 text-left text-sm text-harbor transition-colors hover:bg-sage-50"
          >
            <Pencil className="h-4 w-4 text-slate-300" aria-hidden="true" />
            Update your answers
          </button>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              setConfirmOpen(true);
            }}
            className="flex w-full items-center gap-2.5 px-4 py-3 text-left text-sm text-brick transition-colors hover:bg-brick-100"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Start over
          </button>
        </div>
      )}

      <Modal open={confirmOpen} onClose={() => setConfirmOpen(false)} title="Start over?">
        <div className="mb-4 flex items-start gap-2.5 rounded-[var(--radius-md)] bg-brick-100 px-4 py-3">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-brick" aria-hidden="true" />
          <p className="text-sm leading-relaxed text-harbor">
            This clears your onboarding answers, budget, portfolio, goals, and lesson progress —
            everything saved in this browser. This can't be undone.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setConfirmOpen(false)}
            className="flex-1 rounded-[var(--radius-sm)] border border-line px-4 py-2.5 text-sm font-medium text-harbor transition-colors hover:bg-paper-200"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleStartOver}
            className="flex-1 rounded-[var(--radius-sm)] bg-brick px-4 py-2.5 text-sm font-medium text-paper-100 transition-colors hover:bg-brick/90"
          >
            Yes, clear everything
          </button>
        </div>
      </Modal>
    </div>
  );
}
