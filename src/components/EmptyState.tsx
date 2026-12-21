import { Inbox } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-taupe/40 bg-cream-soft px-6 py-16 text-center">
      <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-peach text-espresso border border-espresso/10">
        <Inbox className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
      </span>
      <h3 className="font-display text-xl font-semibold text-espresso">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-taupe">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-peach px-6 py-2.5 text-sm font-semibold text-espresso border border-espresso/15 transition-colors hover:bg-peach-hover cursor-pointer whitespace-nowrap"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
