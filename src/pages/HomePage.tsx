import { FormEvent, useState } from 'react';
import {
  ArrowRight,
  Droplets,
  FlaskConical,
  Leaf,
  Mail,
  Shield,
  Sparkles,
  Sun,
} from 'lucide-react';
import {
  ASSETS,
  HOME_CATEGORIES,
  HOME_REVIEWS,
  INGREDIENTS,
  PRODUCTS,
  PageRoute,
  ProductCategory,
  RoutineSize,
  SkinType,
  buildRoutinePlan,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  onNavigate: (
    route: PageRoute,
    options?: { productId?: string; category?: 'All' | ProductCategory }
  ) => void;
}

const CATEGORY_ICONS: Record<ProductCategory, typeof Droplets> = {
  Cleansers: Droplets,
  Moisturizers: Leaf,
  Serums: FlaskConical,
  Sunscreen: Sun,
  'Face Masks': Sparkles,
  'Lip & Eye': Leaf,
  'Skincare Sets': Sparkles,
};

const QUICK_SKIN_TYPES: SkinType[] = ['Dry', 'Oily', 'Combination', 'Normal', 'Sensitive'];

export function HomePage({ onNavigate }: HomePageProps) {
  const { addMultipleToBag, setRoutinePreset, showToast } = useStore();
  const [skinType, setSkinType] = useState<SkinType>('Dry');
  const [routineSize, setRoutineSize] = useState<RoutineSize>('Simple');
  const [email, setEmail] = useState('');
  const [newsletterJoined, setNewsletterJoined] = useState(false);

  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller);
  const routinePreview = buildRoutinePlan(skinType, 'Hydration', routineSize);

  const handleNewsletter = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setNewsletterJoined(true);
    setEmail('');
    showToast('Welcome to Glowé — check your inbox soon');
  };

  return (
    <div id="top" className="animate-fade-in">
      {/* 1. Centered Editorial Hero */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6 mb-12">
          <p className="font-body text-label-md text-primary tracking-wide">
            Glow At Every Stage
          </p>

          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Your Skin. Your Glow. Every Day.
          </h1>

          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Simple skincare made for every stage of your skin journey. Discover gentle daily essentials, transparent ingredients, and a routine tailored to your skin.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('shop', { category: 'All' })}
              className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-8 py-4 font-body text-label-lg whitespace-nowrap transition-colors duration-150 hover:bg-on-primary-container cursor-pointer"
            >
              Shop Skincare
            </button>
            <button
              type="button"
              onClick={() => onNavigate('quiz')}
              className="inline-flex items-center justify-center rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant px-8 py-4 font-body text-label-lg whitespace-nowrap transition-colors duration-150 hover:bg-secondary-container cursor-pointer"
            >
              Find My Routine
            </button>
          </div>
        </div>

        <div className="rounded-xl overflow-hidden bg-surface-container-low border border-outline-variant max-w-5xl mx-auto">
          <SafeImage
            src={ASSETS.heroSkincare}
            alt="Glowé Skincare bottles, frosted serum dropper, and cream jar arranged on warm cream travertine in soft morning light"
            className="w-full aspect-[16/9] object-cover"
          />
        </div>
      </section>

      {/* 2. Shop by Category (3x2 Editorial Grid) */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 border-t border-outline-variant">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Shop by Category
            </h2>
            <p className="font-body text-body-md text-on-surface-variant mt-1">
              Thoughtful formulas for every step of your daily ritual.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('shop', { category: 'All' })}
            className="font-body text-label-lg text-primary hover:text-on-primary-container inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
          >
            View all products
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {HOME_CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.name];
            return (
              <button
                key={cat.name}
                type="button"
                onClick={() => onNavigate('shop', { category: cat.name })}
                className="group h-full bg-surface-container-low border border-outline-variant rounded-md p-6 flex items-center justify-between gap-4 text-left transition-colors duration-150 hover:bg-secondary-container hover:border-primary cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <Icon className="w-6 h-6 text-primary shrink-0" strokeWidth={1.6} />
                  <div>
                    <span className="font-title text-title-lg text-on-surface block">
                      {cat.name}
                    </span>
                    <span className="font-body text-label-md text-on-surface-variant">
                      {cat.description}
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-on-surface-variant group-hover:translate-x-1 transition-transform duration-150 shrink-0" />
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Best Sellers */}
      <section
        id="best-sellers"
        className="max-w-7xl mx-auto px-4 md:px-8 py-12 border-t border-outline-variant"
      >
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Best Sellers
          </h2>
          <p className="font-body text-body-md text-on-surface-variant mt-1">
            Everyday essentials loved for gentle, comfortable results.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {bestSellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpenProduct={(id) => onNavigate('product', { productId: id })}
            />
          ))}
        </div>
      </section>

      {/* 4. Skin Age Quiz Feature */}
      <section id="skin-age-quiz" className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <div className="bg-secondary-container border border-outline-variant rounded-lg p-8 md:p-16 flex flex-col items-center text-center gap-6">
          <p className="font-body text-label-md text-primary">Which Glow Are You?</p>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-secondary-container text-balance max-w-2xl">
            What&apos;s Your Skin Age?
          </h2>
          <p className="font-body text-body-lg text-on-secondary-container max-w-prose text-pretty">
            Your birth age is just one number. Answer 6 quick questions about your habits and discover your Glow Profile and personalized routine.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full text-left pt-2">
            {[
              { icon: Droplets, title: 'Hydration Hero', desc: 'Moisture-focused care' },
              { icon: Sparkles, title: 'Glow Getter', desc: 'Fresh-looking radiance' },
              { icon: Shield, title: 'Barrier Protector', desc: 'Simple, gentle support' },
              { icon: Leaf, title: 'Calm & Care', desc: 'Soothing daily comfort' },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-surface-container-lowest border border-outline-variant rounded-md p-4 flex flex-col gap-1"
              >
                <item.icon className="w-5 h-5 text-primary" strokeWidth={1.6} />
                <h3 className="font-title text-title-md text-on-surface">{item.title}</h3>
                <p className="font-body text-body-md text-on-surface-variant">{item.desc}</p>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('quiz')}
            className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-8 py-4 font-body text-label-lg whitespace-nowrap transition-colors duration-150 hover:bg-on-primary-container cursor-pointer"
          >
            Take the 60-Second Quiz
          </button>
          <p className="font-body text-label-sm text-on-surface-variant max-w-xl">
            Your Glow Profile is an entertainment and skincare-guidance tool, not a medical or dermatological assessment.
          </p>
        </div>
      </section>

      {/* 5. Build Your Routine Preview */}
      <section id="routine-builder" className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="bg-surface-container-low border border-outline-variant rounded-lg p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Build Your Routine
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Pick your skin type and routine size to preview a simple daily regimen with zero guesswork.
              </p>

              <div className="flex flex-col gap-2 pt-1">
                <span className="font-body text-label-md text-on-surface">1. Skin Type</span>
                <div className="flex flex-wrap gap-2">
                  {QUICK_SKIN_TYPES.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setSkinType(type)}
                      className={`inline-flex items-center rounded-full border px-4 py-2 font-body text-label-md whitespace-nowrap transition-colors cursor-pointer ${
                        skinType === type
                          ? 'bg-primary text-on-primary border-primary'
                          : 'bg-surface-container-lowest text-on-surface border-outline-variant hover:bg-secondary-container'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2 pt-1">
                <span className="font-body text-label-md text-on-surface">2. Routine Size</span>
                <div className="flex flex-wrap gap-2">
                  {(['Simple', 'Balanced'] as RoutineSize[]).map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setRoutineSize(size)}
                      className={`inline-flex items-center rounded-full border px-4 py-2 font-body text-label-md whitespace-nowrap transition-colors cursor-pointer ${
                        routineSize === size
                          ? 'bg-primary text-on-primary border-primary'
                          : 'bg-surface-container-lowest text-on-surface border-outline-variant hover:bg-secondary-container'
                      }`}
                    >
                      {size === 'Simple' ? 'Simple — 3 products' : 'Balanced — 4 products'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setRoutinePreset({ skinType, size: routineSize, goal: 'Hydration' });
                    onNavigate('routine-builder');
                  }}
                  className="inline-flex items-center gap-1 font-body text-label-lg text-primary hover:underline cursor-pointer"
                >
                  Open full routine builder
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant pb-4">
                <div>
                  <span className="font-body text-label-md text-primary block">
                    Recommended Daily Flow
                  </span>
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    {routineSize} Routine for {skinType} Skin
                  </h3>
                </div>
                <span className="font-body text-label-md text-on-surface-variant tabular-nums">
                  {routinePreview.steps.length} Steps · ${routinePreview.bundlePrice} set
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {routinePreview.steps.slice(0, routineSize === 'Simple' ? 3 : 4).map((step) => (
                  <button
                    key={step.product.id}
                    type="button"
                    onClick={() => onNavigate('product', { productId: step.product.id })}
                    className="bg-surface-container-low hover:bg-secondary-container border border-transparent hover:border-outline-variant rounded p-4 flex flex-col gap-1 text-left transition-colors cursor-pointer"
                  >
                    <span className="font-body text-label-sm text-primary">
                      Step {step.stepNumber}
                    </span>
                    <p className="font-title text-title-md text-on-surface">
                      {step.product.shortName}
                    </p>
                    <p className="font-body text-label-md text-on-surface-variant">
                      {step.note}
                    </p>
                  </button>
                ))}
              </div>

              <div className="pt-1 flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    addMultipleToBag(
                      routinePreview.steps.map((s) => s.product.id),
                      `Added ${routineSize} Routine for ${skinType} skin`
                    )
                  }
                  className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-8 py-2 font-body text-label-lg whitespace-nowrap hover:bg-on-primary-container transition-colors cursor-pointer"
                >
                  Add Routine to Bag — ${routinePreview.regularTotal}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Young Skin & Glowé Timeless Collections */}
      <section
        id="collections"
        className="max-w-7xl mx-auto px-4 md:px-8 py-12 border-t border-outline-variant flex flex-col gap-8"
      >
        <article className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6">
            <SafeImage
              src={ASSETS.youngSkin}
              alt="Smiling young woman in her twenties with fresh, naturally glowing skin"
              className="w-full h-full aspect-[4/3] object-cover"
            />
          </div>
          <div className="lg:col-span-6 p-8 md:p-12 flex flex-col justify-center gap-4">
            <p className="font-body text-label-md text-primary">Young Skin Collection</p>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-md text-on-surface text-balance">
              Your Everyday Glow Starts Here.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Simple skincare routines designed for busy days, late nights, and everything in between. Cleanse, hydrate, treat, and protect with zero overwhelm.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => onNavigate('young-skin')}
                className="inline-flex items-center gap-1 font-body text-label-lg text-primary hover:text-on-primary-container cursor-pointer"
              >
                Explore Young Skin
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </article>

        <article className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 lg:order-2">
            <SafeImage
              src={ASSETS.timeless}
              alt="Radiant woman in her late forties with healthy-looking luminous skin"
              fallbackLabel="Glowé Timeless Collection"
              className="w-full h-full aspect-[4/3] object-cover"
            />
          </div>
          <div className="lg:col-span-6 lg:order-1 p-8 md:p-12 flex flex-col justify-center gap-4">
            <p className="font-body text-label-md text-primary">
              Glowé Timeless · Mature Skin
            </p>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-md text-on-surface text-balance">
              Care for the skin you&apos;re in.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Rich, nourishing skincare designed to support mature skin&apos;s changing needs—deep hydration, barrier comfort, and supple-looking firmness.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => onNavigate('timeless')}
                className="inline-flex items-center gap-1 font-body text-label-lg text-primary hover:text-on-primary-container cursor-pointer"
              >
                Explore Glowé Timeless
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </article>
      </section>

      {/* 7. Ingredient Spotlight */}
      <section
        id="ingredients"
        className="max-w-7xl mx-auto px-4 md:px-8 py-12 border-t border-outline-variant"
      >
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Ingredient Spotlight
          </h2>
          <p className="font-body text-body-md text-on-surface-variant mt-1">
            Plain-language education on what goes into every bottle.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {INGREDIENTS.slice(0, 4).map((ing) => (
            <button
              key={ing.id}
              type="button"
              onClick={() => onNavigate('ingredients')}
              className="h-full bg-surface-container-lowest border border-outline-variant hover:border-primary rounded-md p-6 flex flex-col gap-4 text-left transition-colors cursor-pointer"
            >
              <div className="flex flex-col gap-1">
                <span className="font-body text-label-sm text-primary">
                  {ing.functionTag}
                </span>
                <h3 className="font-headline text-headline-sm text-on-surface">
                  {ing.name}
                </h3>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">
                {ing.summary}
              </p>
            </button>
          ))}
        </div>

        <div className="text-center mt-8">
          <button
            type="button"
            onClick={() => onNavigate('ingredients')}
            className="inline-flex items-center gap-1 font-body text-label-lg text-primary hover:underline cursor-pointer"
          >
            Read full ingredient glossary
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 8. Customer Reviews */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 border-t border-outline-variant">
        <div className="text-center mb-8">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Loved by Real Routines
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {HOME_REVIEWS.map((review) => (
            <blockquote
              key={review.author}
              className="h-full bg-surface-container-low border border-outline-variant rounded-md p-6 flex flex-col justify-between gap-4 text-center"
            >
              <p className="font-headline text-headline-sm text-on-surface text-pretty">
                {review.quote}
              </p>
              <footer className="font-body text-label-md text-on-surface-variant">
                {review.author}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* 9. Newsletter */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="bg-tertiary-container border border-outline-variant rounded-lg p-8 md:p-16 flex flex-col items-center text-center gap-6">
          <div className="max-w-xl flex flex-col gap-2">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-tertiary-container text-balance">
              Your weekly dose of glow.
            </h2>
            <p className="font-body text-body-lg text-on-tertiary-container text-pretty">
              Get skincare tips, new launches, and Glowé updates straight to your inbox.
            </p>
          </div>

          <form
            onSubmit={handleNewsletter}
            className="w-full max-w-md flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
          >
            <label className="relative flex items-center flex-1">
              <span className="sr-only">Email address</span>
              <Mail
                className="w-4 h-4 text-on-surface-variant absolute left-4 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full rounded-full bg-surface-container-lowest border border-outline-variant pl-11 pr-6 py-4 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
              />
            </label>
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-8 py-4 font-body text-label-lg whitespace-nowrap transition-colors duration-150 hover:bg-on-primary-container shrink-0 cursor-pointer"
            >
              Join Glowé
            </button>
          </form>

          {newsletterJoined && (
            <p className="font-body text-label-md text-success">
              Thanks for joining Glowé! Your first skincare guide is on the way.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
