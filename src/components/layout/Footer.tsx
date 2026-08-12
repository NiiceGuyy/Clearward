import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { Container } from '@/components/ui';

const EXPLORE_LINKS = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/learn', label: 'Investment education' },
  { to: '/portfolio', label: 'Portfolio tracker' },
];

const TOOLS_LINKS = [
  { to: '/simulator', label: 'Compound growth simulator' },
  { to: '/explorer', label: 'Stock & ETF explorer' },
  { to: '/goals', label: 'Goals & calculators' },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper-100">
      <Container className="flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <div className="flex items-center gap-2 font-display text-lg font-semibold text-harbor">
            <Compass className="h-5 w-5 text-sage" aria-hidden="true" />
            Clearward
          </div>
          <p className="mt-3 text-sm text-slate">
            You don't need to be a financial expert to understand your money. Clearward is a
            learning space, built to explain, not to instruct.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-3">
          <div>
            <p className="mb-3 font-medium text-harbor">Explore</p>
            <ul className="space-y-2 text-slate">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="transition-colors hover:text-harbor">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 font-medium text-harbor">Tools</p>
            <ul className="space-y-2 text-slate">
              {TOOLS_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="transition-colors hover:text-harbor">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>

      <div className="border-t border-line py-6">
        <Container>
          <p className="text-xs leading-relaxed text-slate-300">
            Clearward is an educational product. Nothing here is personalized financial, tax, or
            legal advice, and nothing here is a recommendation to buy, sell, or hold any
            investment. Hypothetical and historical figures shown are for illustration only and
            do not guarantee future results. © {new Date().getFullYear()} Clearward.
          </p>
        </Container>
      </div>
    </footer>
  );
}
