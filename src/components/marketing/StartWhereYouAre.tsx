import { Link } from 'react-router-dom';
import { ArrowRight, Compass, LineChart, PiggyBank, Scale, Sparkles } from 'lucide-react';
import { cn } from '@/lib/cn';

const ENTRY_POINTS = [
  {
    icon: Sparkles,
    tag: 'Learn',
    quote: "I don't know much about investing.",
    to: '/learn',
    tone: 'sage',
  },
  {
    icon: PiggyBank,
    tag: 'Plan',
    quote: 'I want to figure out how much I should invest.',
    to: '/simulator',
    tone: 'teal',
  },
  {
    icon: LineChart,
    tag: 'Grow',
    quote: 'I already invest and want to understand my portfolio.',
    to: '/portfolio',
    tone: 'sage',
  },
  {
    icon: Scale,
    tag: 'Explore',
    quote: 'I want to compare different investment strategies.',
    to: '/learn',
    tone: 'teal',
  },
  {
    icon: Compass,
    tag: 'Understand',
    quote: 'I want to better understand my finances.',
    to: '/dashboard',
    tone: 'sage',
  },
] as const;

const TONE_CLASSES: Record<'sage' | 'teal', string> = {
  sage: 'bg-sage-50 text-sage-600',
  teal: 'bg-teal-100 text-teal-600',
};

export function StartWhereYouAre() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {ENTRY_POINTS.map(({ icon: Icon, tag, quote, to, tone }) => (
        <Link
          key={tag}
          to={to}
          className="group flex flex-col rounded-[var(--radius-lg)] border border-line bg-paper-100 p-5 shadow-[var(--shadow-soft)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] lg:first:col-span-2 lg:last:col-span-2"
        >
          <div
            className={cn(
              'mb-4 flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)]',
              TONE_CLASSES[tone],
            )}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="font-display text-lg font-medium text-harbor">{tag}</p>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-slate">"{quote}"</p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-sage-600 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            Start here
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </Link>
      ))}
    </div>
  );
}
