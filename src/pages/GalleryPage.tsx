import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import type { GalleryItem } from '../types';
import { GalleryCard } from '../components/GalleryCard';
import { EmptyState } from '../components/EmptyState';
import { LoadingState } from '../components/LoadingState';
import { SplitHeading } from '../components/SplitHeading';
import { EASE_LUXURY, Reveal } from '../components/Reveal';

interface GalleryPageProps {
  items: GalleryItem[];
  isLoading?: boolean;
  onSelectItem: (item: GalleryItem) => void;
}

export function GalleryPage({ items, isLoading = false, onSelectItem }: GalleryPageProps) {
  const [activeTab, setActiveTab] = useState<string>('All');

  const tabs = useMemo(() => {
    const unique = Array.from(
      new Set(items.map((item) => item.category.trim()).filter(Boolean))
    );
    return ['All', ...unique];
  }, [items]);

  useEffect(() => {
    if (!tabs.includes(activeTab)) {
      setActiveTab('All');
    }
  }, [tabs, activeTab]);

  const filteredItems = useMemo(() => {
    if (activeTab === 'All') return items;
    return items.filter((item) => item.category === activeTab);
  }, [items, activeTab]);

  return (
    <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
      <Reveal>
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-taupe">Visual Showcase</p>
          <SplitHeading
            as="h1"
            immediate
            text="Gallery"
            className="mt-2 text-4xl font-bold tracking-tight text-espresso sm:text-5xl"
          />
          <p className="mt-4 text-base leading-relaxed text-taupe sm:text-lg">
            Product previews and creative portfolio highlights crafted with clarity and purpose.
          </p>
        </div>
      </Reveal>

      {/* Filter Tabs (shown only when items exist) */}
      {!isLoading && items.length > 0 && tabs.length > 1 && (
        <Reveal delay={0.08}>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-divider pb-5">
            <div
              role="tablist"
              aria-label="Gallery categories"
              className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-divider bg-cream-soft p-1.5"
            >
              {tabs.map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab)}
                    className={`relative min-h-[44px] rounded-xl px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      isActive ? 'text-espresso' : 'text-taupe hover:text-espresso'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="galleryTabBg"
                        transition={{ duration: 0.28, ease: EASE_LUXURY }}
                        className="absolute inset-0 rounded-xl border border-espresso/15 bg-peach"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                );
              })}
            </div>

            <p className="text-sm font-medium text-taupe tabular-nums">
              {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'}
            </p>
          </div>
        </Reveal>
      )}

      {/* Gallery Grid or Minimal Empty Message */}
      <div className="mt-10">
        {isLoading ? (
          <LoadingState label="Loading gallery..." cardCount={3} />
        ) : items.length === 0 ? (
          <p className="py-16 text-center font-display text-lg font-medium text-taupe">
            Creative work previews coming soon.
          </p>
        ) : filteredItems.length === 0 ? (
          <EmptyState
            title={`No items in ${activeTab}`}
            description="Switch to another tab to view available previews."
            actionLabel="Show All Items"
            onAction={() => setActiveTab('All')}
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05} className="h-full">
                <GalleryCard item={item} onSelect={onSelectItem} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
