import { useRef, useMemo, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Layers, Zap, Compass } from 'lucide-react';
import type { FaqItem, GalleryItem, PageId, StoreProduct } from '../types';
import { ProductCard } from '../components/ProductCard';
import { GalleryCard } from '../components/GalleryCard';
import { Accordion } from '../components/Accordion';
import { LoadingState } from '../components/LoadingState';
import { SplitHeading } from '../components/SplitHeading';
import { Reveal } from '../components/Reveal';

const HERO_CINEMATIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const HERO_HEADLINE_LINES = [
  'Practical Digital Tools.',
  'Smarter Everyday',
  'Solutions.',
];

interface HomePageProps {
  heroImageUrl: string;
  products: StoreProduct[];
  galleryItems: GalleryItem[];
  faqItems: FaqItem[];
  isLoading?: boolean;
  onNavigate: (page: PageId) => void;
  onBrowseCategory: (category: string) => void;
  onViewProduct: (product: StoreProduct) => void;
  onSelectGalleryItem: (item: GalleryItem) => void;
}

const VALUE_PILLARS = [
  {
    icon: Compass,
    title: 'Practical Design',
    description:
      'Every layout, file, and tool is shaped around clear structure and real everyday usefulness—without unnecessary noise.',
  },
  {
    icon: Zap,
    title: 'Instant Access',
    description:
      'Digital products are delivered directly through Gumroad so you can download and start using them right after checkout.',
  },
  {
    icon: Layers,
    title: 'Built for Everyday Efficiency',
    description:
      'Organized formats and thoughtful defaults help cut down setup time and keep your workflows simple and repeatable.',
  },
];

const MARQUEE_PHRASES = [
  'Ideas Made Useful',
  'Digital Products',
  'Creative Portfolio',
  'Instant Access',
];

const HERO_TRUST_BADGES = [
  {
    label: '✦ Built to Simplify Complex Work',
    className: 'bg-peach text-espresso',
    positionClass: 'sm:left-0 sm:top-[2%] lg:-left-3 lg:top-[2%] xl:left-0',
    floatClass: 'animate-float-1',
    delayClass: 'delay-0',
  },
  {
    label: '⚡ Crafted for Real-World Results',
    className: 'bg-cream text-espresso',
    positionClass: 'sm:right-0 sm:top-[28%] lg:-right-3 lg:top-[28%] xl:right-0',
    floatClass: 'animate-float-2',
    delayClass: 'delay-150',
  },
  {
    label: '★ Clarity Over Clutter, Always',
    className: 'bg-peach text-espresso',
    positionClass: 'sm:left-[2%] sm:bottom-[8%] lg:left-0 lg:bottom-[8%] xl:left-[4%]',
    floatClass: 'animate-float-3',
    delayClass: 'delay-300',
  },
];

const HERO_TWINKLE_STARS = [
  {
    symbol: '✦',
    className: 'left-[14%] top-[18%] text-lg sm:text-xl text-espresso/80',
    delayStyle: '0ms',
  },
  {
    symbol: '✨',
    className: 'right-[14%] top-[14%] text-base sm:text-lg text-[#E09B76]',
    delayStyle: '180ms',
  },
  {
    symbol: '✦',
    className: 'left-[9%] bottom-[26%] text-sm sm:text-base text-[#D9916B]',
    delayStyle: '320ms',
  },
  {
    symbol: '✦',
    className: 'right-[11%] bottom-[20%] text-base sm:text-lg text-espresso/75',
    delayStyle: '450ms',
  },
  {
    symbol: '✦',
    className: 'right-[24%] top-[6%] text-xs sm:text-sm text-[#E5A785]',
    delayStyle: '260ms',
  },
];

export function HomePage({
  heroImageUrl,
  products,
  galleryItems,
  faqItems,
  isLoading = false,
  onNavigate,
  onBrowseCategory,
  onViewProduct,
  onSelectGalleryItem,
}: HomePageProps) {
  const [showTrustBadges, setShowTrustBadges] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowTrustBadges(true);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, []);

  const heroTextRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = heroTextRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      el.style.opacity = '1';
      el.style.transform = 'translate3d(0, 0, 0)';
      return;
    }

    let rafId = 0;

    const updateHeroScroll = () => {
      rafId = 0;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const progress = Math.min(Math.max(scrollY / 350, 0), 1);
      const opacity = 1 - progress * 0.95;
      const translateY = -progress * 45;
      el.style.opacity = opacity.toFixed(3);
      el.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0)`;
    };

    const handleScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateHeroScroll);
      }
    };

    updateHeroScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const dynamicFeaturedCategories = useMemo(() => {
    const counts = new Map<string, number>();
    products.forEach((product) => {
      const cat = product.category.trim();
      if (!cat) return;
      counts.set(cat, (counts.get(cat) ?? 0) + 1);
    });

    const entries = Array.from(counts.entries()).map(([title, count], idx) => ({
      index: String(idx + 1).padStart(2, '0'),
      title,
      filterValue: title,
      description: `${count} ${count === 1 ? 'item' : 'items'} available in this collection.`,
    }));

    return [
      {
        index: '00',
        title: 'All',
        filterValue: 'All',
        description: `Browse every digital product (${products.length} ${products.length === 1 ? 'item' : 'items'}).`,
      },
      ...entries,
    ];
  }, [products]);

  const previewProducts = products.slice(0, 3);
  const previewGallery = galleryItems.slice(0, 3);
  const previewFaqs = faqItems.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section
        className="mx-auto max-w-7xl px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:px-10 lg:pb-24 lg:pt-18 overflow-x-clip"
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Side — Cinematic Masked Entrance & rAF Scroll-Linked Fade/Glide */}
          <div
            ref={heroTextRef}
            style={{ transform: 'translate3d(0, 0, 0)', opacity: 1, willChange: 'transform, opacity' }}
            className="lg:col-span-6"
          >
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: HERO_CINEMATIC_EASE }}
              className="text-sm font-medium text-taupe"
            >
              Digital Solutions · Ideas Made Useful.
            </motion.p>

            <h1 className="mt-4 font-display text-3xl font-bold leading-[1.12] tracking-tight text-espresso sm:text-4xl md:text-6xl lg:text-[3.35rem] xl:text-6xl">
              {HERO_HEADLINE_LINES.map((line, idx) => (
                <span key={line} className="block overflow-hidden pb-[0.08em]">
                  <motion.span
                    initial={{ y: '110%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.85,
                      delay: idx * 0.15,
                      ease: HERO_CINEMATIC_EASE,
                    }}
                    style={{ willChange: 'transform, opacity' }}
                    className="block"
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.45, ease: HERO_CINEMATIC_EASE }}
              style={{ willChange: 'transform, opacity' }}
              className="mt-5 max-w-xl text-base leading-relaxed text-taupe sm:text-lg"
            >
              Ideas Made Useful. Explore streamlined digital resources, structured downloads, and creative work built to simplify daily workflows.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.6, ease: HERO_CINEMATIC_EASE }}
              style={{ willChange: 'transform, opacity' }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-espresso/15 bg-peach px-7 py-3 text-sm font-semibold text-espresso transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98] hover:border-espresso/30 hover:bg-peach-hover hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-12px_rgba(30,25,22,0.22)] cursor-pointer whitespace-nowrap"
              >
                <span className="transition-transform duration-200 group-hover:-translate-y-[0.5px]">
                  Explore Shop
                </span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="group inline-flex min-h-[48px] items-center justify-center rounded-xl border border-espresso/25 bg-transparent px-7 py-3 text-sm font-semibold text-espresso transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98] hover:border-espresso hover:bg-cream-soft hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
              >
                <span className="transition-transform duration-200 group-hover:-translate-y-[0.5px]">
                  View Gallery
                </span>
              </button>
            </motion.div>
          </div>

          {/* Right Side — Reliable State-Driven 2-Phase Mascot Showcase */}
          <div className="flex flex-col items-center justify-center lg:col-span-6">
            <div className="relative flex w-full max-w-[560px] flex-col items-center pt-16 sm:pt-18">
              {/* Phase 1 (first 3 seconds: showTrustBadges === false) — Speech Bubble */}
              <div
                aria-hidden={showTrustBadges}
                className={`pointer-events-none absolute top-0 left-1/2 z-30 -translate-x-1/2 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  showTrustBadges
                    ? 'opacity-0 -translate-y-2.5 scale-90'
                    : 'opacity-100 translate-y-0 scale-100'
                }`}
              >
                <div className="relative max-w-[calc(100vw-2.5rem)] rounded-2xl border border-espresso/20 bg-peach px-4 py-2.5 text-center shadow-[0_12px_28px_-12px_rgba(30,25,22,0.2)] sm:px-5 sm:py-3">
                  <p className="font-display text-xs font-semibold tracking-tight text-espresso sm:whitespace-nowrap sm:text-sm">
                    What do you want to create today?
                  </p>
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-[7px] left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 border-b border-r border-espresso/20 bg-peach"
                  />
                </div>
              </div>

              {/* Phase 2 (after 3 seconds: showTrustBadges === true) — Twinkling Stars */}
              {HERO_TWINKLE_STARS.map((star, idx) => (
                <span
                  key={`star-${idx}`}
                  aria-hidden="true"
                  style={{ transitionDelay: showTrustBadges ? star.delayStyle : '0ms' }}
                  className={`pointer-events-none absolute z-20 select-none transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    star.className
                  } ${
                    showTrustBadges
                      ? 'opacity-100 scale-100 animate-twinkle'
                      : 'opacity-0 scale-50'
                  }`}
                >
                  {star.symbol}
                </span>
              ))}

              {/* Mascot Character — Rises smoothly on load & blends seamlessly onto #FFF6E9 */}
              <div className="animate-hero-rise relative z-10 flex w-full items-center justify-center">
                {heroImageUrl ? (
                  <div className="relative aspect-square w-full max-w-[340px] overflow-hidden rounded-full bg-cream-soft/35 sm:aspect-[5/4] sm:max-w-[460px] xl:max-w-[500px]">
                    <img
                      src={heroImageUrl}
                      alt="Digital Solutions mascot holding a tablet and smiling"
                      referrerPolicy="no-referrer"
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                      className="h-full w-full object-cover object-center select-none [mask-image:radial-gradient(ellipse_74%_94%_at_50%_54%,black_62%,transparent_98%)]"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-square w-full max-w-[340px] items-center justify-center rounded-3xl bg-cream-soft px-6 text-center text-sm font-medium text-taupe sm:aspect-[4/3] sm:max-w-[420px]">
                    Digital Solutions
                  </div>
                )}
              </div>

              {/* Phase 2 (Desktop/Tablet) — 3 Floating Trust Badges */}
              {HERO_TRUST_BADGES.map((badge) => (
                <div
                  key={badge.label}
                  aria-hidden={!showTrustBadges}
                  className={`hidden sm:block sm:absolute z-30 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    badge.positionClass
                  } ${badge.delayClass} ${
                    showTrustBadges
                      ? 'opacity-100 translate-y-0 scale-100'
                      : 'pointer-events-none opacity-0 translate-y-4 scale-95'
                  }`}
                >
                  <span
                    className={`inline-flex items-center rounded-full border border-espresso/20 px-4 py-2 font-display text-xs font-semibold tracking-tight shadow-[0_10px_24px_-10px_rgba(30,25,22,0.2)] whitespace-nowrap select-none xl:text-[13px] ${
                      badge.className
                    } ${showTrustBadges ? badge.floatClass : ''}`}
                  >
                    {badge.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Phase 2 (Mobile) — Clean Responsive Row below Mascot */}
            <div
              aria-hidden={!showTrustBadges}
              className="mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:hidden"
            >
              {HERO_TRUST_BADGES.map((badge) => (
                <span
                  key={`mobile-${badge.label}`}
                  className={`inline-flex max-w-full items-center justify-center rounded-full border border-espresso/20 px-3.5 py-2 text-center font-display text-xs font-semibold leading-snug tracking-tight shadow-[0_8px_18px_-10px_rgba(30,25,22,0.18)] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    badge.className
                  } ${badge.delayClass} ${
                    showTrustBadges
                      ? `opacity-100 translate-y-0 scale-100 ${badge.floatClass}`
                      : 'pointer-events-none opacity-0 translate-y-3 scale-95'
                  }`}
                >
                  {badge.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Infinite Marquee Ticker */}
      <section
        aria-label="Highlights ticker"
        className="marquee-wrapper overflow-hidden border-y border-divider bg-peach/65 py-4"
      >
        <div className="animate-marquee flex items-center">
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              aria-hidden={dupIndex === 1}
              className="flex shrink-0 items-center gap-8 pr-8"
            >
              {[...MARQUEE_PHRASES, ...MARQUEE_PHRASES].map((phrase, idx) => (
                <span
                  key={`${dupIndex}-${idx}`}
                  className="flex items-center gap-8 font-display text-sm font-semibold tracking-tight text-espresso sm:text-base whitespace-nowrap"
                >
                  <span>{phrase}</span>
                  <span aria-hidden="true" className="text-espresso/40">
                    •
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Featured Categories */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-18 lg:px-10 lg:py-24">
        <Reveal y={28} once={false} amount={0.2}>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-medium text-taupe">Browse by Focus</p>
              <SplitHeading
                as="h2"
                once={false}
                amount={0.2}
                text="Featured Categories"
                className="mt-2 text-3xl font-bold tracking-tight text-espresso sm:text-4xl"
              />
            </div>
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-espresso underline underline-offset-4 decoration-espresso/30 transition-all duration-200 hover:decoration-espresso cursor-pointer whitespace-nowrap"
            >
              <span className="transition-transform duration-200 group-hover:-translate-y-[0.5px]">
                Open Full Shop
              </span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.9}
                aria-hidden="true"
              />
            </button>
          </div>
        </Reveal>

        <div className="mt-10">
          {isLoading ? (
            <LoadingState label="Loading categories..." cardCount={3} />
          ) : (
            <div
              className={`grid grid-cols-1 gap-6 ${
                dynamicFeaturedCategories.length <= 2
                  ? 'md:grid-cols-2'
                  : 'md:grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {dynamicFeaturedCategories.map((category, idx) => (
                <Reveal key={category.filterValue} delay={idx * 0.06} y={28} once={false} amount={0.2}>
                  <button
                    type="button"
                    onClick={() => onBrowseCategory(category.filterValue)}
                    className="group flex h-full w-full flex-col justify-between rounded-3xl border border-divider bg-cream-soft p-7 text-left transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-espresso/25 hover:bg-peach/45 hover:shadow-[0_14px_28px_-16px_rgba(30,25,22,0.12)] cursor-pointer"
                  >
                    <div>
                      <span className="font-display text-sm font-semibold text-taupe tabular-nums">
                        {category.index}.
                      </span>
                      <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-espresso">
                        {category.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-taupe">
                        {category.description}
                      </p>
                    </div>
                    <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-espresso">
                      <span className="transition-transform duration-200 group-hover:-translate-y-[0.5px]">
                        Browse category
                      </span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        strokeWidth={1.9}
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* New Arrivals / Store Preview */}
      <section className="border-y border-divider bg-cream-soft/60">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-18 lg:px-10 lg:py-24">
          <Reveal y={28} once={false} amount={0.2}>
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-medium text-taupe">Store Preview</p>
                <SplitHeading
                  as="h2"
                  once={false}
                  amount={0.2}
                  text="New Arrivals"
                  className="mt-2 text-3xl font-bold tracking-tight text-espresso sm:text-4xl"
                />
              </div>
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-espresso/20 bg-cream px-5 py-2.5 text-sm font-semibold text-espresso transition-all duration-200 hover:border-espresso/40 hover:bg-peach hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
              >
                <span className="transition-transform duration-200 group-hover:-translate-y-[0.5px]">
                  View All Products
                </span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
              </button>
            </div>
          </Reveal>

          <div className="mt-10">
            {isLoading ? (
              <LoadingState label="Loading products..." cardCount={3} />
            ) : previewProducts.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {previewProducts.map((product, idx) => (
                  <Reveal key={product.id} delay={idx * 0.06} y={28} once={false} amount={0.12} className="h-full">
                    <ProductCard product={product} onViewDetails={onViewProduct} priority={idx === 0} />
                  </Reveal>
                ))}
              </div>
            ) : (
              <Reveal y={20} once={false} amount={0.2}>
                <p className="py-10 text-center text-base font-medium text-taupe">
                  Digital tools are being updated. Check back soon.
                </p>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* Creative Work Gallery Preview */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-18 lg:px-10 lg:py-24">
        <Reveal y={28} once={false} amount={0.2}>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-medium text-taupe">Selected Showcase</p>
              <SplitHeading
                as="h2"
                once={false}
                amount={0.2}
                text="Creative Work Gallery"
                className="mt-2 text-3xl font-bold tracking-tight text-espresso sm:text-4xl"
              />
            </div>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-espresso/20 bg-cream-soft px-5 py-2.5 text-sm font-semibold text-espresso transition-all duration-200 hover:border-espresso/40 hover:bg-peach hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
            >
              <span className="transition-transform duration-200 group-hover:-translate-y-[0.5px]">
                Explore Full Gallery
              </span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.9}
                aria-hidden="true"
              />
            </button>
          </div>
        </Reveal>

        <div className="mt-10">
          {isLoading ? (
            <LoadingState label="Loading gallery..." cardCount={3} />
          ) : previewGallery.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {previewGallery.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 0.06} y={28} once={false} amount={0.12} className="h-full">
                  <GalleryCard item={item} onSelect={onSelectGalleryItem} />
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal y={20} once={false} amount={0.2}>
              <p className="py-10 text-center font-display text-lg font-medium text-taupe">
                Creative work previews coming soon.
              </p>
            </Reveal>
          )}
        </div>
      </section>

      {/* Why Choose Digital Solutions & FAQ Preview */}
      <section className="border-t border-divider bg-cream-soft/60">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-18 lg:px-10 lg:py-24">
          <Reveal y={28} once={false} amount={0.2}>
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-taupe">Our Approach</p>
              <SplitHeading
                as="h2"
                once={false}
                amount={0.2}
                text="Why Choose Digital Solutions"
                className="mt-2 text-3xl font-bold tracking-tight text-espresso sm:text-4xl"
              />
              <p className="mt-4 text-sm leading-relaxed text-taupe sm:text-base">
                Digital Solutions is a digital storefront and creative studio offering practical Excel templates, business trackers, and ready-to-use digital tools delivered instantly through Gumroad for everyday work efficiency.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {VALUE_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={idx * 0.07} y={28} once={false} amount={0.2}>
                  <div className="flex h-full flex-col rounded-3xl border border-divider bg-cream p-7 transition-all duration-300 hover:-translate-y-1 hover:border-espresso/20">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-espresso/10 bg-peach text-espresso">
                      <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-semibold text-espresso">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-taupe">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal y={28} once={false} amount={0.2} className="lg:col-span-4">
              <p className="text-sm font-medium text-taupe">Quick Answers</p>
              <SplitHeading
                as="h3"
                once={false}
                amount={0.2}
                text="Common Questions"
                className="mt-2 text-2xl font-bold tracking-tight text-espresso sm:text-3xl"
              />
              <p className="mt-3 text-sm leading-relaxed text-taupe">
                Key details on digital downloads, Gumroad checkout, and getting in touch with Digital Solutions.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('faq')}
                className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-espresso underline underline-offset-4 decoration-espresso/30 transition-all duration-200 hover:decoration-espresso cursor-pointer"
              >
                <span className="transition-transform duration-200 group-hover:-translate-y-[0.5px]">
                  Read All FAQs
                </span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
              </button>
            </Reveal>

            <Reveal delay={0.08} y={28} once={false} amount={0.15} className="lg:col-span-8">
              <Accordion items={previewFaqs} defaultOpenId={previewFaqs[0]?.id ?? null} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Conversion CTA Banner */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-18 lg:px-10 lg:py-24">
        <Reveal y={28} once={false} amount={0.2}>
          <div className="flex flex-col items-start justify-between gap-8 rounded-[32px] border border-espresso/15 bg-peach px-6 py-10 sm:px-12 sm:py-16 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-espresso/80">
                Digital Solutions · Ideas Made Useful.
              </p>
              <SplitHeading
                as="h2"
                once={false}
                amount={0.2}
                text="Ready to explore practical digital tools built for everyday clarity?"
                className="mt-2.5 text-2xl font-bold tracking-tight text-espresso sm:text-4xl"
              />
            </div>
            <div className="flex w-full flex-wrap items-center gap-3 shrink-0 sm:w-auto">
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="group inline-flex min-h-[48px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl bg-espresso px-7 py-3 text-sm font-semibold text-cream transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98] hover:bg-espresso-soft hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-12px_rgba(30,25,22,0.35)] cursor-pointer whitespace-nowrap"
              >
                <span className="transition-transform duration-200 group-hover:-translate-y-[0.5px]">
                  Explore Shop
                </span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="group inline-flex min-h-[48px] flex-1 sm:flex-none items-center justify-center rounded-xl border border-espresso/30 bg-cream px-7 py-3 text-sm font-semibold text-espresso transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98] hover:border-espresso hover:bg-cream-soft hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
              >
                <span className="transition-transform duration-200 group-hover:-translate-y-[0.5px]">
                  Contact Us
                </span>
              </button>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
