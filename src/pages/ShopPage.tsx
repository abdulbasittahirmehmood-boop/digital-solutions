import { useMemo, useState, useEffect } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import type { StoreProduct } from '../types';
import { ProductCard } from '../components/ProductCard';
import { EmptyState } from '../components/EmptyState';
import { LoadingState } from '../components/LoadingState';
import { SplitHeading } from '../components/SplitHeading';
import { Reveal } from '../components/Reveal';

interface ShopPageProps {
  products: StoreProduct[];
  isLoading?: boolean;
  initialCategory?: string;
  onViewProduct: (product: StoreProduct) => void;
}

type SortOption = 'newest' | 'title-asc' | 'title-desc' | 'price-asc' | 'price-desc';

function parsePriceValue(priceStr: string): number | null {
  const cleaned = priceStr.replace(/,/g, '').match(/\d+(\.\d+)?/);
  if (!cleaned) return null;
  const val = parseFloat(cleaned[0]);
  return Number.isFinite(val) ? val : null;
}

export function ShopPage({
  products,
  isLoading = false,
  initialCategory = 'All',
  onViewProduct,
}: ShopPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(products.map((p) => p.category.trim()).filter(Boolean))
    );
    return ['All', ...unique];
  }, [products]);

  useEffect(() => {
    if (!categories.includes(selectedCategory)) {
      setSelectedCategory('All');
    }
  }, [categories, selectedCategory]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matched = products.filter((item) => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.shortDescription.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    const sorted = [...matched];
    switch (sortBy) {
      case 'title-asc':
        sorted.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'title-desc':
        sorted.sort((a, b) => b.title.localeCompare(a.title));
        break;
      case 'price-asc':
        sorted.sort((a, b) => {
          const av = parsePriceValue(a.price);
          const bv = parsePriceValue(b.price);
          if (av === null && bv === null) return 0;
          if (av === null) return 1;
          if (bv === null) return -1;
          return av - bv;
        });
        break;
      case 'price-desc':
        sorted.sort((a, b) => {
          const av = parsePriceValue(a.price);
          const bv = parsePriceValue(b.price);
          if (av === null && bv === null) return 0;
          if (av === null) return 1;
          if (bv === null) return -1;
          return bv - av;
        });
        break;
      default:
        break;
    }
    return sorted;
  }, [products, searchQuery, selectedCategory, sortBy]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSortBy('newest');
  };

  return (
    <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
      <Reveal>
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-taupe">Digital Storefront</p>
          <SplitHeading
            as="h1"
            immediate
            text="Shop Digital Solutions"
            className="mt-2 text-4xl font-bold tracking-tight text-espresso sm:text-5xl"
          />
          <p className="mt-4 text-base leading-relaxed text-taupe sm:text-lg">
            Practical digital tools and automated Excel templates designed to save time and delivered instantly through Gumroad.
          </p>
        </div>
      </Reveal>

      {/* Search, Filter & Sort Controls */}
      <Reveal delay={0.08}>
        <div className="mt-10 rounded-3xl border border-divider bg-cream-soft p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-taupe"
                strokeWidth={1.9}
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                aria-label="Search store products"
                className="h-11 w-full rounded-xl border border-divider bg-cream pl-11 pr-10 text-base sm:text-sm text-espresso placeholder:text-taupe/70 transition-colors focus:border-espresso focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-taupe hover:bg-peach/60 hover:text-espresso cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={1.8} />
                </button>
              )}
            </div>

            {/* Sort */}
            <div className="flex items-center gap-3 shrink-0">
              <label
                htmlFor="shop-sort"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-taupe whitespace-nowrap"
              >
                <SlidersHorizontal className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                <span>Sort by</span>
              </label>
              <select
                id="shop-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-11 rounded-xl border border-divider bg-cream px-4 text-base sm:text-sm font-medium text-espresso focus:border-espresso focus:outline-none cursor-pointer"
              >
                <option value="newest">Newest</option>
                <option value="title-asc">Title (A–Z)</option>
                <option value="title-desc">Title (Z–A)</option>
                <option value="price-asc">Price (Low–High)</option>
                <option value="price-desc">Price (High–Low)</option>
              </select>
            </div>
          </div>

          {/* Category Filter Buttons */}
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-divider pt-4" role="group" aria-label="Filter by category">
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[44px] rounded-xl px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-peach text-espresso border border-espresso/20 font-semibold'
                      : 'bg-cream text-taupe border border-divider hover:border-espresso/25 hover:text-espresso'
                  }`}
                >
                  {category}
                </button>
              );
            })}
            <span className="ml-auto text-xs font-medium text-taupe tabular-nums">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
            </span>
          </div>
        </div>
      </Reveal>

      {/* Product Grid */}
      <div className="mt-10">
        {isLoading ? (
          <LoadingState label="Loading products..." cardCount={3} />
        ) : products.length === 0 ? (
          <p className="py-12 text-center text-base font-medium text-taupe">
            Digital tools are being updated. Check back soon.
          </p>
        ) : filteredProducts.length === 0 ? (
          <EmptyState
            title="No matching products found"
            description="Try a different search term or switch back to all categories."
            actionLabel="Reset Filters"
            onAction={resetFilters}
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, idx) => (
              <Reveal key={product.id} delay={idx * 0.05} className="h-full">
                <ProductCard product={product} onViewDetails={onViewProduct} priority={idx === 0} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
