import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { FaqItem, PageId } from '../types';
import { Accordion } from '../components/Accordion';
import { SplitHeading } from '../components/SplitHeading';
import { Reveal } from '../components/Reveal';

interface FaqPageProps {
  items: FaqItem[];
  onNavigate: (page: PageId) => void;
}

const CATEGORIES: Array<'All' | FaqItem['category']> = [
  'All',
  'Downloads & Access',
  'Gumroad & Checkout',
  'Usage & Support',
];

export function FaqPage({ items, onNavigate }: FaqPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | FaqItem['category']>('All');

  const visibleGroups = useMemo(() => {
    const categoriesToShow: FaqItem['category'][] =
      selectedCategory === 'All'
        ? ['Downloads & Access', 'Gumroad & Checkout', 'Usage & Support']
        : [selectedCategory];

    return categoriesToShow
      .map((category) => ({
        category,
        items: items.filter((item) => item.category === category),
      }))
      .filter((group) => group.items.length > 0);
  }, [items, selectedCategory]);

  return (
    <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
      <Reveal>
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-taupe">Help &amp; Details</p>
          <SplitHeading
            as="h1"
            immediate
            text="Frequently Asked Questions"
            className="mt-2 text-4xl font-bold tracking-tight text-espresso sm:text-5xl"
          />
          <p className="mt-4 text-base leading-relaxed text-taupe sm:text-lg">
            Direct answers about instant digital downloads, Gumroad checkout, file formats, and support.
          </p>
        </div>
      </Reveal>

      {/* Category Filter Buttons */}
      <Reveal delay={0.08}>
        <div className="mt-10 flex flex-wrap items-center gap-2" role="group" aria-label="Filter FAQ categories">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[42px] rounded-xl px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-peach text-espresso border border-espresso/20 font-semibold'
                    : 'bg-cream-soft text-taupe border border-divider hover:border-espresso/25 hover:text-espresso'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Categorized Accordions */}
      <div className="mt-12 space-y-12">
        {visibleGroups.map((group, idx) => (
          <Reveal key={group.category} delay={idx * 0.05}>
            <section>
              <h2 className="mb-4 font-display text-2xl font-bold tracking-tight text-espresso">
                {group.category}
              </h2>
              <Accordion
                items={group.items}
                defaultOpenId={idx === 0 ? group.items[0]?.id ?? null : null}
              />
            </section>
          </Reveal>
        ))}
      </div>

      {/* Support CTA */}
      <Reveal delay={0.1}>
        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[32px] border border-divider bg-cream-soft px-7 py-10 sm:flex-row sm:items-center sm:px-10">
          <div>
            <h2 className="font-display text-2xl font-bold text-espresso">
              Still have a question?
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-taupe">
              Send us a message through the Contact page and we will gladly help.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-peach px-7 py-3 text-sm font-semibold text-espresso border border-espresso/15 transition-colors hover:bg-peach-hover cursor-pointer whitespace-nowrap"
          >
            <span>Contact Support</span>
            <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </Reveal>
    </div>
  );
}
