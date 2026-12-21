import { useState } from 'react';
import { INGREDIENTS, PageRoute, getProductById } from '../data/catalog';

interface IngredientsPageProps {
  onNavigate: (route: PageRoute, options?: { productId?: string }) => void;
}

const FUNCTION_FILTERS = [
  'All',
  'Hydration',
  'Tone & Balance',
  'Barrier Care',
  'Radiance',
  'Nourishment',
  'Soothing',
] as const;

export function IngredientsPage({ onNavigate }: IngredientsPageProps) {
  const [activeFilter, setActiveFilter] =
    useState<(typeof FUNCTION_FILTERS)[number]>('All');

  const visible =
    activeFilter === 'All'
      ? INGREDIENTS
      : INGREDIENTS.filter((i) => i.functionTag === activeFilter);

  return (
    <div className="animate-fade-in">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pt-12 pb-8 border-b border-outline-variant">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-4">
          <p className="font-body text-label-md text-primary">Ingredient Glossary</p>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            What Goes Into Every Bottle
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Skincare shouldn&apos;t require a chemistry degree. Here is a plain-language guide to the gentle, effective ingredients we use—and why your skin loves them.
          </p>
        </div>

        {/* Interactive function filter */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
          {FUNCTION_FILTERS.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setActiveFilter(tag)}
              className={`rounded-full border px-4 py-1 font-body text-label-md whitespace-nowrap transition-colors cursor-pointer ${
                activeFilter === tag
                  ? 'bg-primary text-on-primary border-primary'
                  : 'bg-surface-container-lowest text-on-surface border-outline-variant hover:bg-secondary-container'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </section>

      {/* Ingredient Grid */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {visible.map((ing) => (
            <article
              key={ing.id}
              className="h-full bg-surface-container-lowest border border-outline-variant rounded-md p-8 flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-2">
                <span className="font-body text-label-sm text-primary">
                  {ing.functionTag}
                </span>
                <h2 className="font-headline text-headline-sm text-on-surface">
                  {ing.name}
                </h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  {ing.detail}
                </p>
              </div>
              <div className="pt-2 border-t border-outline-variant/60 flex flex-wrap items-center gap-1 font-body text-label-md text-on-surface-variant">
                <span>Found in:</span>
                {ing.productIds.map((pid, idx) => {
                  const prod = getProductById(pid);
                  return (
                    <span key={pid} className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onNavigate('product', { productId: pid })}
                        className="text-primary hover:underline cursor-pointer"
                      >
                        {prod.shortName}
                      </button>
                      {idx < ing.productIds.length - 1 && <span aria-hidden="true">·</span>}
                    </span>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Transparency Standards */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-12">
        <div className="bg-secondary-container border border-outline-variant rounded-lg p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col gap-1 max-w-2xl">
            <h2 className="font-headline text-headline-md text-on-secondary-container">
              What We Leave Out
            </h2>
            <p className="font-body text-body-md text-on-secondary-container">
              Every Glowé formula is dermatologist-tested, cruelty-free, and made without parabens, drying sulfates, or unnecessary synthetic fragrances.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-8 py-4 font-body text-label-lg whitespace-nowrap hover:bg-on-primary-container shrink-0 cursor-pointer"
          >
            Shop Clean Formulas
          </button>
        </div>
      </section>
    </div>
  );
}
