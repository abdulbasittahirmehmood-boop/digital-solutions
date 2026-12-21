import { ArrowUpRight } from 'lucide-react';
import type { StoreProduct } from '../types';
import { MediaFrame } from './BrandMark';

interface ProductCardProps {
  product: StoreProduct;
  onViewDetails: (product: StoreProduct) => void;
  priority?: boolean;
}

export function ProductCard({ product, onViewDetails, priority = false }: ProductCardProps) {
  const hasGumroadLink = Boolean(
    product.gumroadLink &&
      product.gumroadLink.trim() !== '' &&
      product.gumroadLink.trim() !== '#'
  );

  const coverImage = product.images[0] ?? product.imageUrl ?? '';

  return (
    <article className="group flex h-full flex-col rounded-3xl border border-divider bg-cream-soft p-4 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-espresso/25 hover:shadow-[0_18px_36px_-18px_rgba(30,25,22,0.16)]">
      <button
        type="button"
        onClick={() => onViewDetails(product)}
        className="block w-full rounded-2xl text-left cursor-pointer focus-visible:outline-offset-4"
        aria-label={`View details for ${product.title}`}
      >
        <MediaFrame
          imageUrl={coverImage}
          alt={product.title}
          placeholderLabel={product.title}
          aspectClass="aspect-[16/10]"
          fit="contain"
          className="bg-cream"
          eager={priority}
          fetchPriority={priority ? 'high' : 'auto'}
        />
      </button>

      <div className="mt-4 flex flex-1 flex-col px-1 pb-1">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-taupe truncate">
            {product.category}
          </span>
          <span className="shrink-0 rounded-lg border border-espresso/15 bg-peach px-2.5 py-1 font-display text-sm font-bold text-espresso tabular-nums">
            {product.price}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onViewDetails(product)}
          className="mt-2.5 text-left cursor-pointer"
        >
          <h3 className="font-display text-lg font-semibold leading-snug text-espresso transition-colors group-hover:text-espresso-soft">
            {product.title}
          </h3>
        </button>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-taupe line-clamp-2">
          {product.shortDescription}
        </p>

        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => onViewDetails(product)}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl border border-espresso/20 bg-cream px-4 py-2 text-sm font-semibold text-espresso transition-all duration-200 active:scale-[0.98] hover:border-espresso/45 hover:bg-peach/45 whitespace-nowrap cursor-pointer"
          >
            View Details
          </button>
          <a
            href={hasGumroadLink ? product.gumroadLink : 'https://gumroad.com'}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-espresso/15 bg-peach px-4 py-2 text-sm font-semibold text-espresso transition-all duration-200 active:scale-[0.98] hover:bg-peach-hover hover:-translate-y-0.5 whitespace-nowrap"
          >
            <span>Buy on Gumroad</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.9} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
