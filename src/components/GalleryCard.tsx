import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import type { GalleryItem } from '../types';
import { MediaFrame } from './BrandMark';
import { EASE_LUXURY } from './Reveal';

interface GalleryCardProps {
  item: GalleryItem;
  onSelect: (item: GalleryItem) => void;
}

export function GalleryCard({ item, onSelect }: GalleryCardProps) {
  return (
    <article className="group flex h-full flex-col">
      <button
        type="button"
        onClick={() => onSelect(item)}
        className="flex h-full w-full flex-col rounded-3xl border border-divider bg-cream-soft p-4 text-left transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-espresso/25 hover:shadow-[0_18px_36px_-18px_rgba(30,25,22,0.16)] cursor-pointer"
        aria-label={`Preview ${item.title}`}
      >
        <MediaFrame
          imageUrl={item.imageUrl}
          alt={item.title}
          placeholderLabel={item.title}
          aspectClass="aspect-[4/3]"
          fit="cover"
        />

        <div className="mt-4 flex flex-1 flex-col px-1 pb-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-taupe">
              {item.category}
            </span>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 text-taupe transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-espresso"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </div>
          <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-espresso">
            {item.title}
          </h3>
          {item.details && (
            <p className="mt-1.5 text-sm leading-relaxed text-taupe line-clamp-2">
              {item.details}
            </p>
          )}
        </div>
      </button>
    </article>
  );
}

interface GalleryLightboxProps {
  item: GalleryItem | null;
  onClose: () => void;
}

export function GalleryLightbox({ item, onClose }: GalleryLightboxProps) {
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/65 p-3 sm:p-6 md:bg-espresso/60 md:backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.3, ease: EASE_LUXURY }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[85vh] w-[92vw] max-w-3xl overflow-y-auto rounded-3xl border border-divider bg-cream p-5 shadow-2xl sm:p-7"
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-taupe">{item.category}</p>
                <h2
                  id="lightbox-title"
                  className="mt-1 font-display text-2xl font-bold leading-tight text-espresso"
                >
                  {item.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close preview modal"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-divider bg-cream-soft text-espresso transition-all active:scale-95 hover:bg-peach cursor-pointer"
              >
                <X className="h-5 w-5" strokeWidth={1.8} />
              </button>
            </div>

            <MediaFrame
              imageUrl={item.imageUrl}
              alt={item.title}
              placeholderLabel={item.title}
              aspectClass="aspect-[16/10]"
              fit="contain"
              zoomOnHover={false}
              eager
            />

            {item.details && (
              <div className="mt-5 border-t border-divider pt-4">
                <h3 className="font-display text-sm font-semibold text-espresso">
                  Project Details
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-taupe sm:text-[15px]">
                  {item.details}
                </p>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
