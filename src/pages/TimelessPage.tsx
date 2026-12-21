import { Droplets, Leaf, Moon, Shield, Sun } from 'lucide-react';
import {
  ASSETS,
  DAILY_DEFENSE_SPF,
  PageRoute,
  getProductById,
} from '../data/catalog';
import { SafeImage } from '../components/SafeImage';
import { ProductCard } from '../components/ProductCard';

interface TimelessPageProps {
  onNavigate: (route: PageRoute, options?: { productId?: string }) => void;
}

export function TimelessPage({ onNavigate }: TimelessPageProps) {
  const timelessProducts = [
    getProductById('timeless-comfort-cleanser'),
    getProductById('renewal-hydration-serum'),
    getProductById('timeless-rich-cream'),
    DAILY_DEFENSE_SPF,
  ];

  const categories = [
    { icon: Droplets, title: 'Deep Hydration', desc: 'For skin that feels dry or dehydrated.' },
    { icon: Leaf, title: 'Nourish', desc: 'Rich creams and comforting lipid formulas.' },
    { icon: Shield, title: 'Firm & Support', desc: 'Supports the look of firmness and elasticity.' },
    { icon: Sun, title: 'Protect', desc: 'Gentle daily broad-spectrum sun protection.' },
    { icon: Moon, title: 'Restore', desc: 'Nighttime care focused on calm and comfort.' },
  ];

  return (
    <div className="animate-fade-in">
      {/* Centered Editorial Hero */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6 mb-12">
          <p className="font-body text-label-md text-primary">
            Glowé Timeless · Mature Skin
          </p>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Care for the skin you&apos;re in.
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Rich, nourishing skincare designed to support mature skin&apos;s changing needs—deep hydration, barrier comfort, and supple-looking firmness.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#timeless-products"
              className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-8 py-4 font-body text-label-lg whitespace-nowrap transition-colors duration-150 hover:bg-on-primary-container"
            >
              Explore Timeless
            </a>
            <button
              type="button"
              onClick={() => onNavigate('routine-builder')}
              className="inline-flex items-center justify-center rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant px-8 py-4 font-body text-label-lg whitespace-nowrap transition-colors duration-150 hover:bg-secondary-container cursor-pointer"
            >
              Build My Routine
            </button>
          </div>
        </div>

        <div className="rounded-xl overflow-hidden bg-surface-container-low border border-outline-variant max-w-5xl mx-auto">
          <SafeImage
            src={ASSETS.timeless}
            alt="Radiant woman in her late forties with healthy-looking luminous skin"
            fallbackLabel="Glowé Timeless"
            className="w-full aspect-[16/9] object-cover object-top"
          />
        </div>
      </section>

      {/* 5 Timeless Support Categories */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 border-t border-outline-variant">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Thoughtful Support at Every Step
          </h2>
          <p className="font-body text-body-md text-on-surface-variant mt-1">
            Comfort-first formulas focused on moisture, nourishment, and elasticity.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
          {categories.map((item) => (
            <article
              key={item.title}
              className="h-full bg-surface-container-low border border-outline-variant rounded-md p-6 flex flex-col gap-1"
            >
              <item.icon className="w-5 h-5 text-primary" strokeWidth={1.6} />
              <h3 className="font-title text-title-md text-on-surface mt-1">
                {item.title}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                {item.desc}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Timeless Featured Products */}
      <section
        id="timeless-products"
        className="max-w-7xl mx-auto px-4 md:px-8 py-12 border-t border-outline-variant"
      >
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Timeless Essentials
          </h2>
          <p className="font-body text-body-md text-on-surface-variant mt-1">
            Four comforting steps for soft, resilient-looking skin.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {timelessProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpenProduct={(id) => onNavigate('product', { productId: id })}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
