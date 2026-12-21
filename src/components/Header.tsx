import { useEffect, useMemo, useState } from 'react';
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  Trash2,
  User,
  X,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { ALL_CATALOG_PRODUCTS, PageRoute, ProductCategory } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { SafeImage } from './SafeImage';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, options?: { productId?: string; category?: 'All' | ProductCategory }) => void;
}

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const { bagCount, wishlist, toggleWishlist, addToBag, quizResult } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return ALL_CATALOG_PRODUCTS.slice(0, 4);
    return ALL_CATALOG_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.keyIngredients.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const wishlistProducts = useMemo(
    () => ALL_CATALOG_PRODUCTS.filter((p) => wishlist.includes(p.id)),
    [wishlist]
  );

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setWishlistOpen(false);
        setAccountOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
    };
  }, []);

  const navLinkClass = (route: PageRoute) =>
    `font-body text-label-md xl:text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer pb-1 border-b-2 ${
      currentRoute === route || (route === 'shop' && currentRoute === 'product')
        ? 'text-primary border-primary'
        : 'text-on-surface-variant border-transparent hover:text-on-surface'
    }`;

  const go = (route: PageRoute, options?: { productId?: string; category?: 'All' | ProductCategory }) => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
    setWishlistOpen(false);
    setAccountOpen(false);
    onNavigate(route, options);
  };

  const mainNavItems: Array<{ label: string; route: PageRoute; category?: 'All' | ProductCategory }> = [
    { label: 'Home', route: 'home' },
    { label: 'Shop', route: 'shop', category: 'All' },
    { label: 'Young Skin', route: 'young-skin' },
    { label: 'Timeless', route: 'timeless' },
    { label: 'Skin Age', route: 'quiz' },
    { label: 'Routine', route: 'routine-builder' },
    { label: 'Ingredients', route: 'ingredients' },
    { label: 'About', route: 'about' },
  ];

  const pageGroups: Array<{
    heading: string;
    links: Array<{ label: string; route: PageRoute; productId?: string; category?: 'All' | ProductCategory }>;
  }> = [
    {
      heading: 'Storefront',
      links: [
        { label: 'Home', route: 'home' },
        { label: 'Shop All Products', route: 'shop', category: 'All' },
        { label: 'Dew Drop Moisturizer', route: 'product', productId: 'dew-drop-moisturizer' },
        { label: 'Bag & Checkout', route: 'bag' },
      ],
    },
    {
      heading: 'Collections & Guide',
      links: [
        { label: 'Young Skin', route: 'young-skin' },
        { label: 'Glowé Timeless', route: 'timeless' },
        { label: 'Ingredients', route: 'ingredients' },
      ],
    },
    {
      heading: 'Tools & Care',
      links: [
        { label: 'Skin Age Quiz', route: 'quiz' },
        { label: 'Build Your Routine', route: 'routine-builder' },
        { label: 'About & Contact', route: 'about' },
      ],
    },
  ];

  return (
    <>
      <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-sm border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between gap-4 lg:gap-6">
          {/* Left Brand Mark */}
          <button
            type="button"
            onClick={() => go('home')}
            className="font-headline text-headline-lg-mobile md:text-headline-md text-on-surface tracking-tight shrink-0 whitespace-nowrap cursor-pointer"
          >
            Glowé
          </button>

          {/* Center Navigation — Main Pages Between Logo & Search Icon */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center justify-center gap-4 xl:gap-6 min-w-0">
            {mainNavItems.map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => go(item.route, item.category ? { category: item.category } : undefined)}
                className={navLinkClass(item.route)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                aria-label="Search products"
                onClick={() => {
                  setSearchOpen((v) => !v);
                  setWishlistOpen(false);
                  setAccountOpen(false);
                }}
                className={`inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-150 cursor-pointer ${
                  searchOpen
                    ? 'bg-secondary-container text-primary'
                    : 'text-on-surface hover:bg-surface-container'
                }`}
              >
                <Search className="w-[18px] h-[18px]" strokeWidth={1.75} />
              </button>

              <button
                type="button"
                aria-label="View wishlist"
                onClick={() => {
                  setWishlistOpen(true);
                  setSearchOpen(false);
                  setAccountOpen(false);
                }}
                className="relative hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-surface-container transition-colors duration-150 cursor-pointer"
              >
                <Heart className="w-[18px] h-[18px]" strokeWidth={1.75} />
                {wishlist.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 min-w-4 h-4 px-1 rounded-full bg-on-surface text-surface font-body text-[11px] font-medium flex items-center justify-center tabular-nums">
                    {wishlist.length}
                  </span>
                )}
              </button>

              <button
                type="button"
                aria-label="Open shopping bag"
                onClick={() => go('bag')}
                className={`relative inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-150 cursor-pointer ${
                  currentRoute === 'bag'
                    ? 'bg-secondary-container text-primary'
                    : 'text-on-surface hover:bg-surface-container'
                }`}
              >
                <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.75} />
                <span className="absolute top-1 right-1 min-w-4 h-4 px-1 rounded-full bg-primary text-on-primary font-body text-[11px] font-medium flex items-center justify-center tabular-nums">
                  {bagCount}
                </span>
              </button>

              <button
                type="button"
                aria-label="Account and saved skin profile"
                onClick={() => {
                  setAccountOpen(true);
                  setSearchOpen(false);
                  setWishlistOpen(false);
                }}
                className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-surface-container transition-colors duration-150 cursor-pointer"
              >
                <User className="w-[18px] h-[18px]" strokeWidth={1.75} />
              </button>

              <button
                type="button"
                aria-label="Open menu"
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-surface-container transition-colors duration-150 cursor-pointer"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" strokeWidth={1.75} />
                ) : (
                  <Menu className="w-5 h-5" strokeWidth={1.75} />
                )}
              </button>
            </div>
        </div>

        {/* Slide-down Search Panel */}
        {searchOpen && (
          <div className="border-t border-outline-variant bg-surface-container-lowest">
            <div className="max-w-4xl mx-auto px-4 md:px-8 py-6 flex flex-col gap-4">
              <div className="relative flex items-center">
                <Search className="w-4 h-4 text-on-surface-variant absolute left-4 pointer-events-none" />
                <input
                  type="search"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search cleansers, serums, ingredients (e.g. ceramides)..."
                  className="w-full rounded-full bg-surface border border-outline-variant pl-11 pr-10 py-2 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-4 text-on-surface-variant hover:text-on-surface cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {searchResults.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {searchResults.slice(0, 6).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => go('product', { productId: item.id })}
                      className="flex items-center gap-4 p-2 rounded-md bg-surface hover:bg-secondary-container border border-outline-variant text-left transition-colors cursor-pointer"
                    >
                      <SafeImage
                        src={item.image}
                        alt={item.imageAlt}
                        className="w-14 h-14 rounded object-cover shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="font-title text-label-lg text-on-surface truncate">
                          {item.name}
                        </p>
                        <p className="font-body text-label-md text-on-surface-variant truncate">
                          {item.category} · ${item.price}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-on-surface-variant shrink-0" />
                    </button>
                  ))}
                </div>
              ) : (
                <p className="font-body text-body-md text-on-surface-variant text-center py-4">
                  No products found for “{searchQuery}”. Try searching for moisturizer, serum, or SPF.
                </p>
              )}
            </div>
          </div>
        )}

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-outline-variant bg-surface">
            <nav className="max-w-7xl mx-auto px-4 py-6 flex flex-col gap-4">
              <div className="flex flex-col gap-4">
                {pageGroups.map((group, idx) => (
                  <div
                    key={group.heading}
                    className={idx > 0 ? 'pt-4 border-t border-outline-variant/70 flex flex-col gap-1' : 'flex flex-col gap-1'}
                  >
                    <span className="px-4 font-body text-label-sm text-on-surface-variant">
                      {group.heading}
                    </span>
                    {group.links.map((link) => (
                      <button
                        key={link.label}
                        type="button"
                        onClick={() =>
                          go(link.route, {
                            productId: link.productId,
                            category: link.category,
                          })
                        }
                        className={`text-left px-4 py-2 rounded-md font-body text-body-lg transition-colors cursor-pointer ${
                          currentRoute === link.route
                            ? 'bg-secondary-container text-primary font-medium'
                            : 'text-on-surface hover:bg-surface-container-low'
                        }`}
                      >
                        {link.label}
                      </button>
                    ))}
                  </div>
                ))}
              </div>
              <div className="pt-2 mt-2 border-t border-outline-variant flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setWishlistOpen(true);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1 rounded-full bg-surface-container-lowest border border-outline-variant py-2 font-body text-label-lg text-on-surface cursor-pointer"
                >
                  <Heart className="w-4 h-4" />
                  Saved ({wishlist.length})
                </button>
                <button
                  type="button"
                  onClick={() => go('bag')}
                  className="flex-1 inline-flex items-center justify-center gap-1 rounded-full bg-primary text-on-primary py-2 font-body text-label-lg cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Bag ({bagCount})
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Wishlist Slide-over Drawer */}
      {wishlistOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-on-surface/35 backdrop-blur-[2px]"
            onClick={() => setWishlistOpen(false)}
          />
          <aside
            aria-label="Saved wishlist items"
            className="relative w-full max-w-md bg-surface border-l border-outline-variant h-full flex flex-col justify-between p-8 overflow-y-auto animate-fade-in"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-outline-variant">
                <h2 className="font-headline text-headline-md text-on-surface">
                  Saved Essentials ({wishlistProducts.length})
                </h2>
                <button
                  type="button"
                  onClick={() => setWishlistOpen(false)}
                  aria-label="Close wishlist"
                  className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-surface-container cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {wishlistProducts.length === 0 ? (
                <div className="py-12 text-center flex flex-col items-center gap-4">
                  <Heart className="w-8 h-8 text-outline" strokeWidth={1.5} />
                  <p className="font-body text-body-md text-on-surface-variant">
                    Tap the heart on any formula to save it here for your daily routine.
                  </p>
                  <button
                    type="button"
                    onClick={() => go('shop', { category: 'All' })}
                    className="rounded-full bg-primary text-on-primary px-8 py-2 font-body text-label-lg hover:bg-on-primary-container cursor-pointer"
                  >
                    Browse Skincare
                  </button>
                </div>
              ) : (
                <div className="py-6 flex flex-col gap-4">
                  {wishlistProducts.map((item) => (
                    <div
                      key={item.id}
                      className="bg-surface-container-lowest border border-outline-variant rounded-md p-4 flex items-center gap-4"
                    >
                      <button
                        type="button"
                        onClick={() => go('product', { productId: item.id })}
                        className="w-16 h-16 rounded overflow-hidden shrink-0 cursor-pointer"
                      >
                        <SafeImage
                          src={item.image}
                          alt={item.imageAlt}
                          className="w-full h-full object-cover"
                        />
                      </button>
                      <div className="min-w-0 flex-1">
                        <button
                          type="button"
                          onClick={() => go('product', { productId: item.id })}
                          className="font-title text-label-lg text-on-surface hover:text-primary text-left truncate block w-full cursor-pointer"
                        >
                          {item.name}
                        </button>
                        <p className="font-body text-label-md text-on-surface-variant tabular-nums">
                          ${item.price}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <button
                            type="button"
                            onClick={() => addToBag(item.id, 1)}
                            className="font-body text-label-md text-primary hover:underline cursor-pointer"
                          >
                            Move to Bag
                          </button>
                          <span aria-hidden="true" className="text-outline-variant">·</span>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="inline-flex items-center gap-1 font-body text-label-md text-on-surface-variant hover:text-error cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {wishlistProducts.length > 0 && (
              <div className="pt-4 border-t border-outline-variant">
                <button
                  type="button"
                  onClick={() => go('bag')}
                  className="w-full rounded-full bg-primary text-on-primary py-4 font-body text-label-lg hover:bg-on-primary-container cursor-pointer"
                >
                  View Bag ({bagCount})
                </button>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* Account / Skin Profile Drawer */}
      {accountOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-on-surface/35 backdrop-blur-[2px]"
            onClick={() => setAccountOpen(false)}
          />
          <aside
            aria-label="Your Glowé Profile"
            className="relative w-full max-w-md bg-surface border-l border-outline-variant h-full flex flex-col justify-between p-8 overflow-y-auto animate-fade-in"
          >
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between pb-4 border-b border-outline-variant">
                <h2 className="font-headline text-headline-md text-on-surface">
                  Your Glowé Space
                </h2>
                <button
                  type="button"
                  onClick={() => setAccountOpen(false)}
                  aria-label="Close account panel"
                  className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-surface-container cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {quizResult ? (
                <div className="bg-secondary-container border border-outline-variant rounded-lg p-6 flex flex-col gap-2">
                  <span className="font-body text-label-sm text-primary">
                    Saved Glow Profile · {quizResult.completedAt}
                  </span>
                  <h3 className="font-headline text-headline-md text-on-secondary-container">
                    {quizResult.profile.name}
                  </h3>
                  <p className="font-body text-body-md text-on-secondary-container">
                    {quizResult.profile.description}
                  </p>
                  <div className="pt-2 flex items-center justify-between border-t border-outline-variant">
                    <span className="font-body text-label-md text-on-secondary-container">
                      Profile Score
                    </span>
                    <span className="font-headline text-headline-md text-primary tabular-nums">
                      {quizResult.score}/100
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => go('routine-builder')}
                    className="mt-1 w-full rounded-full bg-primary text-on-primary py-2 font-body text-label-lg hover:bg-on-primary-container cursor-pointer"
                  >
                    View Personalized Routine
                  </button>
                </div>
              ) : (
                <div className="bg-surface-container-low border border-outline-variant rounded-lg p-6 flex flex-col gap-2">
                  <Sparkles className="w-5 h-5 text-primary" strokeWidth={1.75} />
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    Discover Your Skin Age Profile
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    Take the 60-second quiz to save your Glow Profile and personalized product steps here.
                  </p>
                  <button
                    type="button"
                    onClick={() => go('quiz')}
                    className="mt-1 w-full rounded-full bg-primary text-on-primary py-2 font-body text-label-lg hover:bg-on-primary-container cursor-pointer"
                  >
                    Take the Quiz
                  </button>
                </div>
              )}

              <div className="flex flex-col gap-1 border-t border-outline-variant pt-4">
                <button
                  type="button"
                  onClick={() => go('bag')}
                  className="flex items-center justify-between py-2 px-4 rounded-md hover:bg-surface-container-low font-body text-body-md text-on-surface cursor-pointer"
                >
                  <span>Shopping Bag</span>
                  <span className="tabular-nums text-on-surface-variant">{bagCount} items</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAccountOpen(false);
                    setWishlistOpen(true);
                  }}
                  className="flex items-center justify-between py-2 px-4 rounded-md hover:bg-surface-container-low font-body text-body-md text-on-surface cursor-pointer"
                >
                  <span>Saved Wishlist</span>
                  <span className="tabular-nums text-on-surface-variant">{wishlist.length} items</span>
                </button>
                <button
                  type="button"
                  onClick={() => go('about')}
                  className="flex items-center justify-between py-2 px-4 rounded-md hover:bg-surface-container-low font-body text-body-md text-on-surface cursor-pointer"
                >
                  <span>About &amp; Customer Care</span>
                  <ArrowRight className="w-4 h-4 text-on-surface-variant" />
                </button>
              </div>
            </div>

            <p className="font-body text-label-sm text-on-surface-variant border-t border-outline-variant pt-4">
              Your bag, saved favorites, and Glow Profile are stored locally on this device.
            </p>
          </aside>
        </div>
      )}
    </>
  );
}
