import { motion } from 'framer-motion';

interface LoadingStateProps {
  label?: string;
  cardCount?: number;
}

export function LoadingState({
  label = 'Loading live items...',
  cardCount = 3,
}: LoadingStateProps) {
  return (
    <div role="status" aria-live="polite" className="w-full">
      <div className="mb-6 flex items-center gap-3 text-sm font-medium text-taupe">
        <motion.span
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.05, repeat: Infinity, ease: 'linear' }}
          className="h-4 w-4 rounded-full border-2 border-peach border-t-espresso"
        />
        <span>{label}</span>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: cardCount }).map((_, idx) => (
          <div
            key={idx}
            className="rounded-3xl border border-divider bg-cream-soft p-4"
          >
            <div className="skeleton-shimmer aspect-[16/10] w-full rounded-2xl" />
            <div className="mt-5 flex items-center justify-between gap-4 px-1">
              <div className="skeleton-shimmer h-3 w-24 rounded-md" />
              <div className="skeleton-shimmer h-4 w-14 rounded-md" />
            </div>
            <div className="skeleton-shimmer mt-3 h-5 w-3/4 rounded-md mx-1" />
            <div className="skeleton-shimmer mt-2.5 h-3.5 w-full rounded-md mx-1" />
            <div className="skeleton-shimmer mt-1.5 h-3.5 w-2/3 rounded-md mx-1" />
            <div className="mt-5 flex gap-2.5 px-1 pb-1">
              <div className="skeleton-shimmer h-11 flex-1 rounded-xl border border-divider" />
              <div className="skeleton-shimmer h-11 flex-1 rounded-xl" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
