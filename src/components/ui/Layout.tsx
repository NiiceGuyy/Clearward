import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('mx-auto w-full max-w-6xl px-6', className)} {...props} />;
}

export function Section({
  className,
  eyebrow,
  title,
  description,
  children,
  ...props
}: HTMLAttributes<HTMLElement> & {
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  return (
    <section className={cn('py-16 md:py-24', className)} {...props}>
      <Container>
        {(eyebrow || title || description) && (
          <div className="mb-12 max-w-2xl">
            {eyebrow && (
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.14em] text-sage-600">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="font-display text-3xl font-medium text-harbor md:text-4xl">
                {title}
              </h2>
            )}
            {description && <p className="mt-4 text-lg text-slate">{description}</p>}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
