import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Check, FileDown, Image as ImageIcon } from 'lucide-react';
import type { StoreProduct } from '../types';
import { MediaFrame } from '../components/BrandMark';
import { ProductCard } from '../components/ProductCard';
import { SplitHeading } from '../components/SplitHeading';
import { EASE_LUXURY, Reveal } from '../components/Reveal';

interface ProductDetailsPageProps {
  product: StoreProduct;
  allProducts: StoreProduct[];
  onBackToShop: () => void;
  onViewProduct: (product: StoreProduct) => void;
}

interface ThumbnailItemProps {
  url: string;
  index: number;
  productTitle: string;
  isActive: boolean;
  onSelect: () => void;
}

function ThumbnailItem({ url, index, productTitle, isActive, onSelect }: ThumbnailItemProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [url]);

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`View image ${index + 1} of ${productTitle}`}
      aria-pressed={isActive}
      className={`group relative aspect-[16/10] min-h-[56px] w-full overflow-hidden rounded-2xl p-1 transition-all duration-200 active:scale-[0.97] cursor-pointer ${
        isActive
          ? 'bg-peach border-2 border-peach ring-2 ring-espresso/25 shadow-[0_8px_20px_-10px_rgba(30,25,22,0.22)]'
          : 'bg-cream border border-divider hover:border-peach hover:bg-peach/35'
      }`}
    >
      <div className="h-full w-full overflow-hidden rounded-xl bg-cream-soft">
        {!failed ? (
          <img
            src={url}
            alt={`${productTitle} preview thumbnail ${index + 1}`}
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className={`h-full w-full object-contain p-1 transition-transform duration-300 ${
              isActive ? 'scale-[1.03]' : 'opacity-80 group-hover:opacity-100 group-hover:scale-105'
            }`}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-taupe">
            <ImageIcon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
          </div>
        )}
      </div>
    </button>
  );
}

export function ProductDetailsPage({
  product,
  allProducts,
  onBackToShop,
  onViewProduct,
}: ProductDetailsPageProps) {
  const galleryImages =
    product.images.length > 0
      ? product.images.slice(0, 3)
      : product.imageUrl
      ? [product.imageUrl]
      : [];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [product.id]);

  const activeImageUrl = galleryImages[activeIndex] ?? galleryImages[0] ?? '';

  const relatedProducts = allProducts
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  const hasGumroadLink = Boolean(
    product.gumroadLink &&
      product.gumroadLink.trim() !== '' &&
      product.gumroadLink.trim() !== '#'
  );

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
      <button
        type="button"
        onClick={onBackToShop}
        className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-divider bg-cream-soft px-4 py-2 text-sm font-semibold text-espresso transition-colors hover:bg-peach cursor-pointer whitespace-nowrap"
      >
        <ArrowLeft
          className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
          strokeWidth={1.9}
          aria-hidden="true"
        />
        <span>Back to Shop</span>
      </button>

      {/* Main Product Layout */}
      <article className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Preview Column with Interactive Image Gallery */}
        <Reveal className="lg:col-span-6">
          <div className="rounded-[28px] border border-divider bg-cream-soft p-3.5 sm:p-5 lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeImageUrl || `media-${product.id}`}
                  initial={{ opacity: 0.25, scale: 0.99 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.25, scale: 0.99 }}
                  transition={{ duration: 0.26, ease: EASE_LUXURY }}
                >
                  <MediaFrame
                    imageUrl={activeImageUrl}
                    alt={`${product.title}${galleryImages.length > 1 ? ` — view ${activeIndex + 1}` : ''}`}
                    placeholderLabel={product.title}
                    aspectClass="aspect-[16/10]"
                    fit="contain"
                    className="bg-cream"
                    zoomOnHover={false}
                    eager
                    fetchPriority="high"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Clickable Thumbnails (up to 3 images) */}
            {galleryImages.length > 1 && (
              <div
                role="group"
                aria-label="Product image thumbnails"
                className="mt-4 grid grid-cols-3 gap-3"
              >
                {galleryImages.map((url, idx) => (
                  <ThumbnailItem
                    key={`${product.id}-thumb-${idx}`}
                    url={url}
                    index={idx}
                    productTitle={product.title}
                    isActive={idx === activeIndex}
                    onSelect={() => setActiveIndex(idx)}
                  />
                ))}
              </div>
            )}
          </div>
        </Reveal>

        {/* Details & Purchase Module */}
        <Reveal delay={0.08} className="lg:col-span-6">
          <div>
            <p className="text-sm font-medium text-taupe">{product.category}</p>
            <SplitHeading
              as="h1"
              immediate
              text={product.title}
              className="mt-2 text-3xl font-bold tracking-tight text-espresso sm:text-4xl"
            />
            <div className="mt-4">
              <span className="inline-flex items-center rounded-xl border border-espresso/15 bg-peach px-4 py-1.5 font-display text-2xl font-bold text-espresso tabular-nums">
                {product.price}
              </span>
            </div>
            <p className="mt-4 text-base leading-relaxed text-espresso-soft">
              {product.shortDescription}
            </p>

            {/* Primary Purchase CTA */}
            <div className="mt-7 rounded-2xl border border-divider bg-cream-soft p-5">
              <a
                href={hasGumroadLink ? product.gumroadLink : 'https://gumroad.com'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl border border-espresso/15 bg-peach px-6 py-3 text-base font-semibold text-espresso transition-all duration-200 active:scale-[0.98] hover:bg-peach-hover hover:-translate-y-0.5"
              >
                <span>Buy on Gumroad</span>
                <ArrowUpRight className="h-5 w-5 shrink-0" strokeWidth={2} aria-hidden="true" />
              </a>
              <div className="mt-4 flex items-start gap-3 text-sm text-taupe">
                <FileDown className="mt-0.5 h-4 w-4 shrink-0 text-espresso" strokeWidth={1.8} aria-hidden="true" />
                <p className="leading-relaxed">
                  <strong className="font-semibold text-espresso">Digital Format &amp; Delivery:</strong>{' '}
                  {product.format || 'Instant digital download delivered directly via Gumroad after checkout.'}
                </p>
              </div>
            </div>

            {/* Full Description */}
            {product.fullDescription && (
              <div className="mt-8 border-t border-divider pt-7">
                <h2 className="font-display text-lg font-semibold text-espresso">
                  Overview
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-taupe">
                  {product.fullDescription}
                </p>
              </div>
            )}

            {/* Key Features */}
            {product.features.length > 0 && (
              <div className="mt-8 border-t border-divider pt-7">
                <h2 className="font-display text-lg font-semibold text-espresso">
                  Key Features
                </h2>
                <ul className="mt-4 space-y-3">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm sm:text-[15px] text-taupe">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-peach text-espresso">
                        <Check className="h-3.5 w-3.5" strokeWidth={2.4} aria-hidden="true" />
                      </span>
                      <span className="leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* What's Included */}
            {product.whatsIncluded.length > 0 && (
              <div className="mt-8 border-t border-divider pt-7">
                <h2 className="font-display text-lg font-semibold text-espresso">
                  What&apos;s Included
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {product.whatsIncluded.map((entry, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-3 rounded-xl border border-divider bg-cream-soft px-4 py-3 text-sm text-espresso"
                    >
                      <span className="font-display text-xs font-semibold text-taupe tabular-nums">
                        {String(index + 1).padStart(2, '0')}.
                      </span>
                      <span>{entry}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Reveal>
      </article>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-20 border-t border-divider pt-14">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-medium text-taupe">More to Explore</p>
                <SplitHeading
                  as="h2"
                  text="Related Products"
                  className="mt-1.5 text-2xl font-bold tracking-tight text-espresso sm:text-3xl"
                />
              </div>
              <button
                type="button"
                onClick={onBackToShop}
                className="text-sm font-semibold text-espresso underline underline-offset-4 decoration-espresso/30 hover:decoration-espresso cursor-pointer"
              >
                View All Products
              </button>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((related, idx) => (
              <Reveal key={related.id} delay={idx * 0.06} className="h-full">
                <ProductCard product={related} onViewDetails={onViewProduct} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
