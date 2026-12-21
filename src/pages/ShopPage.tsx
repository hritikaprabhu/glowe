import { useMemo, useState } from 'react';
import {
  PRODUCTS,
  PageRoute,
  ProductCategory,
  SHOP_CATEGORIES,
  SKIN_CONCERNS,
  SKIN_TYPE_FILTERS,
  SkinConcern,
  SkinType,
} from '../data/catalog';
import { ProductCard } from '../components/ProductCard';

interface ShopPageProps {
  initialCategory?: 'All' | ProductCategory;
  onNavigate: (route: PageRoute, options?: { productId?: string }) => void;
}

type SortOption = 'Best Sellers' | 'New Arrivals' | 'Price: Low to High' | 'Price: High to Low';

export function ShopPage({ initialCategory = 'All', onNavigate }: ShopPageProps) {
  const [category, setCategory] = useState<'All' | ProductCategory>(initialCategory);
  const [concern, setConcern] = useState<'All Concerns' | SkinConcern>('All Concerns');
  const [skinType, setSkinType] = useState<'All Skin Types' | SkinType>('All Skin Types');
  const [sortBy, setSortBy] = useState<SortOption>('Best Sellers');

  const filteredProducts = useMemo(() => {
    const list = PRODUCTS.filter((product) => {
      const catMatch = category === 'All' || product.category === category;
      const concernMatch =
        concern === 'All Concerns' || product.concerns.includes(concern);
      const skinMatch =
        skinType === 'All Skin Types' || product.suitableSkinTypes.includes(skinType);
      return catMatch && concernMatch && skinMatch;
    });

    const sorted = [...list];
    if (sortBy === 'Price: Low to High') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'Price: High to Low') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'New Arrivals') {
      sorted.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
    } else {
      sorted.sort(
        (a, b) => Number(Boolean(b.isBestSeller)) - Number(Boolean(a.isBestSeller))
      );
    }
    return sorted;
  }, [category, concern, skinType, sortBy]);

  const resetFilters = () => {
    setCategory('All');
    setConcern('All Concerns');
    setSkinType('All Skin Types');
    setSortBy('Best Sellers');
  };

  return (
    <div className="animate-fade-in">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pt-12 pb-8 border-b border-outline-variant">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-4">
          <p className="font-body text-label-md text-primary">Everyday Essentials</p>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Shop Skincare
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Simple, effective formulas crafted for daily comfort. Filter by category, skin concern, or skin type to find your exact match.
          </p>
        </div>
      </section>

      {/* Category & Filter Bar */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {SHOP_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`inline-flex items-center rounded-full border px-4 py-2 font-body text-label-md whitespace-nowrap transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-surface-container-lowest text-on-surface border-outline-variant hover:bg-secondary-container'
                }`}
              >
                {cat === 'All' ? 'All Products' : cat}
              </button>
            ))}
          </div>

          <div className="bg-surface-container-low border border-outline-variant rounded-md p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-body text-label-md text-on-surface-variant">
                Filter by:
              </span>
              <select
                aria-label="Filter by skin concern"
                value={concern}
                onChange={(e) => setConcern(e.target.value as 'All Concerns' | SkinConcern)}
                className="rounded-full bg-surface-container-lowest border border-outline-variant px-4 py-1 font-body text-label-md text-on-surface focus:border-primary focus:outline-none cursor-pointer"
              >
                {SKIN_CONCERNS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <select
                aria-label="Filter by skin type"
                value={skinType}
                onChange={(e) => setSkinType(e.target.value as 'All Skin Types' | SkinType)}
                className="rounded-full bg-surface-container-lowest border border-outline-variant px-4 py-1 font-body text-label-md text-on-surface focus:border-primary focus:outline-none cursor-pointer"
              >
                {SKIN_TYPE_FILTERS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-between md:justify-end gap-4">
              <span className="font-body text-label-md text-on-surface-variant tabular-nums">
                {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'product' : 'products'}
              </span>
              <select
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="rounded-full bg-surface-container-lowest border border-outline-variant px-4 py-1 font-body text-label-md text-on-surface focus:border-primary focus:outline-none cursor-pointer"
              >
                <option value="Best Sellers">Best Sellers</option>
                <option value="New Arrivals">New Arrivals</option>
                <option value="Price: Low to High">Price: Low to High</option>
                <option value="Price: High to Low">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-12">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                showTag
                onOpenProduct={(id) => onNavigate('product', { productId: id })}
              />
            ))}
          </div>
        ) : (
          <div className="bg-surface-container-low border border-outline-variant rounded-lg p-12 text-center flex flex-col items-center gap-4">
            <h2 className="font-headline text-headline-md text-on-surface">
              No matching formulas right now
            </h2>
            <p className="font-body text-body-md text-on-surface-variant max-w-md">
              Try widening your category, skin concern, or skin type filters to explore the full Glowé collection.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-full bg-primary text-on-primary px-8 py-2 font-body text-label-lg hover:bg-on-primary-container cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* Quiz Banner */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-12">
        <div className="bg-secondary-container border border-outline-variant rounded-lg p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col gap-1 max-w-xl">
            <h2 className="font-headline text-headline-md text-on-secondary-container">
              Not sure where to start?
            </h2>
            <p className="font-body text-body-md text-on-secondary-container">
              Take our 60-second Skin Age Quiz to get personalized product picks for your daily routine.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('quiz')}
            className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-8 py-4 font-body text-label-lg whitespace-nowrap transition-colors duration-150 hover:bg-on-primary-container shrink-0 cursor-pointer"
          >
            Take the 60-Second Quiz
          </button>
        </div>
      </section>
    </div>
  );
}
