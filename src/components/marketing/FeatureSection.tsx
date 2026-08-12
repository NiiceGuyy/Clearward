import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Container } from '@/components/ui';

interface FeatureSectionProps {
  eyebrow: string;
  title: string;
  description: string;
  bullets?: string[];
  linkTo: string;
  linkLabel: string;
  visual: ReactNode;
  reverse?: boolean;
  className?: string;
}

export function FeatureSection({
  eyebrow,
  title,
  description,
  bullets,
  linkTo,
  linkLabel,
  visual,
  reverse,
  className,
}: FeatureSectionProps) {
  return (
    <section className={cn('border-t border-line py-16 md:py-20', className)}>
      <Container>
        <div
          className={cn(
            'grid items-center gap-10 md:grid-cols-2 md:gap-16',
            reverse && 'md:[&>*:first-child]:order-2',
          )}
        >
          <div>
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.14em] text-teal-600">
              {eyebrow}
            </p>
            <h2 className="font-display text-2xl font-medium text-harbor sm:text-3xl">{title}</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate">{description}</p>

            {bullets && (
              <ul className="mt-5 space-y-2.5">
                {bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-harbor">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" aria-hidden="true" />
                    {b}
                  </li>
                ))}
              </ul>
            )}

            <Link
              to={linkTo}
              className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-sage-600 hover:text-sage-600/80"
            >
              {linkLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div>{visual}</div>
        </div>
      </Container>
    </section>
  );
}
