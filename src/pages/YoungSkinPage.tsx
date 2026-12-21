import { Droplets, Leaf, Moon, Sparkles, Sun } from 'lucide-react';
import { ASSETS, PageRoute, getProductById } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { SafeImage } from '../components/SafeImage';

interface YoungSkinPageProps {
  onNavigate: (route: PageRoute, options?: { productId?: string }) => void;
}

export function YoungSkinPage({ onNavigate }: YoungSkinPageProps) {
  const { addToBag, addMultipleToBag } = useStore();

  const morningProducts = [
    { step: '1. Cleanser', product: getProductById('gentle-cleanser') },
    { step: '2. Serum', product: getProductById('glass-skin-serum') },
    { step: '3. Moisturizer', product: getProductById('dew-drop-moisturizer') },
    { step: '4. Sunscreen', product: getProductById('daily-shield-spf') },
  ];

  const eveningProducts = [
    {
      step: '1. Cleanser',
      product: getProductById('gentle-cleanser'),
      note: 'Removes SPF and daily buildup.',
    },
    {
      step: '2. Serum',
      product: getProductById('glass-skin-serum'),
      note: 'Replenishes overnight hydration.',
    },
    {
      step: '3. Moisturizer',
      product: getProductById('dew-drop-moisturizer'),
      note: 'Locks in moisture while you rest.',
    },
  ];

  const morningTotal = morningProducts.reduce((s, x) => s + x.product.price, 0);

  return (
    <div className="animate-fade-in">
      {/* Centered Editorial Hero */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6 mb-12">
          <p className="font-body text-label-md text-primary">Young Skin Collection</p>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Your Everyday Glow Starts Here.
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Simple skincare routines designed for busy days, late nights, and everything in between.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#young-routine"
              className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-8 py-4 font-body text-label-lg whitespace-nowrap transition-colors duration-150 hover:bg-on-primary-container"
            >
              See Suggested Routine
            </a>
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="inline-flex items-center justify-center rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant px-8 py-4 font-body text-label-lg whitespace-nowrap transition-colors duration-150 hover:bg-secondary-container cursor-pointer"
            >
              Shop All
            </button>
          </div>
        </div>

        <div className="rounded-xl overflow-hidden bg-surface-container-low border border-outline-variant max-w-5xl mx-auto">
          <SafeImage
            src={ASSETS.youngSkin}
            alt="Smiling young woman in her twenties with fresh, naturally glowing skin"
            className="w-full aspect-[16/9] object-cover object-top"
          />
        </div>
      </section>

      {/* 4 Pillars */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 border-t border-outline-variant">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Four Simple Steps
          </h2>
          <p className="font-body text-body-md text-on-surface-variant mt-1">
            Everything your skin needs without a 10-step shelf.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {[
            {
              icon: Droplets,
              title: 'Cleanse',
              desc: 'Gentle cleansers and face washes that refresh without leaving skin tight.',
            },
            {
              icon: Leaf,
              title: 'Hydrate',
              desc: 'Lightweight moisturizers and hydration-focused formulas for daily bounce.',
            },
            {
              icon: Sun,
              title: 'Protect',
              desc: 'Daily broad-spectrum sunscreen that wears invisibly under makeup.',
            },
            {
              icon: Sparkles,
              title: 'Treat',
              desc: 'Targeted serums and masks for glow, hydration, and everyday balance.',
            },
          ].map((pillar) => (
            <article
              key={pillar.title}
              className="h-full bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-2"
            >
              <pillar.icon className="w-6 h-6 text-primary" strokeWidth={1.6} />
              <h3 className="font-headline text-headline-sm text-on-surface">
                {pillar.title}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                {pillar.desc}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Suggested Morning & Evening Routine */}
      <section
        id="young-routine"
        className="max-w-7xl mx-auto px-4 md:px-8 py-12 border-t border-outline-variant"
      >
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Suggested Daily Routine
          </h2>
          <p className="font-body text-body-md text-on-surface-variant mt-1">
            A balanced morning and evening flow built for consistency.
          </p>
        </div>

        <div className="flex flex-col gap-12">
          {/* Morning */}
          <div className="bg-surface-container-low border border-outline-variant rounded-lg p-8 flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-outline-variant pb-4">
              <div className="flex items-center gap-2">
                <Sun className="w-5 h-5 text-primary" strokeWidth={1.75} />
                <h3 className="font-headline text-headline-md text-on-surface">
                  Morning Routine
                </h3>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-body text-label-md text-on-surface-variant">
                  4 Steps
                </span>
                <button
                  type="button"
                  onClick={() =>
                    addMultipleToBag(
                      morningProducts.map((m) => m.product.id),
                      'Added 4-step Young Skin morning routine'
                    )
                  }
                  className="rounded-full bg-primary text-on-primary px-6 py-1 font-body text-label-md whitespace-nowrap hover:bg-on-primary-container cursor-pointer"
                >
                  Add All — ${morningTotal}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {morningProducts.map(({ step, product }) => (
                <article
                  key={product.id}
                  className="h-full bg-surface-container-lowest border border-outline-variant rounded-md p-4 flex flex-col justify-between gap-4"
                >
                  <div className="flex flex-col gap-2">
                    <span className="font-body text-label-sm text-primary">{step}</span>
                    <button
                      type="button"
                      onClick={() => onNavigate('product', { productId: product.id })}
                      className="h-40 w-full rounded bg-surface-container-low overflow-hidden block cursor-pointer"
                    >
                      <SafeImage
                        src={product.image}
                        alt={product.imageAlt}
                        className="w-full h-full object-cover object-center hover:scale-[1.03] transition-transform duration-300"
                      />
                    </button>
                    <h4 className="font-title text-title-md text-on-surface">
                      <button
                        type="button"
                        onClick={() => onNavigate('product', { productId: product.id })}
                        className="text-left hover:text-primary cursor-pointer"
                      >
                        {product.name}
                      </button>
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => addToBag(product.id, 1)}
                    className="w-full rounded-full bg-surface-container text-on-surface border border-outline-variant py-2 font-body text-label-md tabular-nums whitespace-nowrap hover:bg-primary hover:text-on-primary hover:border-primary transition-colors cursor-pointer"
                  >
                    Add to Bag — ${product.price}
                  </button>
                </article>
              ))}
            </div>
          </div>

          {/* Evening */}
          <div className="bg-surface-container-low border border-outline-variant rounded-lg p-8 flex flex-col gap-6">
            <div className="flex items-center justify-between border-b border-outline-variant pb-4">
              <div className="flex items-center gap-2">
                <Moon className="w-5 h-5 text-primary" strokeWidth={1.75} />
                <h3 className="font-headline text-headline-md text-on-surface">
                  Evening Routine
                </h3>
              </div>
              <span className="font-body text-label-md text-on-surface-variant">
                3 Steps
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {eveningProducts.map(({ step, product, note }) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => onNavigate('product', { productId: product.id })}
                  className="h-full bg-surface-container-lowest border border-outline-variant hover:border-primary rounded-md p-4 flex items-center gap-4 text-left transition-colors cursor-pointer"
                >
                  <SafeImage
                    src={product.image}
                    alt={product.imageAlt}
                    className="w-16 h-16 rounded object-cover shrink-0"
                  />
                  <div className="flex flex-col gap-1 min-w-0">
                    <span className="font-body text-label-sm text-primary">{step}</span>
                    <h4 className="font-title text-title-md text-on-surface">
                      {product.name}
                    </h4>
                    <p className="font-body text-body-md text-on-surface-variant">
                      {note}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
