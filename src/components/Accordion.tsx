import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import type { FaqItem } from '../types';
import { EASE_LUXURY } from './Reveal';

interface AccordionProps {
  items: FaqItem[];
  defaultOpenId?: string | null;
}

export function Accordion({ items, defaultOpenId = null }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="divide-y divide-divider border-y border-divider">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="py-1">
            <button
              type="button"
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${item.id}`}
              id={`faq-trigger-${item.id}`}
              className="group flex w-full min-h-[56px] items-center justify-between gap-4 py-4 text-left transition-colors cursor-pointer"
            >
              <span className="font-display text-base sm:text-lg font-semibold leading-snug text-espresso group-hover:text-espresso-soft">
                {item.question}
              </span>
              <span
                aria-hidden="true"
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors duration-200 ${
                  isOpen
                    ? 'border-espresso/20 bg-peach text-espresso'
                    : 'border-divider bg-cream-soft text-espresso group-hover:bg-peach/60'
                }`}
              >
                {isOpen ? (
                  <Minus className="h-4 w-4" strokeWidth={2} />
                ) : (
                  <Plus className="h-4 w-4" strokeWidth={2} />
                )}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-panel-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${item.id}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: EASE_LUXURY }}
                  className="overflow-hidden"
                >
                  <p className="pb-5 pr-12 text-sm sm:text-[15px] leading-relaxed text-taupe max-w-[70ch]">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
