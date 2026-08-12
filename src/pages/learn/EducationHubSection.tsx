import { useState } from 'react';
import { Check, Clock, Lightbulb } from 'lucide-react';
import { Card, Modal } from '@/components/ui';
import { LESSONS } from '@/lib/education/lessons';
import type { Lesson } from '@/lib/education/lessons';
import { useLearningStore } from '@/store/useLearningStore';
import { cn } from '@/lib/cn';

export function EducationHubSection() {
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const { completedLessonIds, toggleLessonComplete } = useLearningStore();

  return (
    <div id="education-hub">
      <div className="mb-5">
        <h2 className="font-display text-2xl font-medium text-harbor">Education Hub</h2>
        <p className="mt-1.5 text-sm text-slate">
          Short, plain-language lessons — most take 3–4 minutes. Read them in any order.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {LESSONS.map((lesson) => {
          const Icon = lesson.icon;
          const done = completedLessonIds.includes(lesson.id);
          return (
            <button
              key={lesson.id}
              type="button"
              onClick={() => setActiveLesson(lesson)}
              className="text-left"
            >
              <Card
                interactive
                className={cn('flex h-full flex-col p-5', done && 'border-sage/40 bg-sage-50')}
              >
                <div className="mb-3 flex items-center justify-between">
                  <div
                    className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)]',
                      done ? 'bg-sage text-paper-100' : 'bg-teal-100 text-teal-600',
                    )}
                  >
                    {done ? <Check className="h-5 w-5" aria-hidden="true" /> : <Icon className="h-5 w-5" aria-hidden="true" />}
                  </div>
                  <span className="flex items-center gap-1 text-xs text-slate-300">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {lesson.minutes} min
                  </span>
                </div>
                <p className="font-display text-base font-medium text-harbor">{lesson.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate">{lesson.hook}</p>
              </Card>
            </button>
          );
        })}
      </div>

      <LessonModal
        lesson={activeLesson}
        isComplete={activeLesson ? completedLessonIds.includes(activeLesson.id) : false}
        onClose={() => setActiveLesson(null)}
        onToggleComplete={() => activeLesson && toggleLessonComplete(activeLesson.id)}
      />
    </div>
  );
}

function LessonModal({
  lesson,
  isComplete,
  onClose,
  onToggleComplete,
}: {
  lesson: Lesson | null;
  isComplete: boolean;
  onClose: () => void;
  onToggleComplete: () => void;
}) {
  if (!lesson) return null;
  const Icon = lesson.icon;

  return (
    <Modal open={Boolean(lesson)} onClose={onClose} title={lesson.title}>
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] bg-teal-100 text-teal-600">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>

      <p className="text-[15px] font-medium leading-relaxed text-harbor">{lesson.hook}</p>

      <div className="mt-4 flex items-start gap-2.5 rounded-[var(--radius-md)] bg-paper-200 px-4 py-3">
        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
        <p className="text-sm leading-relaxed text-harbor">{lesson.analogy}</p>
      </div>

      <ul className="mt-4 space-y-2.5">
        {lesson.keyPoints.map((point) => (
          <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-harbor">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" aria-hidden="true" />
            {point}
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={onToggleComplete}
        className={cn(
          'mt-6 inline-flex w-full items-center justify-center gap-2 rounded-[var(--radius-sm)] px-5 py-2.5 text-[15px] font-medium transition-colors',
          isComplete ? 'bg-sage-100 text-sage-600' : 'bg-sage text-paper-100 hover:bg-sage-600',
        )}
      >
        <Check className="h-4 w-4" aria-hidden="true" />
        {isComplete ? "You've learned this" : 'Mark as learned'}
      </button>
    </Modal>
  );
}
