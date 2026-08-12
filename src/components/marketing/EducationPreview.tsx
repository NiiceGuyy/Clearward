import { CheckCircle2, Circle } from 'lucide-react';
import { Badge, Card } from '@/components/ui';

const LESSONS = [
  { title: 'What is a stock, really?', minutes: 4, level: 'Beginner', done: true },
  { title: 'Index funds vs. individual stocks', minutes: 6, level: 'Beginner', done: true },
  { title: 'Understanding risk and volatility', minutes: 5, level: 'Intermediate', done: false },
  { title: 'How compound growth works', minutes: 5, level: 'Beginner', done: false },
];

export function EducationPreview() {
  return (
    <Card className="p-6">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-xs font-medium uppercase tracking-[0.1em] text-slate">Your learning path</p>
        <Badge tone="teal">2 of 4 done</Badge>
      </div>
      <ul className="space-y-3">
        {LESSONS.map((l) => (
          <li
            key={l.title}
            className="flex items-center gap-3 rounded-[var(--radius-sm)] border border-line px-3.5 py-3"
          >
            {l.done ? (
              <CheckCircle2 className="h-[18px] w-[18px] shrink-0 text-sage-600" aria-hidden="true" />
            ) : (
              <Circle className="h-[18px] w-[18px] shrink-0 text-slate-300" aria-hidden="true" />
            )}
            <div className="min-w-0 flex-1">
              <p className={l.done ? 'truncate text-sm text-slate line-through' : 'truncate text-sm font-medium text-harbor'}>
                {l.title}
              </p>
              <p className="text-xs text-slate-300">
                {l.minutes} min read · {l.level}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
