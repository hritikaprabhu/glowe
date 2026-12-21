import { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Heart, Minus, Plus } from 'lucide-react';
import { PRODUCTS, PageRoute, getProductById } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { SafeImage } from '../components/SafeImage';
import { ProductCard } from '../components/ProductCard';

interface ProductDetailPageProps {
  productId: string;
  onNavigate: (route: PageRoute, options?: { productId?: string }) => void;
}

export function ProductDetailPage({ productId, onNavigate }: ProductDetailPageProps) {
  const product = getProductById(productId);
  const { addToBag, toggleWishlist, isWishlisted } = useStore();
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [productId]);

  const saved = isWishlisted(product.id);
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="animate-fade-in">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8">
        <button
          type="button"
          onClick={() => onNavigate('shop')}
          className="inline-flex items-center gap-1 font-body text-label-md text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Shop
        </button>
      </div>

      {/* Product Hero */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28 flex justify-center">
            <div className="w-full max-w-xs sm:max-w-sm lg:max-w-[380px] aspect-square bg-surface-container-low border border-outline-variant rounded-xl overflow-hidden">
              <SafeImage
                src={product.image}
                alt={product.imageAlt}
                fallbackLabel={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <p className="font-body text-label-md text-primary">
                {product.stepLabel} · {product.sizeLabel}
              </p>
              <div className="flex items-baseline justify-between gap-4">
                <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                  {product.name}
                </h1>
                <span className="font-headline text-headline-md text-on-surface tabular-nums shrink-0">
                  ${product.price}
                </span>
              </div>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                {product.description}
              </p>
            </div>

            {/* Key Benefits */}
            <div className="bg-surface-container-low border border-outline-variant rounded-md p-6 flex flex-col gap-2">
              <h2 className="font-title text-title-md text-on-surface">Key Benefits</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-body text-body-md text-on-surface-variant">
                {product.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-1">
                    <CheckCircle2
                      className="w-4 h-4 text-primary shrink-0 mt-1"
                      strokeWidth={1.75}
                    />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Suitable Skin Types */}
            <div className="flex flex-col gap-1">
              <span className="font-body text-label-md text-on-surface">
                Suitable Skin Types
              </span>
              <p className="font-body text-body-md text-on-surface-variant">
                {product.suitableSkinTypes.join(' · ')}
              </p>
            </div>

            {/* Quantity & Add to Bag */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <div className="inline-flex items-center rounded-full bg-surface-container-lowest border border-outline-variant px-2 py-1 gap-4">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-container cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-body text-label-lg text-on-surface tabular-nums min-w-5 text-center">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-container cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => addToBag(product.id, qty)}
                className="flex-1 inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-8 py-4 font-body text-label-lg whitespace-nowrap transition-colors duration-150 hover:bg-on-primary-container cursor-pointer"
              >
                Add to Bag — ${product.price * qty}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                aria-pressed={saved}
                className={`w-12 h-12 rounded-full border flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
                  saved
                    ? 'bg-primary border-primary text-on-primary'
                    : 'bg-surface-container-lowest border-outline-variant text-on-surface hover:border-primary hover:text-primary'
                }`}
              >
                <Heart className="w-5 h-5" fill={saved ? 'currentColor' : 'none'} strokeWidth={1.75} />
              </button>
            </div>

            {/* How to Use & Ingredients */}
            <div className="border-t border-outline-variant pt-6 flex flex-col gap-4">
              <div>
                <h2 className="font-title text-title-md text-on-surface">How to Use</h2>
                <p className="font-body text-body-md text-on-surface-variant mt-1">
                  {product.howToUse}
                </p>
              </div>
              <div>
                <h2 className="font-title text-title-md text-on-surface">Key Ingredients</h2>
                <p className="font-body text-body-md text-on-surface-variant mt-1">
                  {product.keyIngredients}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews & FAQs */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 border-t border-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <h2 className="font-headline text-headline-md text-on-surface">
              Customer Reviews
            </h2>
            {product.reviews.map((rev) => (
              <div
                key={rev.author}
                className="bg-surface-container-low border border-outline-variant rounded-md p-6 flex flex-col gap-1"
              >
                <p className="font-headline text-headline-sm text-on-surface">
                  &ldquo;{rev.quote}&rdquo;
                </p>
                <span className="font-body text-label-md text-on-surface-variant">
                  {rev.author} · {rev.meta}
                </span>
              </div>
            ))}
          </div>

          <div className="lg:col-span-6 flex flex-col gap-4">
            <h2 className="font-headline text-headline-md text-on-surface">
              Frequently Asked Questions
            </h2>
            {product.faqs.map((faq) => (
              <div
                key={faq.question}
                className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-1"
              >
                <h3 className="font-title text-title-md text-on-surface">
                  {faq.question}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Essentials */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 border-t border-outline-variant">
        <div className="flex items-end justify-between gap-4 mb-8">
          <h2 className="font-headline text-headline-md text-on-surface">
            Pairs Beautifully With
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="font-body text-label-lg text-primary hover:underline cursor-pointer"
          >
            View all
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {related.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              onOpenProduct={(id) => onNavigate('product', { productId: id })}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
